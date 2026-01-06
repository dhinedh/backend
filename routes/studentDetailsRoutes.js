const express = require('express');
const router = express.Router();

const {RegisterCourse, getAllRegisters, getStudentByEmailOrPhone} = require('../controllers/studentDetailsController');

router.post('/apply', RegisterCourse);
router.get('/all', getAllRegisters);
router.get('/student', getStudentByEmailOrPhone)

module.exports = router;