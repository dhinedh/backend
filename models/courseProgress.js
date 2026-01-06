const mongoose = require("mongoose");

const courseProgressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
  completedLessons: [{ type: mongoose.Schema.Types.ObjectId }], // store lesson IDs
  progressPercent: { type: Number, default: 0 },
  lastAccessedLesson: { type: mongoose.Schema.Types.ObjectId },
  startedAt: { type: Date, default: Date.now },
  completedAt: { type: Date },
  certificateUrl: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("CourseProgress", courseProgressSchema);
