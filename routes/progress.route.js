const express = require("express");
const { enrollCourse, completeLesson, getProgress } = require("../controllers/progressController");


const router = express.Router();

router.post("/enroll",  enrollCourse);
router.post("/complete",  completeLesson);
router.get("/:userId",getProgress);

module.exports = router;
