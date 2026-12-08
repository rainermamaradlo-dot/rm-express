const mongoose = require("mongoose");
const Teacher = require("../models/Teacher");

function validateTeacher(body) {
  const { name, email, subject, department } = body || {};
  return typeof name === "string" && !!name.trim() &&
    typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) &&
    typeof subject === "string" && !!subject.trim() &&
    typeof department === "string" && !!department.trim();
}

const teacherFields = (body) => ({ name: body.name.trim(), email: body.email.trim().toLowerCase(), subject: body.subject.trim(), department: body.department.trim() });

async function getTeachers(req, res) {
  try { res.status(200).json(await Teacher.find().sort({ name: 1 }).lean()); }
  catch (error) { console.error("Error retrieving teachers:", error); res.status(500).json({ message: "Could not load teachers." }); }
}

async function getTeacher(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid teacher ID." });
  try {
    const teacher = await Teacher.findById(req.params.id).lean();
    if (!teacher) return res.status(404).json({ message: "Teacher not found." });
    res.json(teacher);
  } catch (error) { console.error("Error retrieving teacher:", error); res.status(500).json({ message: "Could not load teacher." }); }
}

async function createTeacher(req, res) {
  if (!validateTeacher(req.body)) return res.status(400).json({ message: "Name, a valid email, subject, and department are required." });
  try { res.status(201).json({ message: "Teacher added successfully.", teacher: await Teacher.create(teacherFields(req.body)) }); }
  catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "A teacher with that email already exists." });
    if (error.name === "ValidationError") return res.status(400).json({ message: "Invalid teacher details.", error: error.message });
    console.error("Error adding teacher:", error); res.status(500).json({ message: "Could not add teacher." });
  }
}

async function updateTeacher(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid teacher ID." });
  if (!validateTeacher(req.body)) return res.status(400).json({ message: "Name, a valid email, subject, and department are required." });
  try {
    const teacher = await Teacher.findByIdAndUpdate(req.params.id, teacherFields(req.body), { new: true, runValidators: true });
    if (!teacher) return res.status(404).json({ message: "Teacher not found." });
    res.json({ message: "Teacher updated successfully.", teacher });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "A teacher with that email already exists." });
    if (error.name === "ValidationError") return res.status(400).json({ message: "Invalid teacher details.", error: error.message });
    console.error("Error updating teacher:", error); res.status(500).json({ message: "Could not update teacher." });
  }
}

async function deleteTeacher(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid teacher ID." });
  try {
    const teacher = await Teacher.findByIdAndDelete(req.params.id);
    if (!teacher) return res.status(404).json({ message: "Teacher not found." });
    res.json({ message: "Teacher deleted successfully." });
  } catch (error) { console.error("Error deleting teacher:", error); res.status(500).json({ message: "Could not delete teacher." }); }
}

module.exports = { getTeachers, getTeacher, createTeacher, updateTeacher, deleteTeacher };
