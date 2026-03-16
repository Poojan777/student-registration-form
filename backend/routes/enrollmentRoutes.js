const express = require("express");
const {
  enrollInCourse,
  getMyEnrollments,
  dropEnrollment,
  getAllEnrollments
} = require("../controllers/enrollmentController");
const { protect, authorizeRoles } = require("../middleware/auth");

const router = express.Router();

router.get("/", protect, authorizeRoles("admin"), getAllEnrollments);
router.get("/my", protect, getMyEnrollments);
router.post("/", protect, authorizeRoles("student", "admin"), enrollInCourse);
router.delete("/:id", protect, authorizeRoles("student", "admin"), dropEnrollment);

module.exports = router;
