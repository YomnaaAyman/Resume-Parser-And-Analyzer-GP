const mongoose = require("mongoose");

const jobRecruiterSchema = new mongoose.Schema(
  {
    jobTitle: String,
    companyName: String,
    jobDescription: String,
    yearsOfExperience: Number,
  },
  { timestamps: true }
);

const JobRecruiter = mongoose.model("JobRecruiter", jobRecruiterSchema);

module.exports = JobRecruiter;
