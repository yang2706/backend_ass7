const { DataTypes } = require("sequelize");
const sequelize = require("../database");

const AttendanceRecord = sequelize.define("AttendanceRecord", {

    date:{
        type: DataTypes.DATEONLY,
        allowNull:false
    },

    status:{
        type: DataTypes.ENUM(
            "Present",
            "Absent"
        ),
        defaultValue:"Present"
    }

});


module.exports = AttendanceRecord;