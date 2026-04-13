// Mock data for Shiksha Flow
// This simulates the backend until it's connected

export const USERS = [
  { id: 1, name: 'Dr. Rajesh Kumar', email: 'admin@shikshaflow.edu', password: 'admin123', role: 'admin', department: 'Computer Science', avatar: 'RK' },
  { id: 2, name: 'Prof. Anita Sharma', email: 'anita@shikshaflow.edu', password: 'teacher123', role: 'teacher', department: 'Computer Science', expertise: ['Web Designing', 'Web Technologies'], avatar: 'AS', facultyType: 'Regular' },
  { id: 3, name: 'Dr. Vikram Patel', email: 'vikram@shikshaflow.edu', password: 'teacher123', role: 'teacher', department: 'Computer Science', expertise: ['English', 'Literature'], avatar: 'VP', facultyType: 'Regular' },
  { id: 4, name: 'Prof. Meera Reddy', email: 'meera@shikshaflow.edu', password: 'teacher123', role: 'teacher', department: 'Computer Science', expertise: ['Hardware', 'Troubleshooting'], avatar: 'MR', facultyType: 'Regular' },
  { id: 5, name: 'Dr. Suresh Iyer', email: 'suresh@shikshaflow.edu', password: 'teacher123', role: 'teacher', department: 'Computer Science', expertise: ['Cyber Security', 'E-Commerce'], avatar: 'SI', facultyType: 'Guest' },
  { id: 6, name: 'Prof. Priya Nair', email: 'priya@shikshaflow.edu', password: 'teacher123', role: 'teacher', department: 'Computer Science', expertise: ['Environmental Science', 'Sustainability'], avatar: 'PN', facultyType: 'Regular' },
  { id: 7, name: 'Amit Mehta', email: 'amit@shikshaflow.edu', password: 'student123', role: 'student', department: 'Computer Science', semester: 2, section: 'A', avatar: 'AM' },
  { id: 8, name: 'Sneha Gupta', email: 'sneha@shikshaflow.edu', password: 'student123', role: 'student', department: 'Computer Science', semester: 2, section: 'A', avatar: 'SG' },
];

export const SUBJECTS = [
  { id: 1, name: 'Web Designing', code: 'BCA201', type: 'Theory', semester: 2 },
  { id: 2, name: 'English Language and Literature', code: 'BCA202', type: 'Theory', semester: 2 },
  { id: 3, name: 'Computer Hardware and Troubleshooting', code: 'BCA203', type: 'Theory', semester: 2 },
  { id: 4, name: 'Co-curricular I', code: 'BCA204', type: 'Theory', semester: 2 },
  { id: 5, name: 'E-Commerce and Cyber Security', code: 'BCA205', type: 'Theory', semester: 2 },
  { id: 6, name: 'Environmental Science and Sustainable Development', code: 'BCA206', type: 'Theory', semester: 2 },
  { id: 7, name: 'Library', code: 'LIB', type: 'Other', semester: 2 },
  { id: 8, name: 'Lunch', code: 'LUNCH', type: 'Break', semester: 2 },
];

export const TIME_SLOTS = [
  { id: 1, label: '10:30 - 11:30', period: 1, slot: 'morning' },
  { id: 2, label: '11:30 - 12:30', period: 2, slot: 'morning' },
  { id: 3, label: '12:30 - 1:30', period: 3, slot: 'morning' },
  { id: 4, label: '1:30 - 2:30', period: 4, slot: 'lunch' },
  { id: 5, label: '2:30 - 3:30', period: 5, slot: 'afternoon' },
  { id: 6, label: '3:40 - 4:40', period: 6, slot: 'afternoon' },
];

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export const TIMETABLE_ENTRIES = [
  // Monday
  { id: 1, teacherId: 2, subjectId: 1, day: 'Monday', periodId: 1, room: 'G-20', semester: 2, section: 'A' },
  { id: 2, teacherId: 3, subjectId: 2, day: 'Monday', periodId: 2, room: 'G-20', semester: 2, section: 'A' },
  { id: 3, teacherId: 4, subjectId: 3, day: 'Monday', periodId: 3, room: 'G-20', semester: 2, section: 'A' },
  { id: 4, teacherId: null, subjectId: 8, day: 'Monday', periodId: 4, room: 'G-20', semester: 2, section: 'A' },
  { id: 5, teacherId: 6, subjectId: 4, day: 'Monday', periodId: 5, room: 'G-20', semester: 2, section: 'A' },
  { id: 6, teacherId: 5, subjectId: 5, day: 'Monday', periodId: 6, room: 'G-20', semester: 2, section: 'A' },

  // Tuesday
  { id: 7, teacherId: 2, subjectId: 1, day: 'Tuesday', periodId: 1, room: 'G-20', semester: 2, section: 'A' },
  { id: 8, teacherId: 3, subjectId: 2, day: 'Tuesday', periodId: 2, room: 'G-20', semester: 2, section: 'A' },
  { id: 9, teacherId: 4, subjectId: 3, day: 'Tuesday', periodId: 3, room: 'G-20', semester: 2, section: 'A' },
  { id: 10, teacherId: null, subjectId: 8, day: 'Tuesday', periodId: 4, room: 'G-20', semester: 2, section: 'A' },
  { id: 11, teacherId: 6, subjectId: 4, day: 'Tuesday', periodId: 5, room: 'G-20', semester: 2, section: 'A' },
  { id: 12, teacherId: 5, subjectId: 5, day: 'Tuesday', periodId: 6, room: 'G-20', semester: 2, section: 'A' },

  // Wednesday
  { id: 13, teacherId: 2, subjectId: 1, day: 'Wednesday', periodId: 1, room: 'G-20', semester: 2, section: 'A' },
  { id: 14, teacherId: 3, subjectId: 2, day: 'Wednesday', periodId: 2, room: 'G-20', semester: 2, section: 'A' },
  { id: 15, teacherId: 4, subjectId: 3, day: 'Wednesday', periodId: 3, room: 'G-20', semester: 2, section: 'A' },
  { id: 16, teacherId: null, subjectId: 8, day: 'Wednesday', periodId: 4, room: 'G-20', semester: 2, section: 'A' },
  { id: 17, teacherId: 6, subjectId: 4, day: 'Wednesday', periodId: 5, room: 'G-20', semester: 2, section: 'A' },
  { id: 18, teacherId: null, subjectId: 7, day: 'Wednesday', periodId: 6, room: 'G-20', semester: 2, section: 'A' },

  // Thursday
  { id: 19, teacherId: 2, subjectId: 1, day: 'Thursday', periodId: 1, room: 'G-20', semester: 2, section: 'A' },
  { id: 20, teacherId: 3, subjectId: 2, day: 'Thursday', periodId: 2, room: 'G-20', semester: 2, section: 'A' },
  { id: 21, teacherId: 5, subjectId: 5, day: 'Thursday', periodId: 3, room: 'G-20', semester: 2, section: 'A' },
  { id: 22, teacherId: null, subjectId: 8, day: 'Thursday', periodId: 4, room: 'G-20', semester: 2, section: 'A' },
  { id: 23, teacherId: 6, subjectId: 6, day: 'Thursday', periodId: 5, room: 'G-20', semester: 2, section: 'A' },
  { id: 24, teacherId: null, subjectId: 7, day: 'Thursday', periodId: 6, room: 'G-20', semester: 2, section: 'A' },

  // Friday
  { id: 25, teacherId: 2, subjectId: 1, day: 'Friday', periodId: 1, room: 'G-20', semester: 2, section: 'A' },
  { id: 26, teacherId: 5, subjectId: 5, day: 'Friday', periodId: 2, room: 'G-20', semester: 2, section: 'A' },
  { id: 27, teacherId: 5, subjectId: 5, day: 'Friday', periodId: 3, room: 'G-20', semester: 2, section: 'A' },
  { id: 28, teacherId: null, subjectId: 8, day: 'Friday', periodId: 4, room: 'G-20', semester: 2, section: 'A' },
  { id: 29, teacherId: 6, subjectId: 6, day: 'Friday', periodId: 5, room: 'G-20', semester: 2, section: 'A' },
  { id: 30, teacherId: null, subjectId: 7, day: 'Friday', periodId: 6, room: 'G-20', semester: 2, section: 'A' },
];

export const TEACHER_AVAILABILITY = [
  { teacherId: 2, slot: 'full', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
  { teacherId: 3, slot: 'morning', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
  { teacherId: 4, slot: 'full', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
  { teacherId: 5, slot: 'afternoon', days: ['Monday', 'Tuesday', 'Thursday', 'Friday'] },
  { teacherId: 6, slot: 'morning', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
];

export const LEAVE_REQUESTS = [
  {
    id: 1,
    teacherId: 2,
    type: 'full_day',
    startDate: '2026-04-07',
    endDate: '2026-04-07',
    reason: 'Medical appointment',
    status: 'pending',
    createdAt: '2026-04-06T10:00:00',
    periods: [],
  },
];

export const NOTIFICATIONS = [
  { id: 1, userId: 1, message: 'Prof. Anita Sharma has applied for leave on April 7', type: 'leave_request', read: false, createdAt: '2026-04-06T10:00:00' },
];

// Utility: get substitute suggestions ranked by match score
export function getSubstituteSuggestions(absentTeacherId, subjectId, day, periodIds) {
  const absentTeacher = USERS.find(u => u.id === absentTeacherId);
  const subject = SUBJECTS.find(s => s.id === subjectId);
  if (!absentTeacher || !subject) return [];

  const teachers = USERS.filter(u => u.role === 'teacher' && u.id !== absentTeacherId);

  return teachers.map(teacher => {
    let score = 0;
    const reasons = [];

    // Subject expertise match (0-40 points)
    const expertiseMatch = teacher.expertise?.some(e =>
      subject.name.toLowerCase().includes(e.toLowerCase()) || e.toLowerCase().includes(subject.name.toLowerCase())
    );
    if (expertiseMatch) {
      score += 40;
      reasons.push('Subject expert');
    }

    // Availability match (0-25 points)
    const availability = TEACHER_AVAILABILITY.find(a => a.teacherId === teacher.id);
    if (availability && availability.days.includes(day)) {
      const periodSlots = periodIds.map(pid => TIME_SLOTS.find(s => s.id === pid)?.slot);
      const allMatch = periodSlots.every(ps =>
        availability.slot === 'full' || availability.slot === ps
      );
      if (allMatch) {
        score += 25;
        reasons.push('Available in slot');
      }
    }

    // No timetable conflict (0-20 points)
    const hasConflict = periodIds.some(pid =>
      TIMETABLE_ENTRIES.some(te => te.teacherId === teacher.id && te.day === day && te.periodId === pid)
    );
    if (!hasConflict) {
      score += 20;
      reasons.push('No conflict');
    } else {
      reasons.push('⚠ Conflict exists');
    }

    // Workload balance (0-15 points)
    const currentLoad = TIMETABLE_ENTRIES.filter(te => te.teacherId === teacher.id).length;
    const avgLoad = TIMETABLE_ENTRIES.length / (teachers.length || 1);
    if (currentLoad <= avgLoad) {
      score += 15;
      reasons.push('Balanced workload');
    } else {
      reasons.push('⚠ Heavy workload');
    }

    return {
      teacher,
      score,
      reasons,
      hasConflict,
      currentLoad,
    };
  }).sort((a, b) => b.score - a.score);
}
