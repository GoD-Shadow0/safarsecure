// ✅ Fix the typo: module.Exports → module.exports
module.exports = (sequelize, DataTypes) => {
  const Tourist = sequelize.define("Tourist", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    phone: { type: DataTypes.STRING, allowNull: false },
    kycId: { type: DataTypes.STRING, allowNull: false },
    verified: { type: DataTypes.BOOLEAN, defaultValue: false },
    passwordHash: { type: DataTypes.STRING, allowNull: false },

    // Digital ID fields
    digitalId: { type: DataTypes.STRING }, // unique identifier
    digitalIdExpiry: { type: DataTypes.DATE },

    // Booking details
    pnr: { type: DataTypes.STRING },
    from: { type: DataTypes.STRING },
    to: { type: DataTypes.STRING },
    arrival: { type: DataTypes.DATE },
    departure: { type: DataTypes.DATE },

    blockchainId: { type: DataTypes.STRING },
    itinerary: { type: DataTypes.TEXT }
  });

  Tourist.associate = (models) => {
    Tourist.hasMany(models.Alert, { foreignKey: "touristId", onDelete: "CASCADE" });
  };

  return Tourist;
};