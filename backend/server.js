const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const assessmentRoutes = require('./routes/assessmentRoutes'); // must be correct path

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

// DEBUG - Add this to check what assessmentRoutes contains:
console.log('assessmentRoutes:', assessmentRoutes);

app.use('/api/assessment', assessmentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
