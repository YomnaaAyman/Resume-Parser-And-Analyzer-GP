const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    fullName: { type: String, required: true },
    address: String,
    phoneNumber: String,
    accountType: {
      type: String,
      enum: ["jobSeeker", "jobRecruiter"],
      required: true,
    },
    jobSeekerProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "JobSeeker",
    },
    jobRecruiterProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "JobRecruiter",
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
