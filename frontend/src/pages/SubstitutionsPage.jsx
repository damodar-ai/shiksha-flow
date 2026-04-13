import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { UserCheck, AlertTriangle, CheckCircle, Shield, FlaskConical, Clock } from 'lucide-react';
import axios from 'axios';
import { useNotifications } from '../context/NotificationContext';
import { SkeletonTable } from '../components/LoadingStates';

const API_URL = '/api';

export default function SubstitutionsPage() {
  const { showToast } = useNotifications();
  const [loading, setLoading] = useState(true);
  const [leaves, setLeaves] = useState([]);
  const [suggestionsMap, setSuggestionsMap] = useState({});

  const fetchData = async () => {
    try {
      const res = await axios.get(`${API_URL}/leaves`);
      setLeaves(res.data);
      
      // Fetch suggestions for pending leaves
      const pending = res.data.filter(l => l.status === 'PENDING');
      for (const leave of pending) {
        const suggRes = await axios.get(`${API_URL}/leaves/suggestions`, {
          params: { teacherId: leave.teacherId, day: 'Monday', periods: '1,2,3' } // Simplified for demo
        });
        setSuggestionsMap(prev => ({ ...prev, [leave.id]: suggRes.data }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAssign = async (leaveId, substituteId) => {
    try {
      await axios.patch(`${API_URL}/leaves/${leaveId}/approve`, { substituteId });
      showToast('✓ Substitution assigned successfully!', 'success');
      fetchData(); // Refresh
    } catch (err) {
      showToast('Failed to assign substitute.', 'error');
    }
  };

  const approvedLeaves = leaves.filter(l => l.status === 'APPROVED');
  const pendingLeaves = leaves.filter(l => l.status === 'PENDING');

  if (loading) return <div className="p-6"><SkeletonTable /></div>;

  return (
    <div className="p-6 max-w-[1400px]" id="substitutions-page">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Substitution Management</h1>
        <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>Intelligent faculty assignment based on real-time availability.</p>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Active Substitutions */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card">
          <div className="p-5 border-b border-surface-100 dark:border-surface-800 bg-surface-50/50 dark:bg-surface-900/50">
            <h2 className="text-base font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <CheckCircle className="w-5 h-5 text-emerald-500" /> Active Substitutions
            </h2>
          </div>
          <div className="p-5 space-y-4">
            {approvedLeaves.map(leave => (
              <div key={leave.id} className="p-4 rounded-xl border border-emerald-200/50 dark:bg-emerald-500/5 dark:border-emerald-800/30">
                <div className="flex items-center gap-3 mb-3">
                   <div className="w-8 h-8 rounded-full bg-primary-100 text-[10px] font-bold flex items-center justify-center">{leave.teacher.avatar}</div>
                   <span className="text-sm font-bold">{leave.teacher.name}</span>
                   <ArrowRight className="w-4 h-4 opacity-30" />
                   <div className="w-8 h-8 rounded-full bg-emerald-100 text-[10px] font-bold flex items-center justify-center">{leave.substitute.avatar}</div>
                   <span className="text-sm font-bold text-emerald-600">{leave.substitute.name}</span>
                </div>
                <div className="flex gap-2">
                   <span className="badge badge-success text-[9px]">SECURE</span>
                   <span className="badge badge-info text-[9px]">NOTIFIED</span>
                </div>
              </div>
            ))}
            {approvedLeaves.length === 0 && <p className="text-sm text-center py-8" style={{ color: 'var(--text-muted)' }}>No active substitutions.</p>}
          </div>
        </motion.div>

        {/* Assign Substitutes */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card">
          <div className="p-5 border-b border-surface-100 dark:border-surface-800 bg-surface-50/50 dark:bg-surface-900/50">
            <h2 className="text-base font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Clock className="w-5 h-5 text-amber-500" /> Pending Requests
            </h2>
          </div>
          <div className="p-5 space-y-5">
            {pendingLeaves.map(leave => (
              <div key={leave.id} className="p-5 rounded-xl border border-border-default bg-surface-50/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-primary-500 text-white text-xs font-bold flex items-center justify-center">{leave.teacher.avatar}</div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{leave.teacher.name}</p>
                    <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{leave.reason}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider mb-2 opacity-50">Best AI Matches:</p>
                  {(suggestionsMap[leave.id] || []).slice(0, 3).map(s => (
                    <div key={s.teacher.id} className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-surface-800 border border-border-default shadow-sm">
                       <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-full bg-surface-100 text-[10px] font-bold flex items-center justify-center">{s.teacher.avatar}</div>
                          <p className="text-xs font-bold">{s.teacher.name}</p>
                       </div>
                       <div className="flex items-center gap-3">
                         <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400">{s.score}% Match</span>
                         <button onClick={() => handleAssign(leave.id, s.teacher.id)} className="btn-primary py-1 px-3 text-[10px]">Assign</button>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {pendingLeaves.length === 0 && <p className="text-sm text-center py-8" style={{ color: 'var(--text-muted)' }}>All requests processed.</p>}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
