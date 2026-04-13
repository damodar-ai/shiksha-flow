import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Users, Plus, Target, Trash2, 
  RefreshCw, CheckCircle, ChevronRight, LayoutGrid 
} from 'lucide-react';
import axios from 'axios';
import { useNotifications } from '../context/NotificationContext';
import { SkeletonTable } from '../components/LoadingStates';

const API_URL = '/api';

export default function ManagementHub() {
  const { showToast } = useNotifications();
  const [activeTab, setActiveTab] = useState('classes');
  const [loading, setLoading] = useState(true);
  
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [classes, setClasses] = useState([]);
  
  const [newClass, setNewClass] = useState({ semester: '2', type: 'Even', section: 'A' });
  const [newSubject, setNewSubject] = useState({ name: '', code: '', type: 'Theory', semester: '2', weeklyTheory: 3, weeklyLab: 1 });
  const [newAssignment, setNewAssignment] = useState({ teacherId: '', subjectId: '', semester: '2', section: 'A' });
  const [newTeacher, setNewTeacher] = useState({ name: '', email: '', department: 'Computer Science', facultyType: 'REGULAR', slot: 'full' });

  const fetchData = async () => {
    try {
      const [sRes, tRes, aRes, cRes] = await Promise.all([
        axios.get(`${API_URL}/subjects`),
        axios.get(`${API_URL}/teachers`),
        axios.get(`${API_URL}/assignments`),
        axios.get(`${API_URL}/classes`)
      ]);
      setSubjects(sRes.data);
      setTeachers(tRes.data);
      setAssignments(aRes.data);
      setClasses(cRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddClass = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/classes`, newClass);
      showToast('Class registered!', 'success');
      fetchData();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to add class', 'error');
    }
  };


  const handleAddSubject = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/subjects`, newSubject);
      showToast('Subject registered!', 'success');
      setNewSubject({ name: '', code: '', type: 'Theory', semester: '2', weeklyTheory: 3, weeklyLab: 1 });
      fetchData();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to add subject', 'error');
    }
  };

  const handleAddTeacher = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/teachers`, {
        ...newTeacher,
        availability: { slot: newTeacher.slot, days: 'Monday,Tuesday,Wednesday,Thursday,Friday' }
      });
      showToast('Faculty registered!', 'success');
      setNewTeacher({ name: '', email: '', department: 'Computer Science', facultyType: 'REGULAR', slot: 'full' });
      fetchData();
    } catch (err) {
      showToast('Failed to add faculty', 'error');
    }
  };

  const handleAddAssignment = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/assignments`, newAssignment);
      showToast('Faculty mapped to subject!', 'success');
      fetchData();
    } catch (err) {
      showToast('Mapping failed', 'error');
    }
  };

  const triggerGeneration = async () => {
    try {
      setLoading(true);
      await axios.post(`${API_URL}/timetable/generate`, { semester: 2, section: 'A' });
      showToast('🚀 Timetable generated and deployed!', 'success');
    } catch (err) {
      showToast('Generation failed: ' + (err.response?.data?.message || ''), 'error');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-6"><SkeletonTable /></div>;

  return (
    <div className="p-6 max-w-[1400px]" id="management-hub">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>Academic Configuration</h1>
          <p className="mt-1" style={{ color: 'var(--text-muted)' }}>Map faculty to subjects and generate automated schedules.</p>
        </div>
        <div className="flex gap-2 p-1 rounded-xl bg-surface-100 dark:bg-surface-800">
           {['classes', 'subjects', 'faculty', 'assignments'].map(tab => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`px-4 py-1.5 rounded-lg text-sm font-bold capitalize transition-all
                 ${activeTab === tab ? 'bg-white dark:bg-surface-700 shadow-sm text-primary-600' : 'text-surface-500'}`}
             >
               {tab}
             </button>
           ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column: Form */}
        <div className="xl:col-span-1">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card p-6 sticky top-6">
            {activeTab === 'classes' ? (
              <form onSubmit={handleAddClass} className="space-y-5">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><LayoutGrid className="w-5 h-5" /> New Class</h3>
                <div className="grid grid-cols-2 gap-4">
                  <select value={newClass.semester} onChange={e => setNewClass({...newClass, semester: e.target.value})} className="input-field">
                    {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>Sem {s}</option>)}
                  </select>
                  <select value={newClass.type} onChange={e => setNewClass({...newClass, type: e.target.value})} className="input-field">
                    <option value="Odd">Odd Semester</option>
                    <option value="Even">Even Semester</option>
                  </select>
                </div>
                <select value={newClass.section} onChange={e => setNewClass({...newClass, section: e.target.value})} className="input-field">
                  {['A', 'B', 'C', 'D'].map(s => <option key={s} value={s}>Section {s}</option>)}
                </select>
                <button type="submit" className="btn-primary w-full py-3"><Plus className="w-4 h-4" /> Register Class</button>
              </form>
            ) : activeTab === 'subjects' ? (
              <form onSubmit={handleAddSubject} className="space-y-5">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><BookOpen className="w-5 h-5" /> New Subject</h3>
                <input required value={newSubject.name} onChange={e => setNewSubject({...newSubject, name: e.target.value})} className="input-field" placeholder="Subject Name" />
                <input required value={newSubject.code} onChange={e => setNewSubject({...newSubject, code: e.target.value})} className="input-field" placeholder="Course Code" />
                <div className="grid grid-cols-2 gap-4">
                   <select value={newSubject.type} onChange={e => setNewSubject({...newSubject, type: e.target.value})} className="input-field">
                      <option value="Theory">Theory</option>
                      <option value="Lab">Lab</option>
                      <option value="Other">Other</option>
                   </select>
                   <select value={newSubject.semester} onChange={e => setNewSubject({...newSubject, semester: e.target.value})} className="input-field">
                      {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>Sem {s}</option>)}
                   </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-surface-400 mb-1 block">Theory/Week</label>
                    <input type="number" required value={newSubject.weeklyTheory} onChange={e => setNewSubject({...newSubject, weeklyTheory: e.target.value})} className="input-field" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase text-surface-400 mb-1 block">Labs/Week</label>
                    <input type="number" required value={newSubject.weeklyLab} onChange={e => setNewSubject({...newSubject, weeklyLab: e.target.value})} className="input-field" />
                  </div>
                </div>
                <button type="submit" className="btn-primary w-full py-3"><Plus className="w-4 h-4" /> Register Subject</button>
              </form>
            ) : activeTab === 'faculty' ? (
              <form onSubmit={handleAddTeacher} className="space-y-5">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Users className="w-5 h-5" /> Register Faculty</h3>
                <input required value={newTeacher.name} onChange={e => setNewTeacher({...newTeacher, name: e.target.value})} className="input-field" placeholder="Full Name" />
                <input required type="email" value={newTeacher.email} onChange={e => setNewTeacher({...newTeacher, email: e.target.value})} className="input-field" placeholder="Email Address" />
                <div className="grid grid-cols-2 gap-4">
                   <select value={newTeacher.facultyType} onChange={e => setNewTeacher({...newTeacher, facultyType: e.target.value})} className="input-field">
                      <option value="REGULAR">Regular</option>
                      <option value="GUEST">Guest</option>
                   </select>
                   <select value={newTeacher.slot} onChange={e => setNewTeacher({...newTeacher, slot: e.target.value})} className="input-field">
                      <option value="full">Full Availability</option>
                      <option value="morning">Morning Only</option>
                      <option value="afternoon">Afternoon Only</option>
                   </select>
                </div>
                <button type="submit" className="btn-primary w-full py-3"><Plus className="w-4 h-4" /> Register Faculty</button>
              </form>
            ) : (
              <form onSubmit={handleAddAssignment} className="space-y-5">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Target className="w-5 h-5" /> Class Assignment</h3>
                <select required className="input-field" value={newAssignment.teacherId} onChange={e => setNewAssignment({...newAssignment, teacherId: e.target.value})}>
                   <option value="">Select Faculty</option>
                   {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
                <select required className="input-field" value={newAssignment.subjectId} onChange={e => setNewAssignment({...newAssignment, subjectId: e.target.value})}>
                   <option value="">Select Subject</option>
                   {subjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.code})</option>)}
                </select>
                <div className="grid grid-cols-2 gap-4">
                   <select className="input-field" value={newAssignment.semester} onChange={e => setNewAssignment({...newAssignment, semester: e.target.value})}>
                      {classes.map(c => <option key={c.id} value={c.semester}>Sem {c.semester}</option>)}
                   </select>
                   <select className="input-field" value={newAssignment.section} onChange={e => setNewAssignment({...newAssignment, section: e.target.value})}>
                      {classes.map(c => <option key={c.id} value={c.section}>Sec {c.section}</option>)}
                   </select>
                </div>
                <button type="submit" className="btn-primary w-full py-3"><Target className="w-4 h-4" /> Assign Faculty</button>
              </form>
            )}
            
            <div className="mt-8 pt-6 border-t border-border-subtle text-center">
               <p className="text-xs font-bold uppercase tracking-widest text-surface-400 mb-4">Automation Engine</p>
               <button onClick={triggerGeneration} className="w-full bg-gradient-to-br from-indigo-600 to-violet-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3">
                  <RefreshCw className="w-5 h-5" /> Generate Timetable
               </button>
               <p className="text-[10px] mt-3 text-surface-400 italic">This will rebuild the entire schedule for Sem 2 - Sec A.</p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: List */}
        <div className="xl:col-span-2">
           <AnimatePresence mode="wait">
             {activeTab === 'classes' ? (
               <motion.div key="class-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                 {classes.map(cls => (
                   <div key={cls.id} className="card p-4 flex items-center justify-between border-border-default">
                     <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600">
                         <LayoutGrid className="w-5 h-5" />
                       </div>
                       <div>
                         <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{cls.name}</p>
                         <p className="text-xs font-medium" style={{ color: 'var(--text-faint)' }}>{cls.type} Semester · Section {cls.section}</p>
                       </div>
                     </div>
                     <span className="badge badge-indigo text-[10px]">ACTIVE</span>
                   </div>
                 ))}
                 {classes.length === 0 && <p className="text-center py-10 opacity-30">No classes registered.</p>}
               </motion.div>
             ) : activeTab === 'subjects' ? (
                <motion.div key="sub-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                   {subjects.map((sub, i) => (
                     <div key={sub.id} className="card p-4 flex items-center justify-between border-border-default group hover:border-primary-300 transition-all">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/50 flex items-center justify-center text-primary-600">
                              <BookOpen className="w-5 h-5" />
                           </div>
                           <div>
                              <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{sub.name}</p>
                              <p className="text-xs font-medium" style={{ color: 'var(--text-faint)' }}>{sub.code} · Sem {sub.semester}</p>
                           </div>
                        </div>
                        <span className="badge badge-primary text-[10px]">{sub.type}</span>
                     </div>
                   ))}
                </motion.div>
             ) : (
                <motion.div key="assign-list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                   {assignments.map((ass, i) => (
                     <div key={ass.id} className="card p-4 border-border-default flex items-center justify-between">
                        <div className="flex items-center gap-4">
                           <div className="flex -space-x-4">
                              <div className="w-10 h-10 rounded-full border-2 border-white dark:border-surface-800 bg-primary-500 text-white text-[10px] font-bold flex items-center justify-center relative z-10">{ass.teacher.avatar}</div>
                              <div className="w-10 h-10 rounded-full border-2 border-white dark:border-surface-800 bg-amber-500 text-white text-xs font-bold flex items-center justify-center"><BookOpen className="w-4 h-4" /></div>
                           </div>
                           <div>
                              <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{ass.teacher.name}</p>
                              <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Teaches **{ass.subject.name}** to Sem {ass.semester}{ass.section}</p>
                           </div>
                        </div>
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                     </div>
                   ))}
                </motion.div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
