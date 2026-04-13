import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Calendar, CalendarRange, ArrowRight, ArrowLeft, Upload, CheckCircle } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { SuccessAnimation } from '../components/LoadingStates';

const API_URL = '/api';

const LEAVE_TYPES = [
  { id: 'SPECIFIC_SLOT', label: 'Specific Time Slot', desc: 'Leave for a particular period on a day', icon: Clock, color: 'from-blue-500 to-blue-600' },
  { id: 'FULL_DAY', label: 'Full Day', desc: 'Take the entire day off', icon: Calendar, color: 'from-amber-500 to-amber-600' },
  { id: 'MULTIPLE_DAYS', label: 'Multiple Days', desc: 'Extended leave with date range', icon: CalendarRange, color: 'from-purple-500 to-purple-600' },
];

export default function ApplyLeavePage() {
  const { user } = useAuth();
  const { showToast } = useNotifications();
  const [step, setStep] = useState(1);
  const [leaveType, setLeaveType] = useState(null);
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    reason: '',
    periods: [],
  });
  const [submitted, setSubmitted] = useState(false);

  const handleTypeSelect = (type) => {
    setLeaveType(type);
    setStep(2);
  };

  const togglePeriod = (pid) => {
    setFormData(prev => ({
      ...prev,
      periods: prev.periods.includes(pid) ? prev.periods.filter(p => p !== pid) : [...prev.periods, pid],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.startDate) return showToast('Please select a date', 'warning');
    if (!formData.reason.trim()) return showToast('Please provide a reason', 'warning');

    try {
      await axios.post(`${API_URL}/leaves`, {
        teacherId: user.id,
        type: leaveType,
        startDate: formData.startDate,
        endDate: leaveType === 'MULTIPLE_DAYS' ? formData.endDate : formData.startDate,
        reason: formData.reason,
        periods: formData.periods
      });

      setSubmitted(true);
      showToast('Leave application submitted successfully!', 'success');
    } catch (err) {
      showToast('Failed to submit leave. Please try again.', 'error');
    }
  };

  if (submitted) {
    return (
      <div className="p-6 max-w-lg mx-auto">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="card p-8 text-center">
          <SuccessAnimation message="Leave Application Submitted!" />
          <p className="text-sm text-surface-500 mt-4 mb-6">
            Your {LEAVE_TYPES.find(t => t.id === leaveType)?.label} request has been sent to the Admin/HOD for approval.
          </p>
          <button
            onClick={() => { setSubmitted(false); setStep(1); setLeaveType(null); setFormData({ startDate: '', endDate: '', reason: '', periods: [] }); }}
            className="btn-primary"
          >
            Apply Another Leave
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto" id="apply-leave-page">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Apply for Leave</h1>
        <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>Quick and easy — just 3 steps</p>
      </motion.div>

      {/* Progress Steps */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map(s => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all
              ${step >= s ? 'bg-primary-600 text-white' : 'bg-surface-100 dark:bg-surface-800 text-surface-400'}`}>
              {step > s ? <CheckCircle className="w-4 h-4" /> : s}
            </div>
            {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? 'bg-primary-600' : 'bg-surface-200 dark:bg-surface-700'}`} />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-3">
            {LEAVE_TYPES.map(type => (
              <motion.button
                key={type.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => handleTypeSelect(type.id)}
                className="w-full card p-5 flex items-center gap-4 text-left hover:shadow-lg transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                  <type.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>{type.label}</p>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{type.desc}</p>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="card p-6">
            <h2 className="text-lg font-bold mb-5" style={{ color: 'var(--text-primary)' }}>Fill Details</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2" style={{ color: 'var(--text-secondary)' }}>
                  {leaveType === 'MULTIPLE_DAYS' ? 'Start Date' : 'Date'}
                </label>
                <input type="date" value={formData.startDate} onChange={e => setFormData(prev => ({ ...prev, startDate: e.target.value }))} className="input-field" />
              </div>

              {leaveType === 'MULTIPLE_DAYS' && (
                <div>
                  <label className="block text-sm font-bold mb-2" style={{ color: 'var(--text-secondary)' }}>End Date</label>
                  <input type="date" value={formData.endDate} onChange={e => setFormData(prev => ({ ...prev, endDate: e.target.value }))} className="input-field" min={formData.startDate} />
                </div>
              )}

              <div>
                <label className="block text-sm font-bold mb-2" style={{ color: 'var(--text-secondary)' }}>Reason</label>
                <textarea value={formData.reason} onChange={e => setFormData(prev => ({ ...prev, reason: e.target.value }))} className="input-field min-h-[100px]" placeholder="Brief reason..." />
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep(1)} className="btn-secondary"><ArrowLeft className="w-4 h-4" /> Back</button>
                <button onClick={() => setStep(3)} className="btn-primary flex-1">Next Step <ArrowRight className="w-4 h-4" /></button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="step3" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="card p-6 text-center">
             <h2 className="text-lg font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Confirm Submission</h2>
             <p className="text-sm mb-8" style={{ color: 'var(--text-secondary)' }}>You are applying for **{LEAVE_TYPES.find(t => t.id === leaveType)?.label}** leave on **{formData.startDate}**.</p>
             <div className="flex gap-3">
               <button onClick={() => setStep(2)} className="btn-secondary">Edit</button>
               <button onClick={handleSubmit} className="btn-primary flex-1">Confirm & Apply</button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
