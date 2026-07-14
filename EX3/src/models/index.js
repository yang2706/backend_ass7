const Student = require("./Student");
const Class = require("./Class");
const AttendanceRecord = require("./AttendanceRecord");


// Student relationship
Student.hasMany(AttendanceRecord);
AttendanceRecord.belongsTo(Student);


// Class relationship
Class.hasMany(AttendanceRecord);
AttendanceRecord.belongsTo(Class);


module.exports = {
    Student,
    Class,
    AttendanceRecord
};