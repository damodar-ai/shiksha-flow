import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Search, Mail, BookOpen, Calendar, Edit, Tag, X, UserPlus, ChevronRight } from 'lucide-react';
import axios from 'axios';
import { SkeletonTable } from '../components/LoadingStates';

const API_URL = '/api';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } };

export default function TeachersPage() {
  const [loading, setLoading] = useState(true);
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', department: 'Computer Science', facultyType: 'REGULAR', expertise: '' });

  const fetchTeachers = async () => {
    try {
      const res = await axios.get(`${API_URL}/teachers`);
      setTeachers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/teachers`, formData);
      setShowAddModal(false);
      setFormData({ name: '', email: '', department: 'Computer Science', facultyType: 'REGULAR', expertise: '' });
      fetchTeachers();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add faculty');
    }
  };

  const filteredTeachers = teachers.filter(t => 
    !search || t.name.toLowerCase().includes(search.toLowerCase()) || t.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="p-6"><SkeletonTable /></div>;

  return (
    <div className="p-6 max-w-[1400px]" id="teachers-page">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Faculty Hub</h1>
          <p className="mt-1" style={{ color: 'var(--text-muted)' }}>{teachers.length} academic staff members assigned.</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-primary flex items-center gap-2">
          <UserPlus className="w-4 h-4" /> Add New Faculty
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--text-faint)' }} />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input-field pl-9 py-2.5 text-sm"
          placeholder="Search by name, email or expertise..."
        />
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
        {filteredTeachers.map(teacher => (
          <motion.div key={teacher.id} variants={item} className="card p-5 group hover:shadow-xl transition-all cursor-pointer border-border-default">
             <div className="flex items-start gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-lg font-bold shadow-lg flex-shrink-0">
                  {teacher.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-base font-bold truncate" style={{ color: 'var(--text-primary)' }}>{teacher.name}</p>
                  <p className="text-xs" style={{ color: 'var(--text-faint)' }}>{teacher.department}</p>
                  <div className="flex gap-2 mt-2">
                    <span className={`badge text-[9px] ${teacher.facultyType === 'REGULAR' ? 'badge-success' : 'badge-info'}`}>
                      {teacher.facultyType}
                    </span>
                  </div>
                </div>
                <button className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-all">
                  <Edit className="w-4 h-4" style={{ color: 'var(--text-faint)' }} />
                </button>
             </div>

             <div className="mb-4">
                <p className="text-[10px] uppercase font-bold tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Expertise</p>
                <div className="flex flex-wrap gap-1.5">
                   {teacher.expertise.map(exp => (
                     <span key={exp} className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-surface-100 dark:bg-surface-800" style={{ color: 'var(--text-secondary)' }}>
                       {exp}
                     </span>
                   ))}
                </div>
             </div>

             <div className="pt-4 border-t border-border-subtle flex items-center justify-between text-[11px]" style={{ color: 'var(--text-muted)' }}>
                <div className="flex items-center gap-1.5">
                   <BookOpen className="w-3.5 h-3.5" /> {teacher.currentLoad} Classes
                </div>
                <div className="flex items-center gap-1.5">
                   <Calendar className="w-3.5 h-3.5" /> {teacher.availability?.slot}
                </div>
             </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAddModal(false)} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 20 }} 
              className="relative w-full max-w-md card p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                 <h2 className="text-xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>Register New Faculty</h2>
                 <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-surface-100 rounded-full transition-colors"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleAddSubmit} className="space-y-5">
                 <div>
                   <label className="block text-sm font-bold mb-1.5 opacity-70">Full Name</label>
                   <input required type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="input-field" placeholder="Dr. Jane Doe" />
                 </div>
                 <div>
                   <label className="block text-sm font-bold mb-1.5 opacity-70">Email Address</label>
                   <input required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="input-field" placeholder="jane@shikshaflow.edu" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold mb-1.5 opacity-70">Type</label>
                      <select value={formData.facultyType} onChange={e => setFormData({ ...formData, facultyType: e.target.value })} className="input-field">
                         <option value="REGULAR">Regular</option>
                         <option value="GUEST">Guest</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-1.5 opacity-70">Department</label>
                      <input value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })} className="input-field" />
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-bold mb-1.5 opacity-70">Expertise (Comma separated)</label>
                    <input type="text" value={formData.expertise} onChange={e => setFormData({ ...formData, expertise: e.target.value })} className="input-field" placeholder="Networking, Security" />
                 </div>

                 <div className="pt-4 flex gap-3">
                    <button type="button" onClick={() => setShowAddModal(false)} className="btn-secondary flex-1">Cancel</button>
                    <button type="submit" className="btn-primary flex-1">Create Account</button>
                 </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
