const express = require("express");
const { registerUser, loginUser, getProfile, updateProfile } = require("../controllers/userController");


const router = express.Router();


router.get("/profile",  getProfile);
router.put("/profile/:id", updateProfile);

module.exports = router;
