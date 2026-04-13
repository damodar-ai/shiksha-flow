import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, CheckCircle, XCircle, Clock, Calendar, Search, Filter } from 'lucide-react';
import { LEAVE_REQUESTS, USERS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { SkeletonTable } from '../components/LoadingStates';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function LeaveRequestsPage() {
  const { user } = useAuth();
  const { showToast } = useNotifications();
  const [loading, setLoading] = useState(true);
  const [leaves, setLeaves] = useState(LEAVE_REQUESTS);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const isAdmin = user?.role === 'admin';
  const displayLeaves = (isAdmin ? leaves : leaves.filter(l => l.teacherId === user?.id))
    .filter(l => filterStatus === 'all' || l.status === filterStatus)
    .filter(l => {
      if (!searchQuery) return true;
      const teacher = USERS.find(u => u.id === l.teacherId);
      return teacher?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.reason.toLowerCase().includes(searchQuery.toLowerCase());
    });

  const handleApprove = (leaveId) => {
    setLeaves(prev => prev.map(l => l.id === leaveId ? { ...l, status: 'approved' } : l));
    showToast('Leave request approved! Substitution engine activated.', 'success');
  };

  const handleReject = (leaveId) => {
    setLeaves(prev => prev.map(l => l.id === leaveId ? { ...l, status: 'rejected' } : l));
    showToast('Leave request rejected.', 'warning');
  };

  const typeLabels = { full_day: 'Full Day', specific_slot: 'Specific Slot', multiple_days: 'Multi-Day' };
  const typeColors = { full_day: 'badge-warning', specific_slot: 'badge-info', multiple_days: 'badge-primary' };
  const statusColors = { pending: 'badge-warning', approved: 'badge-success', rejected: 'badge-danger' };
  const statusIcons = { pending: Clock, approved: CheckCircle, rejected: XCircle };

  if (loading) return <div className="p-6"><SkeletonTable rows={5} /></div>;

  return (
    <div className="p-6 max-w-[1200px]" id="leave-requests-page">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-bold text-surface-900">
          {isAdmin ? 'Leave Requests' : 'My Leave Requests'}
        </h1>
        <p className="text-surface-500 mt-1">
          {isAdmin ? 'Review and manage faculty leave applications' : 'Track your leave history'}
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap gap-3 mb-6"
      >
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="input-field pl-9 py-2 text-sm"
            placeholder="Search by name or reason..."
          />
        </div>
        <div className="flex gap-2">
          {['all', 'pending', 'approved', 'rejected'].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                ${filterStatus === status
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-surface-100 text-surface-600 hover:bg-surface-200'
                }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Leave List */}
      <motion.div variants={container} initial="hidden" animate="show" className="space-y-3">
        {displayLeaves.length > 0 ? displayLeaves.map(leave => {
          const teacher = USERS.find(u => u.id === leave.teacherId);
          const StatusIcon = statusIcons[leave.status];
          const substitute = leave.substituteId ? USERS.find(u => u.id === leave.substituteId) : null;

          return (
            <motion.div
              key={leave.id}
              variants={item}
              className="card p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {teacher?.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-surface-900">{teacher?.name}</p>
                    <span className={`badge ${typeColors[leave.type]}`}>{typeLabels[leave.type]}</span>
                    <span className={`badge ${statusColors[leave.status]} capitalize`}>
                      <StatusIcon className="w-3 h-3" />
                      {leave.status}
                    </span>
                  </div>
                  <p className="text-sm text-surface-600 mt-1">{leave.reason}</p>
                  <div className="flex flex-wrap gap-4 mt-2 text-xs text-surface-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {leave.startDate}{leave.endDate !== leave.startDate && ` → ${leave.endDate}`}
                    </span>
                    {leave.periods?.length > 0 && (
                      <span>Periods: {leave.periods.map(p => `P${p}`).join(', ')}</span>
                    )}
                    {substitute && (
                      <span className="text-emerald-600 font-medium">
                        Substitute: {substitute.name}
                      </span>
                    )}
                  </div>
                </div>

                {/* Admin Actions */}
                {isAdmin && leave.status === 'pending' && (
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleApprove(leave.id)}
                      className="btn-success text-xs py-2 px-3"
                    >
                      <CheckCircle className="w-4 h-4" /> Approve
                    </button>
                    <button
                      onClick={() => handleReject(leave.id)}
                      className="btn-danger text-xs py-2 px-3"
                    >
                      <XCircle className="w-4 h-4" /> Reject
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          );
        }) : (
          <div className="card p-12 text-center">
            <ClipboardList className="w-16 h-16 text-surface-200 mx-auto mb-4" />
            <p className="text-lg font-semibold text-surface-700">No leave requests found</p>
            <p className="text-sm text-surface-500 mt-1">Try changing the filter or search.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
