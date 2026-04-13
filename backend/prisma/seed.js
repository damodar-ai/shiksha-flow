const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.timetableEntry.deleteMany();
  await prisma.teacherAvailability.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.leaveRequest.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.timeSlot.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash('password123', 10);

  // Users
  const admin = await prisma.user.create({
    data: { name: 'Dr. Rajesh Kumar', email: 'admin@shikshaflow.edu', password, role: 'ADMIN', department: 'Computer Science', avatar: 'RK' }
  });

  const anita = await prisma.user.create({
    data: { name: 'Prof. Anita Sharma', email: 'anita@shikshaflow.edu', password, role: 'TEACHER', department: 'Computer Science', expertise: 'Web Designing,Web Technologies', avatar: 'AS' }
  });

  const vikram = await prisma.user.create({
    data: { name: 'Dr. Vikram Patel', email: 'vikram@shikshaflow.edu', password, role: 'TEACHER', department: 'Computer Science', expertise: 'English,Literature', avatar: 'VP' }
  });

  const meera = await prisma.user.create({
    data: { name: 'Prof. Meera Reddy', email: 'meera@shikshaflow.edu', password, role: 'TEACHER', department: 'Computer Science', expertise: 'Hardware,Troubleshooting', avatar: 'MR' }
  });

  const suresh = await prisma.user.create({
    data: { name: 'Dr. Suresh Iyer', email: 'suresh@shikshaflow.edu', password, role: 'TEACHER', department: 'Computer Science', expertise: 'Cyber Security,E-Commerce', avatar: 'SI', facultyType: 'GUEST' }
  });

  const priya = await prisma.user.create({
    data: { name: 'Prof. Priya Nair', email: 'priya@shikshaflow.edu', password, role: 'TEACHER', department: 'Computer Science', expertise: 'Environmental Science,Sustainability', avatar: 'PN' }
  });

  const amit = await prisma.user.create({
    data: { name: 'Amit Mehta', email: 'amit@shikshaflow.edu', password, role: 'STUDENT', department: 'Computer Science', semester: 2, section: 'A', avatar: 'AM' }
  });

  // Subjects
  const subj1 = await prisma.subject.create({ data: { name: 'Web Designing', code: 'BCA201', type: 'Theory', semester: 2 } });
  const subj2 = await prisma.subject.create({ data: { name: 'English Language and Literature', code: 'BCA202', type: 'Theory', semester: 2 } });
  const subj3 = await prisma.subject.create({ data: { name: 'Computer Hardware and Troubleshooting', code: 'BCA203', type: 'Theory', semester: 2 } });
  const subj4 = await prisma.subject.create({ data: { name: 'Co-curricular I', code: 'BCA204', type: 'Theory', semester: 2 } });
  const subj5 = await prisma.subject.create({ data: { name: 'E-Commerce and Cyber Security', code: 'BCA205', type: 'Theory', semester: 2 } });
  const subj6 = await prisma.subject.create({ data: { name: 'Environmental Science and Sustainable Development', code: 'BCA206', type: 'Theory', semester: 2 } });
  const subj7 = await prisma.subject.create({ data: { name: 'Library', code: 'LIB', type: 'Other', semester: 2 } });
  const subj8 = await prisma.subject.create({ data: { name: 'Lunch', code: 'LUNCH', type: 'Break', semester: 2 } });

  // Time Slots
  const slot1 = await prisma.timeSlot.create({ data: { label: '10:30 - 11:30', period: 1, slot: 'morning' } });
  const slot2 = await prisma.timeSlot.create({ data: { label: '11:30 - 12:30', period: 2, slot: 'morning' } });
  const slot3 = await prisma.timeSlot.create({ data: { label: '12:30 - 1:30', period: 3, slot: 'morning' } });
  const slot4 = await prisma.timeSlot.create({ data: { label: '1:30 - 2:30', period: 4, slot: 'lunch' } });
  const slot5 = await prisma.timeSlot.create({ data: { label: '2:30 - 3:30', period: 5, slot: 'afternoon' } });
  const slot6 = await prisma.timeSlot.create({ data: { label: '3:40 - 4:40', period: 6, slot: 'afternoon' } });

  // Timetable Entries — Monday
  await prisma.timetableEntry.createMany({
    data: [
      { day: 'Monday', room: 'G-20', semester: 2, section: 'A', teacherId: anita.id, subjectId: subj1.id, periodId: slot1.id },
      { day: 'Monday', room: 'G-20', semester: 2, section: 'A', teacherId: vikram.id, subjectId: subj2.id, periodId: slot2.id },
      { day: 'Monday', room: 'G-20', semester: 2, section: 'A', teacherId: meera.id, subjectId: subj3.id, periodId: slot3.id },
      { day: 'Monday', room: 'G-20', semester: 2, section: 'A', teacherId: null,      subjectId: subj8.id, periodId: slot4.id },
      { day: 'Monday', room: 'G-20', semester: 2, section: 'A', teacherId: priya.id, subjectId: subj4.id, periodId: slot5.id },
      { day: 'Monday', room: 'G-20', semester: 2, section: 'A', teacherId: suresh.id, subjectId: subj5.id, periodId: slot6.id },
    ]
  });

  // Teacher Availability
  const teachers = [anita, vikram, meera, suresh, priya];
  for (const t of teachers) {
    await prisma.teacherAvailability.create({
      data: {
        teacherId: t.id,
        slot: 'full',
        days: 'Monday,Tuesday,Wednesday,Thursday,Friday'
      }
    });
  }

  console.log('✅ BCA 2nd SEM database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
