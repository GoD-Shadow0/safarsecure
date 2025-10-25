// backend/src/models/index.js
const { Sequelize, DataTypes } = require('sequelize');

// ✅ Load environment variables
require('dotenv').config();

// ✅ Use .env directly
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: false, // disable SQL logs in console
  }
);

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.Tourist = require('./tourist')(sequelize, DataTypes);
db.Authority = require('./authority')(sequelize, DataTypes);
db.Alert = require('./alert')(sequelize, DataTypes);
db.Broadcast = require('./Broadcast')(sequelize, DataTypes);

// Setup associations if models define them
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

module.exports = db;
