const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get all leave requests
router.get('/', async (req, res) => {
  try {
    const leaves = await prisma.leaveRequest.findMany({
      include: {
        teacher: { select: { id: true, name: true, avatar: true, expertise: true } },
        substitute: { select: { id: true, name: true, avatar: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(leaves);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Apply for leave
router.post('/', async (req, res) => {
  const { teacherId, type, startDate, endDate, reason, periods } = req.body;
  try {
    const leave = await prisma.leaveRequest.create({
      data: {
        teacherId: parseInt(teacherId),
        type,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        reason,
        periods: periods ? (Array.isArray(periods) ? periods.join(',') : periods) : undefined
      }
    });

    // Notify Admin
    const admins = await prisma.user.findMany({ where: { role: 'ADMIN' } });
    for (const admin of admins) {
      await prisma.notification.create({
        data: {
          userId: admin.id,
          message: `Leave request from teacher ID ${teacherId}`,
          type: 'leave_request'
        }
      });
    }

    res.json({ message: 'Request sent', leave });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Approve and assign substitute
router.patch('/:id/approve', async (req, res) => {
  const { substituteId } = req.body;
  try {
    const leave = await prisma.leaveRequest.update({
      where: { id: parseInt(req.params.id) },
      data: {
        status: 'APPROVED',
        substituteId: parseInt(substituteId)
      },
      include: { teacher: true }
    });

    // Notify Teacher & Substitute
    await prisma.notification.create({
      data: {
        userId: leave.teacherId,
        message: 'Your leave has been approved.',
        type: 'leave_request'
      }
    });

    await prisma.notification.create({
      data: {
        userId: parseInt(substituteId),
        message: `You are assigned as a substitute for ${leave.teacher.name}.`,
        type: 'substitution'
      }
    });

    res.json(leave);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get substitute suggestions (Engine Core)
router.get('/suggestions', async (req, res) => {
  const { teacherId, day, periods } = req.query;
  const periodIds = periods.split(',').map(Number);

  try {
    const teachers = await prisma.user.findMany({
      where: { role: 'TEACHER', id: { not: parseInt(teacherId) } },
      include: {
        availability: true,
        timetableEntries: { where: { day } }
      }
    });

    const suggestions = teachers.map(t => {
      let score = 0;
      const reasons = [];

      // No timetable conflict
      const hasConflict = t.timetableEntries.some(e => periodIds.includes(e.periodId));
      if (!hasConflict) {
         score += 50;
         reasons.push('No conflict');
      } else {
         reasons.push('⚠ Conflict exists');
      }

      // Availability check
      if (t.availability && t.availability.days.includes(day)) {
        score += 30;
        reasons.push('Available on day');
      }

      // Expertise/Load could be added here similar to mockData
      return { teacher: { id: t.id, name: t.name, avatar: t.avatar }, score, reasons, hasConflict };
    }).sort((a,b) => b.score - a.score);

    res.json(suggestions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
