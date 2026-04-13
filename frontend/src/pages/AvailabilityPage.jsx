import { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Sun, Moon, Clock, Check, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { DAYS } from '../data/mockData';
import { SuccessAnimation } from '../components/LoadingStates';

const SLOTS = [
  { id: 'morning', label: 'Morning', desc: '9:00 AM – 1:00 PM', icon: Sun, color: 'from-amber-400 to-orange-500' },
  { id: 'afternoon', label: 'Afternoon', desc: '2:00 PM – 5:00 PM', icon: Moon, color: 'from-blue-400 to-indigo-500' },
  { id: 'full', label: 'Full Day', desc: '9:00 AM – 5:00 PM', icon: Clock, color: 'from-emerald-400 to-teal-500' },
];

const WORK_DAYS = DAYS.filter(d => d !== 'Saturday');

export default function AvailabilityPage() {
  const { user } = useAuth();
  const { showToast } = useNotifications();
  const [saved, setSaved] = useState(false);

  // Initialize matrix: { Monday: 'morning' | 'afternoon' | 'full' | null, ... }
  const [matrix, setMatrix] = useState(() => {
    const initial = {};
    WORK_DAYS.forEach(day => { initial[day] = 'full'; });
    return initial;
  });

  const toggleSlot = (day, slotId) => {
    setMatrix(prev => ({
      ...prev,
      [day]: prev[day] === slotId ? null : slotId,
    }));
  };

  const handleSave = () => {
    setSaved(true);
    showToast('Availability updated successfully!', 'success');
    setTimeout(() => setSaved(false), 3000);
  };

  const setAllDays = (slotId) => {
    const newMatrix = {};
    WORK_DAYS.forEach(day => { newMatrix[day] = slotId; });
    setMatrix(newMatrix);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto" id="availability-page">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-surface-900">Set Availability</h1>
        <p className="text-surface-500 mt-1">
          Register your slot-wise availability for substitution assignments.
          Simply click to toggle each day's status.
        </p>
      </motion.div>

      {/* Quick presets */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex flex-wrap gap-2"
      >
        <span className="text-sm font-medium text-surface-600 mr-2 self-center">Quick Set:</span>
        {SLOTS.map(slot => (
          <button
            key={slot.id}
            onClick={() => setAllDays(slot.id)}
            className="btn-secondary text-xs py-1.5"
          >
            All {slot.label}
          </button>
        ))}
        <button
          onClick={() => setAllDays(null)}
          className="btn-secondary text-xs py-1.5 text-danger-600 border-danger-200 hover:bg-danger-50"
        >
          Clear All
        </button>
      </motion.div>

      {/* Weekly Matrix Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card overflow-hidden"
      >
        {/* Header Row */}
        <div className="grid grid-cols-4 gap-px bg-surface-100">
          <div className="bg-white p-4">
            <span className="text-xs font-semibold text-surface-500 uppercase tracking-wider">Day</span>
          </div>
          {SLOTS.map(slot => (
            <div key={slot.id} className="bg-white p-4 text-center">
              <div className={`w-8 h-8 mx-auto rounded-lg bg-gradient-to-br ${slot.color} flex items-center justify-center mb-2`}>
                <slot.icon className="w-4 h-4 text-white" />
              </div>
              <p className="text-xs font-semibold text-surface-800">{slot.label}</p>
              <p className="text-[10px] text-surface-400 mt-0.5">{slot.desc}</p>
            </div>
          ))}
        </div>

        {/* Day Rows */}
        {WORK_DAYS.map((day, di) => (
          <motion.div
            key={day}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + di * 0.05 }}
            className="grid grid-cols-4 gap-px bg-surface-100"
          >
            <div className="bg-white p-4 flex items-center">
              <span className="text-sm font-semibold text-surface-800">{day}</span>
            </div>
            {SLOTS.map(slot => {
              const isActive = matrix[day] === slot.id;
              return (
                <div key={slot.id} className="bg-white p-3 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleSlot(day, slot.id)}
                    className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all cursor-pointer
                      ${isActive
                        ? `bg-gradient-to-br ${slot.color} border-transparent shadow-lg text-white`
                        : 'bg-surface-50 border-surface-200 text-surface-300 hover:border-surface-300'
                      }`}
                  >
                    {isActive ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        <Check className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <span className="text-xs">—</span>
                    )}
                  </motion.button>
                </div>
              );
            })}
          </motion.div>
        ))}
      </motion.div>

      {/* Summary + Save */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 flex items-center justify-between"
      >
        <div className="text-sm text-surface-500">
          <span className="font-medium text-surface-700">
            {Object.values(matrix).filter(v => v !== null).length}
          </span> of {WORK_DAYS.length} days available
        </div>
        <button onClick={handleSave} className="btn-primary">
          <Save className="w-4 h-4" /> Save Availability
        </button>
      </motion.div>

      {saved && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4"
        >
          <SuccessAnimation message="Availability Saved!" />
        </motion.div>
      )}
    </div>
  );
}
