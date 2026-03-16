const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Course = require("../models/Course");

dotenv.config();

const courses = [
  {
    code: "CSE101",
    title: "Introduction to Programming",
    credits: 3,
    instructor: "Dr. Maya Sen",
    capacity: 50,
    semester: "Fall 2026",
    description: "Variables, control flow, functions, and basic problem solving."
  },
  {
    code: "CSE202",
    title: "Data Structures",
    credits: 4,
    instructor: "Prof. Arif Khan",
    capacity: 40,
    semester: "Fall 2026",
    description: "Arrays, linked lists, stacks, queues, trees, and hash tables."
  },
  {
    code: "MAT201",
    title: "Discrete Mathematics",
    credits: 3,
    instructor: "Dr. Lina Das",
    capacity: 45,
    semester: "Fall 2026",
    description: "Logic, sets, relations, combinatorics, and graph theory."
  },
  {
    code: "BUS110",
    title: "Communication Skills",
    credits: 2,
    instructor: "Ms. Sonia Rahman",
    capacity: 60,
    semester: "Fall 2026",
    description: "Written and oral communication for professional settings."
  }
];

const seedCourses = async () => {
  try {
    await connectDB();

    for (const course of courses) {
      await Course.updateOne({ code: course.code }, { $set: course }, { upsert: true });
    }

    console.log("Courses seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedCourses();
