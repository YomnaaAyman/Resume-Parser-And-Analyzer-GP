const User = require("../models/User");
const bcrypt = require("bcrypt");

// Render login page
exports.loginPage = (req, res) => {
  res.render("login");
};

// Login user
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.render("login", { error: "Please provide email and password" });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.render("login", { error: "User not found" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.render("login", { error: "Invalid password" });
  }

  req.session.user = {
    id: user._id,
    email: user.email,
    fullName: user.fullName,
    accountType: user.accountType,
  };

  if (user.accountType === "jobSeeker") {
    res.redirect("/jobseeker/dashboard");
  } else if (user.accountType === "jobRecruiter") {
    res.redirect("/recruiter/dashboard");
  } else {
    res.redirect("/main");
  }
};

// Render signup page
exports.signupPage = (req, res) => {
  res.render("signup");
};

// Signup user
exports.signupUser = async (req, res) => {
  const {
    fullName,
    email,
    password,
    confirmPassword,
    accountType,
    address,
    phoneNumber,
  } = req.body;

  if (!fullName || !email || !password || !accountType) {
    return res.render("signup", {
      error: "All required fields must be filled",
    });
  }

  if (password !== confirmPassword) {
    return res.render("signup", {
      error: "Passwords do not match",
    });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.render("signup", { error: "Email already in use" });
  }

  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const user = new User({
      fullName,
      email,
      password: hashedPassword,
      accountType,
      address,
      phoneNumber,
    });

    await user.save();
    console.log("✅ User saved successfully");
    res.redirect("/login");
  } catch (err) {
    console.error("❌ Error saving user:", err);
    res.render("signup", { error: "Failed to create user" });
  }
};
