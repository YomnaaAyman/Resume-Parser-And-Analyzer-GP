const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

router.get("/login", authController.loginPage);
router.post("/login", authController.loginUser);

router.get("/signup", authController.signupPage);
router.post("/signup", authController.signupUser);

module.exports = router;
// // Routes for job seeker to complete profile
// router.get('/jobseeker/profile', ensureAuthenticated, ensureJobSeeker, profileController.jobSeekerProfilePage);
// router.post('/jobseeker/profile', ensureAuthenticated, ensureJobSeeker, profileController.saveJobSeekerProfile);

// // Routes for job recruiter to complete profile
// router.get('/recruiter/profile', ensureAuthenticated, ensureJobRecruiter, profileController.jobRecruiterProfilePage);
// router.post('/recruiter/profile', ensureAuthenticated, ensureJobRecruiter, profileController.saveJobRecruiterProfile);
