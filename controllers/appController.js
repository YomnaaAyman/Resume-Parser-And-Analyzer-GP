const Job = require("../models/JobSeeker.js");
const User = require("../models/User.js");
const JobRecruiter = require("../models/JobRecruiter.js");
const {
  runAIMatchingForSeeker,
  runAIMatchingForRecruiter,
} = require("../services/matchingService.js");

// Existing controller methods
exports.indexPage = (req, res) => {
  res.render("index");
};

exports.uploadPage = (req, res) => {
  res.render("upload");
};

exports.handleUpload = (req, res) => {
  if (!req.file) return res.status(400).send("No file uploaded.");
  // TODO: Extract/process PDF or store reference
  //BERT And Embedded
  res.redirect("/result");
};

exports.matchingJobs = async (req, res) => {
  try {
    const matchedJobs = await Job.find().limit(3);
    res.render("result", { matchedJobs });
  } catch (err) {
    console.error("Error fetching jobs:", err);
    res.status(500).send("Internal Server Error");
  }
};

exports.matchingCVs = async (req, res) => {
  try {
    const matchedCVs = await JobRecruiter.find().limit(3);
    res.render("resultedCV", { matchedCVs });
  } catch (err) {
    console.error("Error fetching CVs:", err);
    res.status(500).send("Internal Server Error");
  }
};
// Updated to fetch jobs from JobRecruiter model for recruiter posted jobs
exports.allJobs = async (req, res) => {
  try {
    // Fetch all jobs posted by recruiters
    const jobs = await JobRecruiter.find().lean();

    // Render the jobSeeker page and pass the jobs array to the template
    res.render("jobSeeker", { jobs });
  } catch (err) {
    console.error("Error fetching recruiter jobs:", err);
    res.status(500).send("Internal Server Error");
  }
};

exports.userProfile = async (req, res) => {
  if (!req.session.user) return res.redirect("/login");

  const user = await User.findById(req.session.user._id || req.session.user.id);

  if (!user) return res.redirect("/login");

  const profileData = {
    fullname: user.fullName,
    email: user.email,
    phoneNumber: user.phoneNumber,
    address: user.address,
    isRecruiter: false,
    recruiterProfile: null,
    skills: [],
    education: [],
    experience: [],
  };

  if (user.jobRecruiterProfile) {
    const recruiterProfile = await JobRecruiter.findById(
      user.jobRecruiterProfile
    );
    if (recruiterProfile) {
      profileData.isRecruiter = true;
      profileData.recruiterProfile = {
        jobTitle: recruiterProfile.jobTitle,
        companyName: recruiterProfile.companyName,
        jobDescription: recruiterProfile.jobDescription,
        yearsOfExperience: recruiterProfile.yearsOfExperience,
      };
    }
  } else {
    profileData.skills = user.skills || [];
    profileData.education = user.education || [];
    profileData.experience = user.experience || [];
  }
  res.render("profile", { user: profileData });
};

// Render recruiter profile form page
exports.recruiterProfilePage = (req, res) => {
  if (!req.session.user) return res.redirect("/login");
  res.render("recruiterProfile");
};

// Handle recruiter profile form submission
exports.saveRecruiterProfile = async (req, res) => {
  console.log("Session user:", req.session.user);
  if (!req.session.user) return res.redirect("/login");

  let userId = req.session.user._id || req.session.user.id;
  console.log("User ID from session:", userId);

  if (!userId && req.session.user.email) {
    const user = await User.findOne({ email: req.session.user.email });
    if (!user) {
      console.error(
        "User not found in DB for session email:",
        req.session.user.email
      );
      return res.status(400).send("User not found in database");
    }
    userId = user._id;
    req.session.user._id = userId; // cache for later requests
  }

  if (!userId) return res.status(400).send("User ID missing in session");

  const { jobTitle, companyName, jobDescription, yearsOfExperience } = req.body;

  try {
    const recruiterProfile = new JobRecruiter({
      userId,
      jobTitle,
      companyName,
      jobDescription,
      yearsOfExperience,
    });
    await recruiterProfile.save();

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { jobRecruiterProfile: recruiterProfile._id },
      { new: true }
    );

    if (!updatedUser) {
      console.error("User not found for update with id:", userId);
      return res.status(400).send("User not found for update");
    }

    res.redirect("/recruiter/dashboard"); // Adjust this redirect as needed
  } catch (err) {
    console.error("Error saving recruiter profile:", err);
    res.status(500).send("Internal Server Error");
  }
};

exports.saveJobSeekerProfile = async (req, res) => {
  if (!req.session.user) return res.redirect("/login");

  const userId = req.session.user._id || req.session.user.id;
  const { skills, education, experience } = req.body;

  try {
    const jobSeekerProfile = new Job({
      userId,
      skills,
      education,
      experience,
    });
    await jobSeekerProfile.save();

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { jobSeekerProfile: jobSeekerProfile._id },
      { new: true }
    );

    if (!updatedUser) {
      console.error("User not found for update with id:", userId);
      return res.status(400).send("User not found for update");
    }

    res.redirect("/jobseeker/dashboard"); // Adjust this as needed
  } catch (err) {
    console.error("Error saving job seeker profile:", err);
    res.status(500).send("Internal Server Error");
  }
};
