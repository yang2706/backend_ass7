const { DataTypes } = require("sequelize");
const sequelize = require("../database");

const Class = sequelize.define("Class", {
    name: {
        type: DataTypes.STRING,
        allowNull:false
    },
    room: {
        type: DataTypes.STRING
    }
});

module.exports = Class;