const userRoutes = require("./user.route.js");
const courseRoutes = require("./course.route.js");
const authRoutes = require("./auth.route.js");
const progressRoutes = require("./progress.route.js");
const courseContactRoutes = require("./courseContactRoutes.js");
const studentDetailsRoutes = require('./studentDetailsRoutes.js')
module.exports = { 
  userRoutes, 
  courseRoutes, 
  authRoutes, 
  progressRoutes,
  courseContactRoutes,
  studentDetailsRoutes 
};
