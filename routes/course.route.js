const express = require("express");
const { createCourse, getCourses, getCourse } = require("../controllers/courses.controller");

const router = express.Router();

// router.post("/", protect, createCourse);
router.post("/", createCourse);
router.get("/", getCourses);
router.get("/:id", getCourse);

module.exports = router;
