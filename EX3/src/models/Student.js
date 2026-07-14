const { DataTypes } = require("sequelize");
const sequelize = require("../database");

const Student = sequelize.define("Student", {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        unique: true
    }
});

module.exports = Student;