const express = require("express");
const teacherController = require("../controllers/teacherController");

const router = express.Router();
router.get("/teachers", teacherController.getTeachers);
router.get("/teachers/:id", teacherController.getTeacher);
router.post("/teachers", teacherController.createTeacher);
router.put("/teachers/:id", teacherController.updateTeacher);
router.delete("/teachers/:id", teacherController.deleteTeacher);

module.exports = router;
