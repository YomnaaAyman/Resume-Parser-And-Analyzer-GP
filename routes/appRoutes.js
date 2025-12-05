const express = require("express");
const router = express.Router();
const multer = require("multer");
const appController = require("../controllers/appController");

// Multer setup for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Home and upload pages
router.get("/upload", appController.uploadPage);
router.post("/upload", upload.single("pdfFile"), appController.handleUpload);

// Jobs and matched results
router.get("/jobseeker/dashboard", appController.allJobs);
// router.get("/result", appController.matchingJobs); // matched jobs page
// router.get("/resultedCV", appController.matchingCVs); // matched CVs page
// In app.js or a dedicated route file
router.get("/result", (req, res) => {
  const matchedJobs = [
    {
      jobtitle: "Frontend Developer",
      jobcompany: "Tech Solutions Inc.",
      jobdescription: "Develop responsive UI using React and Tailwind CSS.",
      title: "frontend-developer",
    },
    {
      jobtitle: "Backend Engineer",
      jobcompany: "DataX Labs",
      jobdescription: "Design REST APIs and work with MongoDB and Node.js.",
      title: "backend-engineer",
    },
    {
      jobtitle: "UI/UX Designer",
      jobcompany: "Creative Minds Studio",
      jobdescription: "Create user-centered designs for web and mobile apps.",
      title: "ui-ux-designer",
    },
  ];

  res.render("result", { matchedJobs });
});

router.get("/resultedCV", (req, res) => {
  const matchedCVs = [
    {
      id: "1",
      name: "Yomna Ayman",
      email: "yomna@example.com",
      experience: "Full-stack developer with 3 years of experience.",
      skills: ["JavaScript", "Node.js", "React", "MongoDB"],
    },
    {
      id: "2",
      name: "Ali Hassan",
      email: "ali.hassan@example.com",
      experience: "Software engineer specialized in backend development.",
      skills: ["Python", "Django", "PostgreSQL"],
    },
    {
      id: "3",
      name: "Sara Mostafa",
      email: "sara.mostafa@example.com",
      experience:
        "UI/UX designer with a passion for accessibility and design systems.",
      skills: [], // Empty skills to test fallback
    },
  ];

  res.render("resultedCV", { matchedCVs });
});
// Profile
router.get("/profile", appController.userProfile);

// Recruiter Profile form routes
router.get("/recruiter/dashboard", appController.recruiterProfilePage);
router.post("/recruiter/dashboard", appController.saveRecruiterProfile);

// Index page
router.get("/", appController.indexPage);

module.exports = router;
