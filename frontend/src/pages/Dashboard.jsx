import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTasks, createTask, updateTask, deleteTask, getMe } from '../services/api';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';

const statCards = [
  { key: 'total',      label: 'Total Tasks',  color: 'from-[#7c6ff7] to-purple-400', icon: '📋' },
  { key: 'pending',    label: 'Pending',       color: 'from-[#ffd166] to-orange-400', icon: '⏳' },
  { key: 'inProgress', label: 'In Progress',   color: 'from-blue-400 to-cyan-400',    icon: '⚡' },
  { key: 'completed',  label: 'Completed',     color: 'from-[#06d6a0] to-teal-400',   icon: '✅' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editTask, setEditTask] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState({ status: '', priority: '' });
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }
    fetchData();
  }, []);

  useEffect(() => { fetchTasks(); }, [filter]);

  const fetchData = async () => {
    try {
      const [meRes, tasksRes] = await Promise.all([getMe(), getTasks()]);
      setUser(meRes.data.data.user);
      const t = tasksRes.data.data.tasks;
      setTasks(t);
      computeStats(t);
    } catch {
      localStorage.removeItem('token');
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const fetchTasks = async () => {
    try {
      const params = {};
      if (filter.status) params.status = filter.status;
      if (filter.priority) params.priority = filter.priority;
      const res = await getTasks(params);
      const t = res.data.data.tasks;
      setTasks(t);
      if (!filter.status && !filter.priority) computeStats(t);
    } catch (err) { console.error(err); }
  };

  const computeStats = (t) => setStats({
    total: t.length,
    pending: t.filter(x => x.status === 'pending').length,
    inProgress: t.filter(x => x.status === 'in-progress').length,
    completed: t.filter(x => x.status === 'completed').length,
  });

  const handleCreate = async (data) => {
    try { await createTask(data); setShowForm(false); fetchTasks(); }
    catch (err) { alert(err.response?.data?.message || 'Failed to create task'); }
  };

  const handleUpdate = async (data) => {
    try { await updateTask(editTask._id, data); setEditTask(null); fetchTasks(); }
    catch (err) { alert(err.response?.data?.message || 'Failed to update task'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try { await deleteTask(id); fetchTasks(); }
    catch { alert('Failed to delete task'); }
  };

  const handleLogout = () => { localStorage.removeItem('token'); navigate('/login'); };

  if (loading) return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center gap-4 text-[#8888aa]">
      <div className="w-10 h-10 border-2 border-white/10 border-t-[#7c6ff7] rounded-full animate-spin" />
      <p className="text-sm">Loading your workspace...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0f]">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-[#12121a]/90 backdrop-blur-xl border-b border-white/[0.07] px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-xl font-syne font-black gradient-accent">✦</span>
          <span className="font-syne text-xl font-black gradient-text">TaskFlow</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[#8888aa] text-sm hidden sm:block">Hey, {user?.name?.split(' ')[0]} 👋</span>
          <button
            onClick={handleLogout}
            className="text-sm text-[#8888aa] border border-white/[0.07] px-4 py-2 rounded-lg hover:border-[#ff4d6d] hover:text-[#ff4d6d] transition-all font-dm"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map(({ key, label, color, icon }) => (
            <div key={key} className="bg-[#12121a] border border-white/[0.07] rounded-2xl p-5 hover:-translate-y-1 transition-transform duration-200 relative overflow-hidden">
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${color}`} />
              <div className="text-2xl mb-1">{icon}</div>
              <div className="font-syne text-3xl font-black text-white">{stats[key]}</div>
              <div className="text-[#8888aa] text-xs mt-1 uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </div>

        {/* Task Form */}
        {(showForm || editTask) && (
          <div className="bg-[#12121a] border border-white/[0.07] rounded-2xl p-6 animate-slideUp">
            <TaskForm
              onSubmit={editTask ? handleUpdate : handleCreate}
              editTask={editTask}
              onCancel={() => { setShowForm(false); setEditTask(null); }}
            />
          </div>
        )}

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2 flex-wrap">
            {[
              { key: 'status', opts: ['', 'pending', 'in-progress', 'completed'], labels: ['All Status', 'Pending', 'In Progress', 'Completed'] },
              { key: 'priority', opts: ['', 'low', 'medium', 'high'], labels: ['All Priority', 'Low', 'Medium', 'High'] },
            ].map(({ key, opts, labels }) => (
              <select
                key={key}
                value={filter[key]}
                onChange={(e) => setFilter({ ...filter, [key]: e.target.value })}
                className="bg-[#12121a] border border-white/[0.07] text-[#8888aa] text-sm px-3 py-2 rounded-lg outline-none focus:border-[#7c6ff7] transition-colors cursor-pointer"
              >
                {opts.map((o, i) => <option key={o} value={o}>{labels[i]}</option>)}
              </select>
            ))}
          </div>

          {!showForm && !editTask && (
            <button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-[#7c6ff7] to-purple-400 text-white px-5 py-2.5 rounded-xl font-syne font-bold text-sm hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#7c6ff7]/35 transition-all"
            >
              + New Task
            </button>
          )}
        </div>

        {/* Task List */}
        <TaskList
          tasks={tasks}
          onDelete={handleDelete}
          onEdit={(task) => { setEditTask(task); setShowForm(false); }}
        />
      </div>
    </div>
  );
}
