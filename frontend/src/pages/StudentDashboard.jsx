import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, BookOpen, Bell, Clock, UserCheck, AlertCircle, Coffee, Book } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { SkeletonCard } from '../components/LoadingStates';

const API_URL = '/api';
const DAYS_MAP = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function StudentDashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState(DAYS_MAP[new Date().getDay()] || 'Monday');
  const [todayClasses, setTodayClasses] = useState([]);
  const [activeSubstitutions, setActiveSubstitutions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [todayRes, leavesRes] = await Promise.all([
          axios.get(`${API_URL}/timetable`, { params: { semester: user?.semester, section: user?.section, day: selectedDay } }),
          axios.get(`${API_URL}/leaves`)
        ]);
        setTodayClasses(todayRes.data);
        setActiveSubstitutions(leavesRes.data.filter(l => l.status === 'APPROVED' && l.substituteId));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user, selectedDay]);

  if (loading) return <div className="p-6"><SkeletonCard /></div>;

  return (
    <div className="p-6 max-w-[1400px]" id="student-dashboard">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Student Dashboard</h1>
        <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>Semester {user?.semester} · Section {user?.section} — Room No. G-20</p>
      </motion.div>

      {/* Day selector + Schedule */}
      <motion.div variants={container} initial="hidden" animate="show" className="card overflow-hidden">
        <div className="p-5 border-b border-surface-100 dark:border-surface-800 bg-surface-50/50 dark:bg-surface-900/50">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap
                  ${selectedDay === day
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700'
                  }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>
        <div className="p-4 space-y-3">
          {todayClasses.length > 0 ? (
            todayClasses
              .sort((a,b) => a.timeSlot.period - b.timeSlot.period)
              .map((entry, i) => {
                const subject = entry.subject;
                const slot = entry.timeSlot;
                const teacher = entry.teacher;
                const isLunch = subject?.name === 'Lunch';
                const isLibrary = subject?.name === 'Library';

                // Check if substituted
                const sub = activeSubstitutions.find(s => s.teacherId === entry.teacherId);

                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * i }}
                    className={`flex items-center gap-5 p-4 rounded-xl border transition-all hover:shadow-md
                      ${isLunch 
                        ? 'bg-amber-100/20 border-amber-200/50 dark:bg-amber-500/5 dark:border-amber-800/30 text-amber-600' 
                        : isLibrary
                          ? 'bg-emerald-100/20 border-emerald-200/50 dark:bg-emerald-500/5 dark:border-emerald-800/30 text-emerald-600'
                          : sub
                            ? 'bg-amber-50/50 border-amber-200/50 dark:bg-amber-500/5 dark:border-amber-800/30'
                            : 'bg-white dark:bg-surface-800 border-border-default'
                      }`}
                  >
                    <div className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center flex-shrink-0 shadow-sm
                      ${isLunch ? 'bg-amber-100 dark:bg-amber-900 text-amber-600' : 
                        isLibrary ? 'bg-emerald-100 dark:bg-emerald-900 text-emerald-600' :
                        'bg-primary-50 dark:bg-primary-900 text-primary-600'}`}
                    >
                      <span className="text-[10px] font-bold opacity-70">P{slot?.period}</span>
                      {isLunch ? <Coffee className="w-5 h-5" /> : isLibrary ? <Book className="w-5 h-5" /> : <span className="text-lg font-bold">{slot?.period}</span>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-base font-bold truncate" style={{ color: 'var(--text-primary)' }}>{subject?.name}</p>
                        {isLunch && <span className="badge badge-warning text-[9px]">BREAK</span>}
                        {isLibrary && <span className="badge badge-success text-[9px]">SELF STUDY</span>}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                          <Clock className="w-3.5 h-3.5" />
                          {slot?.label}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                           <span className="w-1.5 h-1.5 rounded-full bg-surface-300"></span>
                           {entry.room}
                        </div>
                        {teacher && !isLunch && !isLibrary && (
                          <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: sub ? 'var(--color-warning-600)' : 'var(--text-secondary)' }}>
                            <UserCheck className="w-3.5 h-3.5" />
                            {sub ? sub.substitute.name : teacher.name}
                            {sub && <span className="font-normal text-[10px] opacity-70">(Substitute)</span>}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })
          ) : (
            <div className="text-center py-12">
               <Calendar className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--text-faint)' }} />
               <p className="text-lg font-bold" style={{ color: 'var(--text-secondary)' }}>No classes on {selectedDay}</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
