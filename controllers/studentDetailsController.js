const mongoose = require("mongoose");
const Course = require("../models/courses");
const StudentDetails = require("../models/StudentDetails");

exports.RegisterCourse = async (req, res) => {
  try {
    const {
      courseId,
      name,
      email,
      phone,
      education,
      profile,
      graduation,
      coursename,
    } = req.body;

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({ message: "Invalid courseId " });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // check if the student already Registered
    const mail = await StudentDetails.findOne({ Email: email });
    if (mail) {
      if (mail.registerCourse.includes(courseId)) {
        return res.status(400).json({
          message: "Already Registered for this Course",
        });
      }

      // add only course to same object
      mail.registerCourse.push(courseId);
      mail.registerForCourse = true;

      await mail.save();

      const populateStudent = await mail.populate("registerCourse");

      return res.status(200).json(populateStudent);
    }

    //if new student create new Register
    const newRegister = await StudentDetails.create({
      registerCourse: courseId,
      Name: name,
      Email: email,
      PhoneNumber: phone,
      Education: education,
      Profile: profile,
      GraduationYear: graduation,
      registerForCourse: true,
    });

    const populatedNewRegister = await newRegister.populate("registerCourse");

    res.status(201).json({
      message: "Registration Completed Successfully",
      data: populatedNewRegister,
    });
  } catch (error) {
    res.status(500).json({ message: "Registration Failed" });
  }
};

exports.getAllRegisters = async (req, res) => {
  try {
    const allRegister = await StudentDetails.find().populate("registerCourse");
    res.json(allRegister);
  } catch (error) {
    res.status(500).json({ message: "No One Registration for Course" });
  }
};

exports.getStudentByEmailOrPhone = async (req, res) => {
  try {
    const { email, phone } = req.query;

    if (!email && !phone) {
      return res
        .status(400)
        .json({ message: "Email or Phone number is required" });
    }

    const student = await StudentDetails.findOne({
      $or: [
        email ? { Email: email } : null,
        phone ? { PhoneNumber: phone } : null,
      ].filter(Boolean),
    }).populate("registerCourse");

    if (!student) {
      return res.status(404).json({
        message: "Student not registered for any course",
      });
    }

    res.status(200).json({
        message: "Student details fetched Successfully",
        data: student
    })
  } catch (error) {
    res.status(500).json({ message: "Email not Found" });
  }
};
