const CourseContact = require("../models/CourseContact");
exports.createCourseContact = async (req, res) => {
  try {
    const { name, email, phone, courseName, comments } = req.body;

    if (!name || !email || !phone || !courseName) {
      return res.status(400).json({ message: "Name, email, phone, and courseName are required" });
    }

    const newContact = new CourseContact({
      name,
      email,
      phone,
      comments,
      courseName,
    });

    await newContact.save();

    res.status(201).json({
      message: "Contact details submitted successfully",
      contact: newContact,
    });
  } catch (error) {
    console.error("Error saving course contact:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get all contact details for a course
// @route   GET /api/courses/:courseId/contacts
// @access  Admin/Instructor
exports.getCourseContacts = async (req, res) => {
  try {


    const contacts = await CourseContact.find().sort({ createdAt: -1 });

    res.status(200).json(contacts);
  } catch (error) {
    console.error("Error fetching course contacts:", error);
    res.status(500).json({ message: "Server error" });
  }
};
