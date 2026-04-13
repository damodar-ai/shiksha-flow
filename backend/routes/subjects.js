const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Add a subject
router.post('/', async (req, res) => {
  const { name, code, type, semester, weeklyTheory, weeklyLab } = req.body;
  try {
    const subject = await prisma.subject.create({
      data: { 
        name, 
        code, 
        type, 
        semester: parseInt(semester),
        weeklyTheory: parseInt(weeklyTheory) || 3,
        weeklyLab: parseInt(weeklyLab) || 1
      }
    });
    res.status(201).json(subject);
  } catch (error) {
    if (error.code === 'P2002') return res.status(400).json({ message: 'Subject code already exists' });
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all subjects
router.get('/', async (req, res) => {
  const { semester } = req.query;
  try {
    const whereClause = {};
    if (semester) whereClause.semester = parseInt(semester);
    
    const subjects = await prisma.subject.findMany({
      where: whereClause
    });
    res.json(subjects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
