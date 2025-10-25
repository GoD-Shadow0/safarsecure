// backend/src/models/alert.js
module.exports = (sequelize, DataTypes) => {
  const Alert = sequelize.define('Alert', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    type: { type: DataTypes.STRING, allowNull: false },
    message: { type: DataTypes.STRING, allowNull: false },
    latitude: { type: DataTypes.FLOAT, allowNull: false },
    longitude: { type: DataTypes.FLOAT, allowNull: false },
    resolved: { type: DataTypes.BOOLEAN, defaultValue: false }
  });

  Alert.associate = (models) => {
    Alert.belongsTo(models.Tourist, { foreignKey: 'touristId', onDelete: 'CASCADE' });
  };

  return Alert;
};
