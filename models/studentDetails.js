const mongoose = require("mongoose");
const { required } = require("nodemon/lib/config");
const { trim } = require("validator");

const studentDetailsSchema = new mongoose.Schema(
  {
    Name:{type:String, required:true, trim:true},
    Email:{type:String, required:true, unique:true},
    PhoneNumber: {type:Number, required:true, unique:true},
    Education:{type:String, required:true, default:"B.Tech"},
    Profile:{type:String, required:true, default:"Student"},
    GraduationYear:{type:Number,required:true, default:2026},
    registerForCourse: {type:Boolean, default:false},
    syllabusDowload: {type:Boolean, default:false},
    registerCourse:[{type:mongoose.Schema.Types.ObjectId, ref:"Course"}]
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("studentDetails", studentDetailsSchema);
