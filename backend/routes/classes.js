const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Register a class
router.post('/', async (req, res) => {
  const { semester, type, section, name } = req.body;
  try {
    const academicClass = await prisma.academicClass.create({
      data: { 
        semester: parseInt(semester), 
        type, 
        section, 
        name: name || `SEM-${semester}${section}`
      }
    });
    res.status(201).json(academicClass);
  } catch (error) {
    if (error.code === 'P2002') return res.status(400).json({ message: 'Class already exists' });
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all classes
router.get('/', async (req, res) => {
  try {
    const classes = await prisma.academicClass.findMany({
      include: {
        assignments: {
          include: {
            subject: true,
            teacher: true
          }
        }
      }
    });
    res.json(classes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete a class
router.delete('/:id', async (req, res) => {
  try {
    await prisma.academicClass.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.json({ message: 'Class deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
