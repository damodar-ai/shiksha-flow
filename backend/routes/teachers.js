const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const bcrypt = require('bcryptjs');

// Add a new teacher
router.post('/', async (req, res) => {
  const { name, email, department, facultyType, expertise, availability } = req.body;
  
  try {
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const teacher = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: 'TEACHER',
        department,
        facultyType,
        expertise: Array.isArray(expertise) ? expertise.join(',') : expertise,
        avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
      }
    });

    // Create availability record
    await prisma.teacherAvailability.create({
      data: {
        teacherId: teacher.id,
        slot: availability?.slot || 'full',
        days: availability?.days || 'Monday,Tuesday,Wednesday,Thursday,Friday'
      }
    });

    const { password: _, ...userData } = teacher;
    res.status(201).json(userData);
  } catch (error) {
    if (error.code === 'P2002') {
       return res.status(400).json({ message: 'Email already exists' });
    }
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all teachers
router.get('/', async (req, res) => {
  try {
    const teachers = await prisma.user.findMany({
      where: { role: 'TEACHER' },
      include: {
        availability: true,
        _count: {
          select: { timetableEntries: true }
        }
      }
    });

    const formatted = teachers.map(t => {
      const { password: _, ...data } = t;
      return {
        ...data,
        expertise: data.expertise ? data.expertise.split(',') : [],
        currentLoad: t._count.timetableEntries
      };
    });

    res.json(formatted);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update teacher details
router.patch('/:id', async (req, res) => {
  const { expertise, facultyType, department, availability } = req.body;
  try {
    const data = {
      expertise: expertise ? (Array.isArray(expertise) ? expertise.join(',') : expertise) : undefined,
      facultyType,
      department
    };

    const teacher = await prisma.user.update({
      where: { id: parseInt(req.params.id) },
      data
    });

    if (availability) {
      await prisma.teacherAvailability.upsert({
        where: { teacherId: parseInt(req.params.id) },
        update: {
          slot: availability.slot,
          days: Array.isArray(availability.days) ? availability.days.join(',') : availability.days
        },
        create: {
          teacherId: parseInt(req.params.id),
          slot: availability.slot,
          days: Array.isArray(availability.days) ? availability.days.join(',') : availability.days
        }
      });
    }

    const { password: _, ...userData } = teacher;
    res.json(userData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
