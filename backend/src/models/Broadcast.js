// backend/src/models/broadcast.js
module.exports = (sequelize, DataTypes) => {
  const Broadcast = sequelize.define("Broadcast", {
    message: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    severity: {
      type: DataTypes.ENUM("low", "medium", "high", "normal"), // ✅ add "normal"
      defaultValue: "normal",
    },
  });
  return Broadcast;
};