const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: String,
    category: { type: String, default: "General" },
    image: String,
    duration: String,
    students: { type: Number, default: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    price: { type: String, default: "Free" },
    tags: [{ type: String }],
    courseTopics: [{ type: String }],
    lessons: [
      {
        title: String,
        content: String,
        videoUrl: String,
        duration: Number,
      },
    ],
    syllabus: [
      {
        week: { type: String },
        topic: String,
        content: String,
      },
    ],
    prerequisites: [{ type: String }],
    outcomes: [{ type: String }],
    resources: [{ type: String }],
    certification: { type: String },
    instructor: { type: String },
    enrolledStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);
