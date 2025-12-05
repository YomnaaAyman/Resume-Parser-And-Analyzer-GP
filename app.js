const express = require("express");
const path = require("path");
const session = require("express-session");
const mongoose = require("mongoose");

const app = express();

// Connect MongoDB
mongoose
  .connect(
    "mongodb+srv://yomnaa43:yomna1234@insightmatch.rzv5ng4.mongodb.net/ResumeParser?retryWrites=true&w=majority&appName=INSIGHTMATCH"
  )
  .then(() => {
    app.listen(3000, () => console.log("Server running on port 3000"));
  })
  .catch((err) => {
    console.log("Error connecting to DB:", err);
  });

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "static")));
app.use(
  session({
    secret: "someSecretKey",
    resave: false,
    saveUninitialized: true,
  })
);

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
const authRoutes = require("./routes/authRoutes");
const appRoutes = require("./routes/appRoutes");

app.use("/", authRoutes);
app.use("/", appRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render("404");
});
