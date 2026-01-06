const User = require("../models/User");
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(404).json({ message: "User not found" });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    userId=req.params.id;
    console.log("Request Body:", req.body);
    const user = await User.findByIdAndUpdate(userId, req.body, { new: true });
    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
