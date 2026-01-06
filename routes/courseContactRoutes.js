// routes/courseContactRoutes.js
const express = require("express");
const router = express.Router();
const { createCourseContact, getCourseContacts } = require("../controllers/courseContactController");

router.post("/", createCourseContact);
router.get("/", getCourseContacts);

module.exports = router;
