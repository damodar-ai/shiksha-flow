import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, FlaskConical, BookOpen, ChevronLeft, ChevronRight, Filter, Coffee, Book, BarChart3, RefreshCw, X } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { SkeletonTimetable } from '../components/LoadingStates';

const API_URL = '/api';

export default function TimetablePage() {
  const { user } = useAuth();
  const { showToast } = useNotifications();
  const [loading, setLoading] = useState(true);
  const [timetableEntries, setTimetableEntries] = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [summary, setSummary] = useState(null);
  const [showSummary, setShowSummary] = useState(false);

  // States for filters
  const [filterTeacher, setFilterTeacher] = useState('all');
  const [filterSemester, setFilterSemester] = useState('2');
  const [filterSection, setFilterSection] = useState('A');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [entriesRes, slotsRes, teachersRes, subjectsRes, summaryRes] = await Promise.all([
          axios.get(`${API_URL}/timetable`, { params: { semester: filterSemester, section: filterSection, teacherId: filterTeacher !== 'all' ? filterTeacher : undefined } }),
          axios.get(`${API_URL}/timetable/slots`),
          axios.get(`${API_URL}/teachers`),
          axios.get(`${API_URL}/subjects`),
          axios.get(`${API_URL}/timetable/summary`, { params: { semester: filterSemester, section: filterSection } })
        ]);

        setTimetableEntries(entriesRes.data);
        setTimeSlots(slotsRes.data);
        setTeachers(teachersRes.data);
        setSubjects(subjectsRes.data);
        setSummary(summaryRes.data);
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [filterSemester, filterSection, filterTeacher]);

  const handleGenerate = async () => {
    try {
      setLoading(true);
      await axios.post(`${API_URL}/timetable/generate`, { semester: filterSemester, section: filterSection });
      showToast('Timetable regenerated successfully!', 'success');
      // Refetch
      const [entriesRes, summaryRes] = await Promise.all([
        axios.get(`${API_URL}/timetable`, { params: { semester: filterSemester, section: filterSection } }),
        axios.get(`${API_URL}/timetable/summary`, { params: { semester: filterSemester, section: filterSection } })
      ]);
      setTimetableEntries(entriesRes.data);
      setSummary(summaryRes.data);
    } catch (err) {
      showToast('Generation failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  const getEntry = (day, periodId) => {
    return timetableEntries.filter(e => e.day === day && e.periodId === periodId);
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="skeleton h-8 w-48 mb-6" />
        <SkeletonTimetable />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-[1400px]" id="timetable-page">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            {user?.role === 'ADMIN' ? 'Master Timetable' : 'My Schedule'}
          </h1>
          <p className="mt-1" style={{ color: 'var(--text-muted)' }}>Semester {filterSemester} — Section {filterSection} — Room No. G-20</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowSummary(true)}
            className="btn-secondary flex items-center gap-2 px-4 py-2"
          >
            <BarChart3 className="w-4 h-4" /> Weekly Analysis
          </button>
          {user?.role === 'ADMIN' && (
            <button 
              onClick={handleGenerate}
              className="btn-primary flex items-center gap-2 px-4 py-2"
            >
              <RefreshCw className="w-4 h-4" /> Regenerate
            </button>
          )}
        </div>
      </motion.div>

      {/* Filters */}
      {user?.role === 'ADMIN' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-3 mb-6"
        >
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" style={{ color: 'var(--text-faint)' }} />
            <select
              value={filterTeacher}
              onChange={e => setFilterTeacher(e.target.value)}
              className="input-field w-auto py-2 text-sm"
            >
              <option value="all">All Faculty</option>
              {teachers.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>
          <select
            value={filterSemester}
            onChange={e => setFilterSemester(e.target.value)}
            className="input-field w-auto py-2 text-sm"
          >
            <option value="2">Semester 2</option>
            <option value="5">Semester 5</option>
          </select>
          <input 
            value={filterSection}
            onChange={e => setFilterSection(e.target.value)}
            className="input-field w-20 py-2 text-sm"
            placeholder="Sec"
          />
        </motion.div>
      )}

      {/* Timetable Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card overflow-x-auto"
      >
        <table className="w-full min-w-[1000px]">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-muted)' }}>
              <th className="p-4 text-left text-xs font-bold uppercase tracking-wider w-28" style={{ color: 'var(--text-muted)' }}>
                Day / Time
              </th>
              {timeSlots.map(slot => (
                <th key={slot.id} className="p-4 text-center text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  <div className="mb-1">P{slot.period}</div>
                  <div className="text-[10px] font-medium" style={{ color: 'var(--text-faint)' }}>{slot.label}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DAYS.map((day, di) => (
              <motion.tr
                key={day}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + di * 0.05 }}
                style={{ borderBottom: '1px solid var(--border-subtle)' }}
                className="hover:bg-surface-50/5 dark:hover:bg-white/5 transition-colors"
              >
                <td className="p-4">
                  <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{day}</span>
                </td>
                {timeSlots.map(slot => {
                  const entries = getEntry(day, slot.id);
                  return (
                    <td key={slot.id} className="p-2">
                      <AnimatePresence>
                        {entries.map(entry => {
                          const subject = entry.subject;
                          const teacher = entry.teacher;
                          const isSpecial = subject?.type === 'Break' || subject?.type === 'Other';
                          const isLunch = subject?.name === 'Lunch';
                          const isLibrary = subject?.name === 'Library';

                          return (
                            <motion.div
                              key={entry.id}
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              className={`p-3 rounded-xl border transition-all duration-300 relative group
                                ${isLunch 
                                  ? 'bg-amber-100/30 border-amber-200 dark:bg-amber-500/10 dark:border-amber-800' 
                                  : isLibrary
                                    ? 'bg-emerald-100/30 border-emerald-200 dark:bg-emerald-500/10 dark:border-emerald-800'
                                    : 'bg-white dark:bg-surface-800 border-border-default shadow-sm hover:shadow-md'
                                }`}
                            >
                              <div className="flex items-center gap-2 mb-1.5">
                                {isLunch ? (
                                  <Coffee className="w-3.5 h-3.5 text-amber-500" />
                                ) : isLibrary ? (
                                  <Book className="w-3.5 h-3.5 text-emerald-500" />
                                ) : (
                                  <BookOpen className="w-3.5 h-3.5 text-primary-500" />
                                )}
                                <span className="text-[10px] font-bold" style={{ color: isLunch ? 'var(--color-warning-600)' : isLibrary ? 'var(--color-success-600)' : 'var(--color-primary-600)' }}>
                                  {subject?.code}
                                </span>
                              </div>
                              <p className="text-[11px] font-bold leading-tight line-clamp-2" style={{ color: 'var(--text-primary)' }}>
                                {subject?.name}
                              </p>
                              {!isSpecial && teacher && (
                                <p className="text-[10px] mt-2 font-medium" style={{ color: 'var(--text-secondary)' }}>
                                  {teacher.name.split(' ').slice(-1)}
                                </p>
                              )}
                              {!isSpecial && (
                                <div className="mt-1.5 flex items-center justify-between">
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-surface-100 dark:bg-surface-700" style={{ color: 'var(--text-muted)' }}>
                                    {entry.room}
                                  </span>
                                </div>
                              )}
                            </motion.div>
                          );
                        })}
                        {entries.length === 0 && (
                          <div className="h-20 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-1 opacity-40" style={{ borderColor: 'var(--border-default)' }}>
                            <div className="w-1.5 h-1.5 rounded-full bg-surface-300"></div>
                            <span className="text-[9px] font-bold uppercase tracking-tighter" style={{ color: 'var(--text-muted)' }}>Free</span>
                          </div>
                        )}
                      </AnimatePresence>
                    </td>
                  );
                })}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
      {/* Summary Modal */}
      <AnimatePresence>
        {showSummary && summary && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setShowSummary(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="card w-full max-w-2xl relative z-10 overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-border-subtle flex justify-between items-center bg-surface-50 dark:bg-surface-800">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-primary-500" />
                    Weekly Schedule Analysis
                  </h2>
                  <p className="text-sm text-surface-500 font-medium">Semester {filterSemester} - Section {filterSection}</p>
                </div>
                <button 
                  onClick={() => setShowSummary(false)}
                  className="p-2 hover:bg-surface-200 dark:hover:bg-surface-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto max-h-[70vh]">
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="p-4 rounded-2xl bg-primary-50 dark:bg-primary-900/30 border border-primary-100 dark:border-primary-800">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-1">Total Classes</p>
                    <p className="text-3xl font-black text-primary-700 dark:text-primary-300">{summary.totalClasses}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">Theory</p>
                    <p className="text-3xl font-black text-blue-700 dark:text-blue-300">{summary.theoryClasses}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-100 dark:border-emerald-800">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">Practical</p>
                    <p className="text-3xl font-black text-emerald-700 dark:text-emerald-300">{summary.practicalClasses}</p>
                  </div>
                </div>

                <h3 className="text-sm font-bold uppercase tracking-widest text-surface-400 mb-4 px-1">Subject Breakdown</h3>
                <div className="space-y-3">
                  {Object.entries(summary.bySubject).map(([name, data]) => (
                    <div key={name} className="p-4 rounded-xl border border-border-default hover:border-primary-200 transition-all flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-surface-100 dark:bg-surface-700 flex items-center justify-center">
                          <BookOpen className="w-4 h-4 text-surface-500" />
                        </div>
                        <span className="font-bold text-sm">{name}</span>
                      </div>
                      <div className="flex gap-4">
                        <div className="text-right">
                          <p className="text-[10px] font-bold text-surface-400 uppercase">Theory</p>
                          <p className="text-sm font-bold">{data.theory}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-bold text-surface-400 uppercase">Practical</p>
                          <p className="text-sm font-bold">{data.practical}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="p-6 bg-surface-50 dark:bg-surface-800 border-t border-border-subtle">
                <button 
                  onClick={() => setShowSummary(false)}
                  className="w-full btn-primary py-3"
                >
                  Got it, thanks!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
