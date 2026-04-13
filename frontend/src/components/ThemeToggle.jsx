import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className={`relative w-14 h-7 rounded-full p-0.5 transition-colors duration-500 focus:outline-none
        ${isDark
          ? 'bg-gradient-to-r from-indigo-800 to-slate-900'
          : 'bg-gradient-to-r from-amber-300 to-orange-400'
        } ${className}`}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle dark mode"
      id="theme-toggle"
    >
      {/* Sliding knob */}
      <motion.div
        className={`w-6 h-6 rounded-full flex items-center justify-center shadow-lg
          ${isDark ? 'bg-slate-800' : 'bg-white'}`}
        layout
        animate={{ x: isDark ? 28 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.div
              key="moon"
              initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2 }}
            >
              <Moon className="w-3.5 h-3.5 text-indigo-300" />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2 }}
            >
              <Sun className="w-3.5 h-3.5 text-amber-500" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Background stars for dark mode */}
      <AnimatePresence>
        {isDark && (
          <>
            {[
              { left: '4px', top: '3px', delay: 0 },
              { left: '12px', top: '16px', delay: 0.1 },
              { left: '8px', top: '8px', delay: 0.2 },
            ].map((star, i) => (
              <motion.span
                key={i}
                className="absolute w-0.5 h-0.5 bg-white rounded-full"
                style={{ left: star.left, top: star.top }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0.4, 1, 0.4], scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{
                  opacity: { repeat: Infinity, duration: 2, delay: star.delay },
                  scale: { duration: 0.3, delay: star.delay },
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
