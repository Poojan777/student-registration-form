const express = require("express");
const {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse
} = require("../controllers/courseController");
const { protect, authorizeRoles } = require("../middleware/auth");

const router = express.Router();

router.get("/", getCourses);
router.post("/", protect, authorizeRoles("admin"), createCourse);
router.put("/:id", protect, authorizeRoles("admin"), updateCourse);
router.delete("/:id", protect, authorizeRoles("admin"), deleteCourse);

module.exports = router;
