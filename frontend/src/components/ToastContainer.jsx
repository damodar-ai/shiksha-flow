import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertTriangle, Info, X, AlertCircle } from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';

const iconMap = {
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertCircle,
  info: Info,
};

const colorMap = {
  success: { bg: 'bg-emerald-50 dark:bg-emerald-500/15', border: 'border-emerald-200 dark:border-emerald-800', text: 'text-emerald-800 dark:text-emerald-300', icon: 'text-emerald-500 dark:text-emerald-400' },
  warning: { bg: 'bg-amber-50 dark:bg-amber-500/15', border: 'border-amber-200 dark:border-amber-800', text: 'text-amber-800 dark:text-amber-300', icon: 'text-amber-500 dark:text-amber-400' },
  error: { bg: 'bg-red-50 dark:bg-red-500/15', border: 'border-red-200 dark:border-red-800', text: 'text-red-800 dark:text-red-300', icon: 'text-red-500 dark:text-red-400' },
  info: { bg: 'bg-blue-50 dark:bg-blue-500/15', border: 'border-blue-200 dark:border-blue-800', text: 'text-blue-800 dark:text-blue-300', icon: 'text-blue-500 dark:text-blue-400' },
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useNotifications();

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3" id="toast-container">
      <AnimatePresence>
        {toasts.map(toast => {
          const Icon = iconMap[toast.type] || Info;
          const colors = colorMap[toast.type] || colorMap.info;

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 100, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className={`min-w-[340px] max-w-[420px] p-4 rounded-xl border shadow-lg ${colors.bg} ${colors.border}`}
            >
              <div className="flex items-start gap-3">
                <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${colors.icon}`} />
                <p className={`text-sm font-medium flex-1 ${colors.text}`}>{toast.message}</p>
                <button
                  onClick={() => dismissToast(toast.id)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
