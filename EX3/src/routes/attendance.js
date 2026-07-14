const express = require("express");

const router = express.Router();


const controller =
require("../controllers/attendanceController");



router.post(
"/attendance",
controller.markAttendance
);



router.get(
"/attendance",
controller.getAttendance
);



router.get(
"/classes/:id/attendance",
controller.getClassAttendance
);



router.get(
"/students/:id/attendance",
controller.getStudentSummary
);



module.exports = router;