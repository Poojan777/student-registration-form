const express = require("express");
const { registerStudent, loginStudent, getCurrentUser } = require("../controllers/authController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.get("/me", protect, getCurrentUser);

module.exports = router;
