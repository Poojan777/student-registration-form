const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");

const withEnrollmentCounts = async (courses) => {
  const normalizedCourses = Array.isArray(courses) ? courses : [courses];

  const mapped = await Promise.all(
    normalizedCourses.map(async (course) => {
      const enrolledCount = await Enrollment.countDocuments({
        course: course._id,
        status: "enrolled"
      });

      return {
        ...course.toObject(),
        enrolledCount,
        seatsRemaining: Math.max(course.capacity - enrolledCount, 0)
      };
    })
  );

  return Array.isArray(courses) ? mapped : mapped[0];
};

const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    const enrichedCourses = await withEnrollmentCounts(courses);
    return res.status(200).json(enrichedCourses);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const createCourse = async (req, res) => {
  try {
    const { code, title, credits, instructor, capacity, semester, description } = req.body;

    if (!code || !title || !credits || !instructor || !capacity || !semester) {
      return res.status(400).json({ message: "Required fields are missing" });
    }

    const existing = await Course.findOne({ code: code.toUpperCase() });
    if (existing) {
      return res.status(400).json({ message: "Course code already exists" });
    }

    const course = await Course.create({
      code,
      title,
      credits,
      instructor,
      capacity,
      semester,
      description: description || ""
    });

    return res.status(201).json(course);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const updateCourse = async (req, res) => {
  try {
    const updated = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) {
      return res.status(404).json({ message: "Course not found" });
    }

    return res.status(200).json(updated);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    await Enrollment.deleteMany({ course: course._id });
    await course.deleteOne();

    return res.status(200).json({ message: "Course and related enrollments removed" });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse
};
