import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, CheckCheck, Clock, UserCheck, Calendar, ClipboardList } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } };

const typeIcons = {
  leave_request: ClipboardList,
  substitution: UserCheck,
  schedule_change: Calendar,
};

const typeColors = {
  leave_request: 'bg-amber-100 text-amber-600',
  substitution: 'bg-primary-100 text-primary-600',
  schedule_change: 'bg-rose-100 text-rose-600',
};

export default function NotificationsPage() {
  const { user } = useAuth();
  const { notifications, markAsRead, markAllAsRead } = useNotifications();

  const myNotifs = notifications
    .filter(n => n.userId === user?.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const unreadCount = myNotifs.filter(n => !n.read).length;

  const formatTime = (date) => {
    const d = new Date(date);
    const now = new Date();
    const diff = now - d;
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return d.toLocaleDateString();
  };

  return (
    <div className="p-6 max-w-2xl mx-auto" id="notifications-page">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Notifications</h1>
          <p className="text-surface-500 mt-1">{unreadCount} unread notifications</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={() => markAllAsRead(user?.id)}
            className="btn-secondary text-sm"
          >
            <CheckCheck className="w-4 h-4" /> Mark all read
          </button>
        )}
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="space-y-2">
        {myNotifs.length > 0 ? myNotifs.map(notif => {
          const Icon = typeIcons[notif.type] || Bell;
          const colorClass = typeColors[notif.type] || 'bg-surface-100 text-surface-600';

          return (
            <motion.div
              key={notif.id}
              variants={item}
              onClick={() => !notif.read && markAsRead(notif.id)}
              className={`flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer
                ${notif.read
                  ? 'bg-white border-surface-100 opacity-70'
                  : 'bg-primary-50/30 border-primary-100 hover:bg-primary-50/50'
                }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${notif.read ? 'text-surface-600' : 'text-surface-900 font-medium'}`}>
                  {notif.message}
                </p>
                <p className="text-xs text-surface-400 mt-1 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatTime(notif.createdAt)}
                </p>
              </div>
              {!notif.read && (
                <div className="w-2.5 h-2.5 rounded-full bg-primary-500 flex-shrink-0 mt-1.5" />
              )}
            </motion.div>
          );
        }) : (
          <div className="card p-12 text-center">
            <Bell className="w-16 h-16 text-surface-200 mx-auto mb-4" />
            <p className="text-lg font-semibold text-surface-700">No notifications</p>
            <p className="text-sm text-surface-500 mt-1">You're all caught up!</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
