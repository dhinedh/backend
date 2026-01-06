const CourseProgress = require("../models/courseProgress");
const Course = require("../models/courses");
const mongoose = require("mongoose");
// Enroll in course
exports.enrollCourse = async (req, res) => {
  try {
    const { courseId, userId } = req.body;
    const progress = await CourseProgress.create({
      user: userId,
      course: courseId,
      completedLessons: [],
      progressPercent: 0
    });


    res.status(201).json(progress);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update lesson progress
exports.completeLesson = async (req, res) => {
  try {
    const { courseId, lessonId } = req.body;
    const progress = await CourseProgress.findOne({ user: req.user.id, course: courseId });

    if (!progress) return res.status(404).json({ message: "Enrollment not found" });

    
    if (!progress.completedLessons.includes(lessonId)) {
      progress.completedLessons.push(lessonId);

      const course = await Course.findById(courseId);
      const totalLessons = course.lessons.length;
      progress.progressPercent = (progress.completedLessons.length / totalLessons) * 100;

      if (progress.progressPercent === 100) {
        progress.completedAt = new Date();
      }

      await progress.save();
    }

    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// for profile page
exports.getProgress = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const progress = await CourseProgress.find({ user: userId })
      .populate({
        path: "course",
        select: "title description image duration category rating level", // only needed fields
      })
      .lean();

    if (!progress || progress.length === 0) {
      return res.status(404).json({ message: "No progress found for this user" });
    }

    res.status(200).json(progress);
  } catch (error) {
    console.error("Error fetching progress:", error);
    res.status(500).json({ message: "Server error" });
  }
};

