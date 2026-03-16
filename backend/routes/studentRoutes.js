const express = require("express");
const {
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent
} = require("../controllers/studentController");
const { protect, authorizeRoles } = require("../middleware/auth");

const router = express.Router();

router.use(protect, authorizeRoles("admin"));
router.get("/", getStudents);
router.get("/:id", getStudentById);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

module.exports = router;
