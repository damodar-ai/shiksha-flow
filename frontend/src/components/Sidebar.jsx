import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Calendar, ClipboardList, Users, Bell,
  LogOut, ChevronLeft, ChevronRight, GraduationCap,
  BookOpen, Clock, FlaskConical, UserCheck, Menu, X, Target
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import ThemeToggle from './ThemeToggle';

const adminLinks = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Intelligence Hub' },
  { to: '/timetable', icon: Calendar, label: 'Master Timetable' },
  { to: '/leave-requests', icon: ClipboardList, label: 'Leave Requests' },
  { to: '/substitutions', icon: UserCheck, label: 'Substitutions' },
  { to: '/teachers', icon: Users, label: 'Faculty Management' },
  { to: '/students', icon: GraduationCap, label: 'Students' },
  { to: '/labs', icon: FlaskConical, label: 'Lab Management' },
  { to: '/management', icon: Target, label: 'Academic Config' },
];

const teacherLinks = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'My Dashboard' },
  { to: '/my-schedule', icon: Calendar, label: 'My Schedule' },
  { to: '/apply-leave', icon: Clock, label: 'Apply Leave' },
  { to: '/my-leaves', icon: ClipboardList, label: 'My Leaves' },
  { to: '/availability', icon: UserCheck, label: 'Set Availability' },
];

const studentLinks = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/my-schedule', icon: Calendar, label: 'My Schedule' },
  { to: '/subjects', icon: BookOpen, label: 'Subjects' },
];

function getLinks(role) {
  const r = role?.toLowerCase();
  switch (r) {
    case 'admin': return adminLinks;
    case 'teacher': return teacherLinks;
    case 'student': return studentLinks;
    default: return [];
  }
}

export default function Sidebar() {
  const { user, logout } = useAuth();
  const { notifications } = useNotifications();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = getLinks(user?.role);
  const unread = notifications.filter(n => n.userId === user?.id && !n.read).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const sidebarContent = (
    <div className="h-full flex flex-col" style={{ background: 'var(--bg-sidebar)', borderRight: '1px solid var(--border-default)' }}>
      {/* Logo area */}
      <div className={`flex items-center gap-3 px-5 py-5 ${collapsed ? 'justify-center' : ''}`} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center flex-shrink-0">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="overflow-hidden whitespace-nowrap"
            >
              <h1 className="text-lg font-bold font-display" style={{ color: 'var(--text-primary)' }}>
                Shiksha<span className="text-primary-600 dark:text-primary-400">Flow</span>
              </h1>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* User info */}
      <div className={`px-4 py-4 ${collapsed ? 'flex justify-center' : ''}`} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
            {user?.avatar}
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="overflow-hidden min-w-0"
              >
                <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{user?.name}</p>
                <p className="text-xs capitalize" style={{ color: 'var(--text-muted)' }}>{user?.role}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-3">
        <ul className="flex flex-col gap-1">
          {links.map(link => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative
                  ${isActive
                    ? 'text-primary-700 dark:text-primary-300 shadow-sm'
                    : 'hover:text-primary-600 dark:hover:text-primary-300'
                  } ${collapsed ? 'justify-center' : ''}`
                }
                style={({ isActive }) => ({
                  color: isActive ? undefined : 'var(--text-secondary)',
                })}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-active"
                        className="absolute inset-0 rounded-xl bg-primary-50 dark:bg-primary-900/30"
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                      />
                    )}
                    <link.icon className={`w-5 h-5 flex-shrink-0 relative z-10 ${isActive ? 'text-primary-600 dark:text-primary-400' : ''}`} />
                    <AnimatePresence>
                      {!collapsed && (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="relative z-10 truncate"
                        >
                          {link.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className="p-3 flex flex-col gap-1" style={{ borderTop: '1px solid var(--border-subtle)' }}>
        {/* Theme Toggle */}
        <div className={`flex items-center gap-3 px-3 py-2 ${collapsed ? 'justify-center' : ''}`}>
          <ThemeToggle />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs font-medium"
                style={{ color: 'var(--text-muted)' }}
              >
                Theme
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <button
          onClick={() => navigate('/notifications')}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative ${collapsed ? 'justify-center' : ''}`}
          style={{ color: 'var(--text-secondary)' }}
        >
          <Bell className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Notifications</span>}
          {unread > 0 && (
            <span className="absolute top-1.5 left-7 w-5 h-5 bg-danger-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unread}
            </span>
          )}
        </button>

        <button
          onClick={handleLogout}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-danger-500 hover:bg-danger-50 dark:hover:bg-danger-500/10 transition-all ${collapsed ? 'justify-center' : ''}`}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="hidden lg:flex items-center justify-center py-3 transition-colors"
        style={{ borderTop: '1px solid var(--border-subtle)', color: 'var(--text-faint)' }}
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-xl shadow-md"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}
        id="mobile-menu-toggle"
      >
        <Menu className="w-5 h-5" style={{ color: 'var(--text-secondary)' }} />
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-[260px] z-50"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 p-1 rounded-lg z-10"
                style={{ color: 'var(--text-muted)' }}
              >
                <X className="w-5 h-5" />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="hidden lg:block h-screen sticky top-0 flex-shrink-0 z-30"
      >
        {sidebarContent}
      </motion.aside>
    </>
  );
}
