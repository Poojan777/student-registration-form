const dotenv = require("dotenv");
const connectDB = require("../config/db");
const User = require("../models/User");

dotenv.config();

const createAdmin = async () => {
  try {
    const [, , fullName, email, studentId, department, password] = process.argv;

    if (!fullName || !email || !studentId || !department || !password) {
      console.log("Usage: node scripts/createAdmin.js <fullName> <email> <studentId> <department> <password>");
      process.exit(1);
    }

    await connectDB();

    const existing = await User.findOne({ $or: [{ email: email.toLowerCase() }, { studentId }] });

    if (existing) {
      console.log("User already exists.");
      process.exit(0);
    }

    await User.create({
      fullName,
      email,
      studentId,
      department,
      password,
      role: "admin"
    });

    console.log("Admin user created successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Failed to create admin:", error.message);
    process.exit(1);
  }
};

createAdmin();
