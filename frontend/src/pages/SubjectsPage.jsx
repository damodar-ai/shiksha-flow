import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FlaskConical } from 'lucide-react';
import { SUBJECTS, USERS, TIMETABLE_ENTRIES } from '../data/mockData';
import { SkeletonCard } from '../components/LoadingStates';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function SubjectsPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  return (
    <div className="p-6 max-w-[1200px]" id="subjects-page">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-surface-900">My Subjects</h1>
        <p className="text-surface-500 mt-1">Semester 5 — Computer Science</p>
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SUBJECTS.map(subject => {
          const isLab = subject.type === 'Lab';
          const entries = TIMETABLE_ENTRIES.filter(e => e.subjectId === subject.id);
          const teacherIds = [...new Set(entries.map(e => e.teacherId))];
          const subTeachers = teacherIds.map(id => USERS.find(u => u.id === id)).filter(Boolean);

          return (
            <motion.div key={subject.id} variants={item} className="card p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-3 mb-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${isLab ? 'bg-gradient-to-br from-violet-500 to-purple-600' : 'bg-gradient-to-br from-primary-500 to-primary-700'}`}>
                  {isLab ? <FlaskConical className="w-5 h-5 text-white" /> : <BookOpen className="w-5 h-5 text-white" />}
                </div>
                <div>
                  <p className="text-base font-bold text-surface-900">{subject.name}</p>
                  <p className="text-xs text-surface-500">{subject.code} · {subject.type}</p>
                </div>
              </div>

              <div className="space-y-2">
                {subTeachers.map(t => (
                  <div key={t.id} className="flex items-center gap-2 text-sm text-surface-600">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-[9px] font-bold">
                      {t.avatar}
                    </div>
                    {t.name}
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-surface-100 flex justify-between text-xs text-surface-500">
                <span>{entries.length} sessions/week</span>
                <span className={`badge text-[10px] ${isLab ? 'badge-primary' : 'badge-info'}`}>
                  Semester {subject.semester}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
