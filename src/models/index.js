const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");
const initUserModel = require("./user.model");

const db = {};

db.sequelize = sequelize;
db.Sequelize = DataTypes;
db.User = initUserModel(sequelize, DataTypes);

module.exports = db;
