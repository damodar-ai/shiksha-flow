import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Search } from 'lucide-react';
import { USERS } from '../data/mockData';
import { SkeletonTable } from '../components/LoadingStates';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } };

export default function StudentsPage() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  const students = USERS.filter(u => u.role === 'student')
    .filter(s => !search || s.name.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <div className="p-6"><SkeletonTable rows={3} /></div>;

  return (
    <div className="p-6 max-w-[1000px]" id="students-page">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Students</h1>
          <p className="mt-1" style={{ color: 'var(--text-muted)' }}>{students.length} enrolled students</p>
        </div>
        <button className="btn-primary">
          <GraduationCap className="w-4 h-4" /> Add Student
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--text-faint)' }} />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field pl-9 py-2 text-sm"
            placeholder="Search students..."
          />
        </div>
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-muted)' }}>
                <th className="p-4 text-left text-xs font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>Student</th>
                <th className="p-4 text-left text-xs font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>Department</th>
                <th className="p-4 text-center text-xs font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>Semester</th>
                <th className="p-4 text-center text-xs font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>Section</th>
                <th className="p-4 text-right text-xs font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>Email</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <motion.tr
                  key={student.id}
                  variants={item}
                  className="transition-colors"
                  style={{ borderBottom: '1px solid var(--border-subtle)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-muted)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-bold">
                        {student.avatar}
                      </div>
                      <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{student.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm" style={{ color: 'var(--text-secondary)' }}>{student.department}</td>
                  <td className="p-4 text-center">
                    <span className="badge badge-primary">{student.semester}</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="badge badge-info">{student.section}</span>
                  </td>
                  <td className="p-4 text-right text-sm" style={{ color: 'var(--text-muted)' }}>{student.email}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
