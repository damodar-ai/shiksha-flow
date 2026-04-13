const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Generate Timetable (Core Engine - Class Centric)
router.post('/generate', async (req, res) => {
  const { semester, section } = req.body;
  if (!semester || !section) return res.status(400).json({ message: 'Semester and Section are required' });

  try {
    const semInt = parseInt(semester);
    
    // 0. Verify Class exists
    const academicClass = await prisma.academicClass.findUnique({
      where: { semester_section: { semester: semInt, section } }
    });

    if (!academicClass) {
      return res.status(404).json({ message: 'Class not registered. Please register the class first.' });
    }

    // 1. Get assignments for THIS EXACT CLASS
    const assignments = await prisma.subjectTeacherAssignment.findMany({
      where: { semester: semInt, section },
      include: {
        subject: true,
        teacher: {
          include: { availability: true }
        }
      }
    });

    if (assignments.length === 0) {
      return res.status(400).json({ message: `No faculty assignments found for ${academicClass.name}` });
    }

    // 2. Clear existing entries for this class
    await prisma.timetableEntry.deleteMany({
      where: { semester: semInt, section }
    });

    // 3. Get Time slots & Special subjects
    const slots = await prisma.timeSlot.findMany({ orderBy: { period: 'asc' } });
    const specialSubjects = await prisma.subject.findMany({
      where: { type: { in: ['Break', 'Other'] } }
    });
    const lunchSub = specialSubjects.find(s => s.name.toLowerCase().includes('lunch'));

    // 4. Track weekly sessions required for this class
    const classProgress = assignments.map(a => ({
      ...a,
      theoryRemaining: a.subject.weeklyTheory,
      labRemaining: a.subject.weeklyLab,
    }));

    const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const newEntries = [];

    // 5. Fill Timetable Day by Day, Slot by Slot for the CLASS
    for (const day of DAYS) {
      for (const slot of slots) {
        let selectedSubjectId, selectedTeacherId;

        // Rule: Lunch Break
        if (slot.slot === 'lunch' && lunchSub) {
          selectedSubjectId = lunchSub.id;
          selectedTeacherId = null;
        } 
        else {
          // Rule: Prioritize Double Lab periods or standard Theory
          const candidates = classProgress.filter(p => {
             const total = p.theoryRemaining + p.labRemaining;
             if (total <= 0) return false;

             // Ensure teacher is available for this slot
             const tSlot = p.teacher.availability?.slot || 'full';
             const tDays = p.teacher.availability?.days || 'Monday,Tuesday,Wednesday,Thursday,Friday';
             
             if (tSlot === 'morning' && slot.slot !== 'morning') return false;
             if (tSlot === 'afternoon' && slot.slot !== 'afternoon') return false;
             if (!tDays.includes(day)) return false;

             return true;
          });

          if (candidates.length > 0) {
            // Sort: Prioritize subjects with most remaining work
            candidates.sort((a, b) => (b.theoryRemaining + b.labRemaining) - (a.theoryRemaining + a.labRemaining));
            const best = candidates[0];

            selectedSubjectId = best.subjectId;
            selectedTeacherId = best.teacherId;

            // Decrement remaining sessions
            if (best.theoryRemaining > 0) best.theoryRemaining--;
            else best.labRemaining--;
          } else {
            continue; // Leave blank if no subject assigned to class can fit
          }
        }

        newEntries.push({
          day,
          room: academicClass.section === 'A' ? 'Room-101' : 'Room-102', // Dynamic room logic example
          semester: semInt,
          section,
          classId: academicClass.id,
          teacherId: selectedTeacherId,
          subjectId: selectedSubjectId,
          periodId: slot.id
        });
      }
    }

    await prisma.timetableEntry.createMany({ data: newEntries });
    res.json({ 
      message: `Timetable for ${academicClass.name} generated successfully`, 
      count: newEntries.length 
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Engine failure during class-wise generation' });
  }
});


// Get Summary Statistics
router.get('/summary', async (req, res) => {
  const { semester, section } = req.query;
  try {
    const whereClause = {};
    if (semester) whereClause.semester = parseInt(semester);
    if (section) whereClause.section = section;

    const entries = await prisma.timetableEntry.findMany({
      where: whereClause,
      include: {
        subject: true
      }
    });

    const stats = {
      totalClasses: entries.length,
      theoryClasses: entries.filter(e => e.subject.type === 'Theory').length,
      practicalClasses: entries.filter(e => e.subject.type === 'Lab').length,
      bySubject: {}
    };

    entries.forEach(e => {
      const subName = e.subject.name;
      if (!stats.bySubject[subName]) {
        stats.bySubject[subName] = { theory: 0, practical: 0, total: 0 };
      }
      stats.bySubject[subName].total++;
      if (e.subject.type === 'Theory') stats.bySubject[subName].theory++;
      if (e.subject.type === 'Lab') stats.bySubject[subName].practical++;
    });

    res.json(stats);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get whole timetable
router.get('/', async (req, res) => {
  const { semester, section, teacherId } = req.query;
  try {
    const whereClause = {};
    if (semester) whereClause.semester = parseInt(semester);
    if (section) whereClause.section = section;
    if (teacherId) whereClause.teacherId = parseInt(teacherId);

    const entries = await prisma.timetableEntry.findMany({
      where: whereClause,
      include: {
        subject: true,
        timeSlot: true,
        teacher: {
          select: { id: true, name: true, avatar: true }
        }
      }
    });

    res.json(entries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get time slots
router.get('/slots', async (req, res) => {
  try {
    const slots = await prisma.timeSlot.findMany({
      orderBy: { period: 'asc' }
    });
    res.json(slots);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
