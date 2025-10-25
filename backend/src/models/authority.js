const { DataTypes } = require('sequelize');
const sequelize = require('./db');

module.exports = (sequelize, DataTypes) => {
  const Authority = sequelize.define('Authority', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING, allowNull: false }
  });
  return Authority;
};
