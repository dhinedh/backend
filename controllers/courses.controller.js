const Course = require("../models/courses");

// Create course
exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create({ ...req.body });
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all courses
exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single course
exports.getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate("instructor", "name email");
    res.json(course);
  } catch (error) {
    res.status(404).json({ message: "Course not found" });
  }
};
