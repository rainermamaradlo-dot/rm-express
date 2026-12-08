const mongoose = require("mongoose");
const Student = require("../models/Student");

async function addStudent(req, res) {
  try {
    const { name, email, course, yearLevel } = req.body || {};
    if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim() || typeof course !== "string" || !course.trim() || !Number.isInteger(yearLevel) || yearLevel < 1 || yearLevel > 4) {
      return res.status(400).json({ message: "Name, email, course, and year level from 1 to 4 are required." });
    }
    const student = await Student.create({ name: name.trim(), email: email.trim().toLowerCase(), course: course.trim(), yearLevel });
    res.status(201).json({ message: "Student successfully added!", student });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "A student with that email already exists." });
    if (error.name === "ValidationError") return res.status(400).json({ message: "Invalid student details.", error: error.message });
    console.error("Error adding student:", error);
    res.status(500).json({ message: "Error adding student." });
  }
}

async function getStudents(req, res) {
  try {
    const students = await Student.find().sort({ name: 1 }).lean();
    res.status(200).json(students);
  } catch (error) {
    console.error("Error retrieving students:", error);
    res.status(500).json({ message: "Error retrieving students." });
  }
}

async function getStudent(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid student ID." });
  try {
    const student = await Student.findById(req.params.id).lean();
    if (!student) return res.status(404).json({ message: "Student not found." });
    res.status(200).json(student);
  } catch (error) {
    console.error("Error retrieving student:", error);
    res.status(500).json({ message: "Error retrieving student." });
  }
}

async function updateStudent(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid student ID." });
  const { name, email, course, yearLevel } = req.body || {};
  if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim() || typeof course !== "string" || !course.trim() || !Number.isInteger(yearLevel) || yearLevel < 1 || yearLevel > 4) {
    return res.status(400).json({ message: "Name, email, course, and year level from 1 to 4 are required." });
  }
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, { name: name.trim(), email: email.trim().toLowerCase(), course: course.trim(), yearLevel }, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ message: "Student not found." });
    res.status(200).json({ message: "Student successfully updated!", student });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "A student with that email already exists." });
    if (error.name === "ValidationError") return res.status(400).json({ message: "Invalid student details.", error: error.message });
    console.error("Error updating student:", error);
    res.status(500).json({ message: "Error updating student." });
  }
}

async function deleteStudent(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid student ID." });
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found." });
    res.status(200).json({ message: "Student successfully deleted!" });
  } catch (error) {
    console.error("Error deleting student:", error);
    res.status(500).json({ message: "Error deleting student." });
  }
}

module.exports = { addStudent, getStudents, getStudent, updateStudent, deleteStudent };
