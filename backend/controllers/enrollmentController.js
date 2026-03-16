const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");

const enrollInCourse = async (req, res) => {
  try {
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({ message: "courseId is required" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const existingEnrollment = await Enrollment.findOne({
      student: req.user._id,
      course: courseId
    });

    if (existingEnrollment && existingEnrollment.status === "enrolled") {
      return res.status(400).json({ message: "Already enrolled in this course" });
    }

    const totalEnrolled = await Enrollment.countDocuments({
      course: courseId,
      status: "enrolled"
    });

    if (totalEnrolled >= course.capacity) {
      return res.status(400).json({ message: "Course capacity reached" });
    }

    let enrollment;
    if (existingEnrollment) {
      existingEnrollment.status = "enrolled";
      enrollment = await existingEnrollment.save();
    } else {
      enrollment = await Enrollment.create({
        student: req.user._id,
        course: courseId,
        status: "enrolled"
      });
    }

    const populated = await enrollment.populate("course");
    return res.status(201).json(populated);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id })
      .populate("course")
      .sort({ createdAt: -1 });

    return res.status(200).json(enrollments);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const dropEnrollment = async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    if (String(enrollment.student) !== String(req.user._id) && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }

    enrollment.status = "dropped";
    await enrollment.save();

    return res.status(200).json({ message: "Enrollment dropped" });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getAllEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate("student", "fullName email studentId department")
      .populate("course", "code title credits semester")
      .sort({ createdAt: -1 });

    return res.status(200).json(enrollments);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  enrollInCourse,
  getMyEnrollments,
  dropEnrollment,
  getAllEnrollments
};
