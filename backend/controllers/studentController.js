const User = require("../models/User");
const Enrollment = require("../models/Enrollment");

const getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student" }).select("-password").sort({ createdAt: -1 });
    return res.status(200).json(students);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getStudentById = async (req, res) => {
  try {
    const student = await User.findOne({ _id: req.params.id, role: "student" }).select("-password");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json(student);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const updateStudent = async (req, res) => {
  try {
    const allowedFields = ["fullName", "department"];
    const payload = {};

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        payload[field] = req.body[field];
      }
    });

    const updated = await User.findOneAndUpdate(
      { _id: req.params.id, role: "student" },
      payload,
      { new: true, runValidators: true }
    ).select("-password");

    if (!updated) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json(updated);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const student = await User.findOne({ _id: req.params.id, role: "student" });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    await Enrollment.deleteMany({ student: student._id });
    await student.deleteOne();

    return res.status(200).json({ message: "Student and enrollments removed" });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent
};
