const statusStyles = {
  'pending':     'bg-yellow-500/10 text-yellow-400',
  'in-progress': 'bg-blue-500/10 text-blue-400',
  'completed':   'bg-emerald-500/10 text-emerald-400',
};
const statusIcon = { pending: '○', 'in-progress': '◑', completed: '●' };
const priorityBar = { high: 'bg-[#ff4d6d]', medium: 'bg-[#ffd166]', low: 'bg-[#06d6a0]' };
const priorityLabel = {
  high:   'bg-red-500/10 text-red-400',
  medium: 'bg-yellow-500/10 text-yellow-400',
  low:    'bg-emerald-500/10 text-emerald-400',
};
const priorityBorder = { high: 'border-l-[#ff4d6d]', medium: 'border-l-[#ffd166]', low: 'border-l-[#06d6a0]' };

export default function TaskList({ tasks, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-[#8888aa]">
        <div className="text-5xl mb-4 opacity-40">📋</div>
        <p className="text-sm">No tasks yet. Create your first task!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {tasks.map((task) => (
        <div
          key={task._id}
          className={`group bg-[#12121a] border border-white/[0.07] border-l-2 ${priorityBorder[task.priority]} rounded-2xl p-5 hover:-translate-y-1 hover:border-[#7c6ff7]/30 hover:shadow-xl hover:shadow-black/30 transition-all duration-200 animate-slideUp`}
        >
          {/* Top Row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${statusStyles[task.status]}`}>
                {statusIcon[task.status]} {task.status}
              </span>
              <span className={`w-2 h-2 rounded-full ${priorityBar[task.priority]}`} title={task.priority} />
            </div>
            <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => onEdit(task)}
                className="w-7 h-7 rounded-lg bg-[#7c6ff7]/15 text-[#7c6ff7] text-xs hover:bg-[#7c6ff7]/30 transition-colors flex items-center justify-center"
              >✏</button>
              <button
                onClick={() => onDelete(task._id)}
                className="w-7 h-7 rounded-lg bg-[#ff4d6d]/10 text-[#ff4d6d] text-xs hover:bg-[#ff4d6d]/25 transition-colors flex items-center justify-center"
              >✕</button>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-syne font-semibold text-base text-white mb-1.5 leading-snug">{task.title}</h3>

          {/* Description */}
          {task.description && (
            <p className="text-[#8888aa] text-sm leading-relaxed line-clamp-2 mb-3">{task.description}</p>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.05]">
            <span className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${priorityLabel[task.priority]}`}>
              {task.priority}
            </span>
            {task.dueDate && (
              <span className="text-[#8888aa] text-xs">
                📅 {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
