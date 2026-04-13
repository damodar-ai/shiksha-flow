const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

dotenv.config();

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const teacherRoutes = require('./routes/teachers');
const subjectRoutes = require('./routes/subjects');
const timetableRoutes = require('./routes/timetable');
const leaveRoutes = require('./routes/leaves');
const assignmentRoutes = require('./routes/assignments');
const classRoutes = require('./routes/classes');

app.use('/api/auth', authRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/subjects', subjectRoutes);
app.use('/api/timetable', timetableRoutes);
app.use('/api/leaves', leaveRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/classes', classRoutes);


// Health Check
app.get('/health', (req, res) => res.json({ status: 'OK', timestamp: new Date() }));

// Serve Static Files (Frontend)
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// SPA Wildcard - catch all routes and return index.html
app.get(/^(?!\/api).+/, (req, res) => {
  res.sendFile(path.resolve(__dirname, '../frontend/dist/index.html'));
});




const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Shiksha Flow Server running on port ${PORT}`);
});

