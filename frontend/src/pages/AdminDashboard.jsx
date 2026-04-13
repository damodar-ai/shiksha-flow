import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Users, ClipboardList, UserCheck, Calendar, TrendingUp, AlertTriangle,
  Clock, CheckCircle, XCircle, ArrowUpRight, FlaskConical, BookOpen
} from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { SkeletonCard } from '../components/LoadingStates';

const API_URL = '/api';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

function StatCard({ icon: Icon, label, value, change, color }) {
  const colorMap = {
    indigo: 'from-primary-500 to-primary-700',
    emerald: 'from-emerald-500 to-emerald-700',
    amber: 'from-amber-500 to-amber-700',
    rose: 'from-rose-500 to-rose-700',
    cyan: 'from-cyan-500 to-cyan-700',
    violet: 'from-violet-500 to-violet-700',
  };

  return (
    <motion.div variants={item} className="card p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${colorMap[color]} flex items-center justify-center shadow-lg`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{value}</p>
      <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>{label}</p>
    </motion.div>
  );
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [teachers, setTeachers] = useState([]);
  const [pendingLeaves, setPendingLeaves] = useState([]);
  const [timetableCount, setTimetableCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [teachersRes, leavesRes, timetableRes] = await Promise.all([
          axios.get(`${API_URL}/teachers`),
          axios.get(`${API_URL}/leaves`),
          axios.get(`${API_URL}/timetable`)
        ]);
        setTeachers(teachersRes.data);
        setPendingLeaves(leavesRes.data.filter(l => l.status === 'PENDING'));
        setTimetableCount(timetableRes.data.length);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-6"><SkeletonCard /></div>;

  return (
    <div className="p-6 max-w-[1400px]" id="admin-dashboard">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Intelligence Hub</h1>
        <p className="mt-1" style={{ color: 'var(--text-muted)' }}>Real-time coordination center for {user?.department}.</p>
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        <StatCard icon={Users} label="Total Faculty" value={teachers.length} color="indigo" />
        <StatCard icon={ClipboardList} label="Pending Leaves" value={pendingLeaves.length} color="amber" />
        <StatCard icon={UserCheck} label="Substitution Engine" value="Active" color="emerald" />
        <StatCard icon={Calendar} label="Active Classes" value={timetableCount} color="cyan" />
        <StatCard icon={FlaskConical} label="Labs In Use" value="3" color="violet" />
        <StatCard icon={BookOpen} label="Subjects" value="8" color="rose" />
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="card p-5">
           <h3 className="text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Faculty Workload</h3>
           <div className="space-y-4">
              {teachers.map(t => (
                <div key={t.id} className="flex gap-4 items-center">
                  <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-[10px] font-bold">{t.avatar}</div>
                  <div className="flex-1">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium">{t.name}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{t.currentLoad} classes</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-surface-100 overflow-hidden">
                       <div className="h-full bg-primary-500" style={{ width: `${(t.currentLoad / 12) * 100}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
