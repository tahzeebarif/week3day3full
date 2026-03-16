import { useState, useEffect } from 'react';

const inputClass = "w-full bg-[#1a1a26] border border-white/[0.07] rounded-xl px-4 py-2.5 text-white placeholder-[#555577] text-sm outline-none focus:border-[#7c6ff7] focus:ring-2 focus:ring-[#7c6ff7]/20 transition-all";

export default function TaskForm({ onSubmit, editTask, onCancel }) {
  const [form, setForm] = useState({
    title: '', description: '', status: 'pending', priority: 'medium', dueDate: '',
  });

  useEffect(() => {
    if (editTask) {
      setForm({
        title: editTask.title || '',
        description: editTask.description || '',
        status: editTask.status || 'pending',
        priority: editTask.priority || 'medium',
        dueDate: editTask.dueDate ? editTask.dueDate.split('T')[0] : '',
      });
    }
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    if (!editTask) setForm({ title: '', description: '', status: 'pending', priority: 'medium', dueDate: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="font-syne font-bold text-lg text-[#7c6ff7]">
        {editTask ? '✏ Edit Task' : '+ New Task'}
      </h3>

      {/* Title */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-[#8888aa] uppercase tracking-widest">Title *</label>
        <input
          type="text"
          placeholder="Task title..."
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className={inputClass}
        />
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-[#8888aa] uppercase tracking-widest">Description</label>
        <textarea
          placeholder="Task details..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={3}
          className={inputClass + ' resize-none'}
        />
      </div>

      {/* Status / Priority / Due Date */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-[#8888aa] uppercase tracking-widest">Status</label>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputClass}>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-[#8888aa] uppercase tracking-widest">Priority</label>
          <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className={inputClass}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-[#8888aa] uppercase tracking-widest">Due Date</label>
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-end pt-1">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-xl border border-white/[0.07] text-[#8888aa] text-sm font-dm hover:border-[#ff4d6d] hover:text-[#ff4d6d] transition-all"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#7c6ff7] to-purple-400 text-white text-sm font-syne font-bold hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#7c6ff7]/30 transition-all"
        >
          {editTask ? 'Save Changes' : 'Add Task'}
        </button>
      </div>
    </form>
  );
}
