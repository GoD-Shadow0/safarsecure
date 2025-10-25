require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./models'); // ✅ import everything from index.js

// Routes
const authRoutes = require('./routes/auth');
const touristRoutes = require('./routes/tourists');
const alertRoutes = require('./routes/alerts');
const authorityRoutes = require('./routes/authority');
const scoreRoutes = require('./routes/score');


const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/tourists', touristRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/authority', authorityRoutes);
app.use('/api/score', scoreRoutes);
app.use('/api/alerts', alertRoutes);

const PORT = process.env.PORT || 4000;

// ✅ Sync all models
db.sequelize.sync({ alter: true })
  .then(() => {
    console.log("✅ Database synced");
    app.listen(PORT, () => console.log(`SafarSecure backend running on port ${PORT}`));
  })
  .catch(err => {
    console.error("❌ DB sync failed:", err);
  });
