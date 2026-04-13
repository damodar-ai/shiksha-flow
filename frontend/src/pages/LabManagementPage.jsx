import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Users, Clock, AlertTriangle, CheckCircle, Monitor } from 'lucide-react';
import { SkeletonCard } from '../components/LoadingStates';

const LABS = [
  { id: 1, name: 'Lab 1 — Programming Lab', capacity: 40, systems: 40, department: 'Computer Science', status: 'occupied', currentClass: 'DS Lab', teacher: 'Prof. Anita Sharma', time: '2:00 - 3:55 PM' },
  { id: 2, name: 'Lab 2 — Database Lab', capacity: 35, systems: 35, department: 'Computer Science', status: 'available', currentClass: null, teacher: null, time: null },
  { id: 3, name: 'Lab 3 — Network Lab', capacity: 30, systems: 30, department: 'Computer Science', status: 'available', currentClass: null, teacher: null, time: null },
  { id: 4, name: 'Lab 4 — Multimedia Lab', capacity: 25, systems: 25, department: 'Computer Science', status: 'maintenance', currentClass: null, teacher: null, time: null },
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const statusConfig = {
  occupied: {
    color: 'from-red-500 to-rose-600',
    badge: 'badge-danger',
    label: 'Occupied',
    icon: AlertTriangle,
    sessionBg: 'bg-red-50 dark:bg-red-500/10',
  },
  available: {
    color: 'from-emerald-500 to-green-600',
    badge: 'badge-success',
    label: 'Available',
    icon: CheckCircle,
    sessionBg: '',
  },
  maintenance: {
    color: 'from-amber-500 to-orange-600',
    badge: 'badge-warning',
    label: 'Maintenance',
    icon: Clock,
    sessionBg: '',
  },
};

export default function LabManagementPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  return (
    <div className="p-6 max-w-[1200px]" id="lab-management-page">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Lab Management</h1>
        <p className="mt-1" style={{ color: 'var(--text-muted)' }}>Monitor lab occupancy and prevent department booking conflicts</p>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{LABS.filter(l => l.status === 'available').length}</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Available Now</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{LABS.filter(l => l.status === 'occupied').length}</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Currently Occupied</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
            <Monitor className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{LABS.reduce((acc, l) => acc + l.systems, 0)}</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Total Systems</p>
          </div>
        </div>
      </motion.div>

      {/* Lab Cards */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {LABS.map(lab => {
          const config = statusConfig[lab.status];
          const StatusIcon = config.icon;

          return (
            <motion.div
              key={lab.id}
              variants={item}
              className="card p-5 hover:shadow-lg transition-shadow"
              style={{ borderLeft: '4px solid transparent', borderImage: `linear-gradient(to bottom, var(--color-${lab.status === 'occupied' ? 'danger' : lab.status === 'available' ? 'success' : 'warning'}-500), var(--color-${lab.status === 'occupied' ? 'danger' : lab.status === 'available' ? 'success' : 'warning'}-600)) 1` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center shadow-md`}>
                    <FlaskConical className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>{lab.name}</h3>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{lab.department}</p>
                  </div>
                </div>
                <span className={`badge ${config.badge}`}>
                  <StatusIcon className="w-3 h-3" /> {config.label}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-lg" style={{ background: 'var(--bg-muted)' }}>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Capacity</p>
                  <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{lab.capacity} students</p>
                </div>
                <div className="p-3 rounded-lg" style={{ background: 'var(--bg-muted)' }}>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Systems</p>
                  <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{lab.systems} PCs</p>
                </div>
              </div>

              {lab.status === 'occupied' && (
                <div className={`p-3 rounded-lg ${config.sessionBg}`}>
                  <p className="text-xs font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>Current Session</p>
                  <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{lab.currentClass}</p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{lab.teacher} · {lab.time}</p>
                  <div className="mt-2 flex gap-1 items-center">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    <span className="text-[10px] text-red-600 dark:text-red-400 font-semibold">LIVE — Department Exclusive</span>
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
