const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema({
  jobTitle: String,
  numberOfYears: Number,
  companyName: String,
});

const jobSeekerSchema = new mongoose.Schema(
  {
    skills: [String],
    experience: [experienceSchema],
    education: String,
    matchedJobs: [String], //just adding the jobtitles
  },
  { timestamps: true }
);

const JobSeeker = mongoose.model("JobSeeker", jobSeekerSchema);

module.exports = JobSeeker;
