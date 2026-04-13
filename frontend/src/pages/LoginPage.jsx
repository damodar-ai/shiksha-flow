import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError('');
    const result = await login(email, password);
    if (result.success) {
      if (result.user.role === 'ADMIN') navigate('/dashboard');
      else if (result.user.role === 'TEACHER') navigate('/dashboard');
      else navigate('/dashboard');
    } else {
      setError(result.error);
    }
  };

  const demoAccounts = [
    { label: 'Admin / HOD', email: 'admin@shikshaflow.edu', password: 'password123', color: 'from-indigo-500 to-purple-600' },
    { label: 'Teacher', email: 'anita@shikshaflow.edu', password: 'password123', color: 'from-emerald-500 to-teal-600' },
    { label: 'Student', email: 'amit@shikshaflow.edu', password: 'password123', color: 'from-amber-500 to-orange-600' },
  ];

  return (
    <div className="min-h-screen flex" id="login-page" style={{ background: 'var(--bg-body)' }}>
      <div className="absolute top-5 right-5 z-20">
        <ThemeToggle />
      </div>

      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 dark:from-primary-900 dark:via-slate-900 dark:to-slate-950 relative overflow-hidden items-center justify-center p-12">
        <div className="relative z-10 max-w-lg">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-2xl">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white font-display">ShikshaFlow</h1>
            </div>
            <h2 className="text-4xl font-bold text-white leading-tight mb-6 font-display">
              Smart Substitution.<br />
              <span className="text-primary-200 dark:text-primary-300 font-bold">Zero Disruptions.</span>
            </h2>
            <p className="text-primary-100 dark:text-primary-200/80 text-lg leading-relaxed mb-8">
              Intelligent leave management and automatic teacher substitution for modern educational institutions.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6" style={{ background: 'var(--bg-body)' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="card p-8 shadow-2xl border-border-default">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>Welcome back</h2>
              <p className="mt-1" style={{ color: 'var(--text-muted)' }}>Sign in to your dynamic dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-3 bg-danger-50 dark:bg-danger-500/10 border border-danger-200 dark:border-danger-800 rounded-xl text-danger-700 dark:text-danger-400 text-sm font-bold">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-bold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Email address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5" style={{ color: 'var(--text-faint)' }} />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field pl-10" placeholder="you@shikshaflow.edu" required />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5" style={{ color: 'var(--text-faint)' }} />
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className="input-field pl-10 pr-10" placeholder="••••••••" required />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-faint)' }}>
                    {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-base font-bold shadow-lg">
                {loading ? <motion.div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full mx-auto" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} /> : 'Sign In'}
              </button>
            </form>
          </div>

          <div className="mt-8">
            <p className="text-center text-xs uppercase tracking-widest font-bold mb-4" style={{ color: 'var(--text-faint)' }}>⚡ Quick Demo Access</p>
            <div className="grid grid-cols-3 gap-3">
              {demoAccounts.map(acc => (
                <button
                  key={acc.label}
                  onClick={() => { setEmail(acc.email); setPassword(acc.password); }}
                  className="card p-3 text-center hover:shadow-xl transition-all cursor-pointer border-border-default"
                >
                  <div className={`w-10 h-10 mx-auto mb-2 rounded-xl bg-gradient-to-br ${acc.color} flex items-center justify-center text-white text-sm font-bold shadow-md`}>
                    {acc.label[0]}
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-tighter" style={{ color: 'var(--text-secondary)' }}>{acc.label}</p>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
