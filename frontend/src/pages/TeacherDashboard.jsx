import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar, Clock, ClipboardList, BookOpen, AlertCircle,
  ArrowRight, CheckCircle, Bell, TrendingUp, UserCheck
} from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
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

export default function TeacherDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [todayClasses, setTodayClasses] = useState([]);
  const [stats, setStats] = useState({ weekly: 0, leaves: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const today = DAYS_MAP[new Date().getDay()] || 'Monday';
        const [todayRes, allRes, leavesRes] = await Promise.all([
          axios.get(`${API_URL}/timetable`, { params: { teacherId: user?.id, day: today } }),
          axios.get(`${API_URL}/timetable`, { params: { teacherId: user?.id } }),
          axios.get(`${API_URL}/leaves`)
        ]);
        setTodayClasses(todayRes.data);
        setStats({
          weekly: allRes.data.length,
          leaves: leavesRes.data.filter(l => l.teacherId === user?.id).length
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user]);

  if (loading) return <div className="p-6"><SkeletonCard /></div>;

  return (
    <div className="p-6 max-w-[1400px]" id="teacher-dashboard">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Faculty Dashboard</h1>
        <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>Welcome back, {user?.name}. Here's your schedule for today.</p>
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <motion.div variants={item} className="card p-5">
           <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mb-3 shadow-md">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{todayClasses.length}</p>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Classes Today</p>
        </motion.div>

        <motion.div variants={item} className="card p-5">
           <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center mb-3 shadow-md">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{stats.weekly}</p>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Weekly Load</p>
        </motion.div>

        <motion.div variants={item} className="card p-5">
           <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center mb-3 shadow-md">
            <ClipboardList className="w-5 h-5 text-white" />
          </div>
          <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{stats.leaves}</p>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>My Leaves</p>
        </motion.div>

        <motion.div variants={item} className="card p-5">
           <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-rose-700 flex items-center justify-center mb-3 shadow-md">
            <Bell className="w-5 h-5 text-white" />
          </div>
          <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>3</p>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>New Alerts</p>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <motion.div variants={item} className="card p-5">
          <h3 className="text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Quick Leave</h3>
           <button onClick={() => navigate('/apply-leave')} className="w-full btn-primary py-3 rounded-xl flex items-center justify-center gap-2">
             <Calendar className="w-4 h-4" /> Apply for Leave
           </button>
        </motion.div>

        <div className="xl:col-span-2 card p-5 overflow-hidden">
           <h3 className="text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Today's Schedule</h3>
           <div className="space-y-3">
              {todayClasses.map(entry => (
                <div key={entry.id} className="flex items-center gap-4 p-4 rounded-xl border border-border-default hover:bg-surface-50 dark:hover:bg-white/5 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/50 flex flex-col items-center justify-center text-primary-600 dark:text-primary-400">
                    <span className="text-[10px] font-bold">P{entry.timeSlot.period}</span>
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{entry.subject.name}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{entry.timeSlot.label} · Room {entry.room}</p>
                  </div>
                  <span className="text-[10px] font-bold uppercase py-1 px-2 rounded bg-surface-100 dark:bg-surface-700" style={{ color: 'var(--text-faint)' }}>{entry.subject.code}</span>
                </div>
              ))}
              {todayClasses.length === 0 && <p className="text-sm text-center py-8" style={{ color: 'var(--text-muted)' }}>No classes scheduled for today.</p>}
           </div>
        </div>
      </div>
    </div>
  );
}
