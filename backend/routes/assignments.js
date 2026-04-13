const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get assignments
router.get('/', async (req, res) => {
  const { semester, section } = req.query;
  try {
    const where = {};
    if (semester) where.semester = parseInt(semester);
    if (section) where.section = section;

    const assignments = await prisma.subjectTeacherAssignment.findMany({
      where,
      include: {
        teacher: { select: { id: true, name: true, avatar: true } },
        subject: true
      }
    });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create assignment
router.post('/', async (req, res) => {
  const { semester, section, teacherId, subjectId } = req.body;
  try {
    const semInt = parseInt(semester);
    
    // Find matching class
    const academicClass = await prisma.academicClass.findUnique({
      where: { semester_section: { semester: semInt, section } }
    });

    const assignment = await prisma.subjectTeacherAssignment.create({
      data: {
        semester: semInt,
        section,
        teacherId: parseInt(teacherId),
        subjectId: parseInt(subjectId),
        classId: academicClass?.id // Link if class is registered
      }
    });
    res.status(201).json(assignment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;
