import { Task } from '../types'
import './TaskItem.css'

interface TaskItemProps {
  task: Task
  onUpdate: () => void
}

export default function TaskItem({ task, onUpdate }: TaskItemProps) {
  const handleStatusChange = () => {
    // Task status update API call would be implemented here
    onUpdate()
  }

  return (
    <div className="task-item">
      <div className="task-checkbox">
        <input
          type="checkbox"
          checked={task.status === 'done'}
          onChange={handleStatusChange}
        />
      </div>
      <div className="task-content">
        <h4 className={task.status === 'done' ? 'completed' : ''}>{task.title}</h4>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={`priority-badge priority-${task.priority}`}>
            {task.priority}
          </span>
          {task.assignee && (
            <span className="task-assignee">{task.assignee.name}</span>
          )}
          <span className="task-date">{task.dueDate}</span>
        </div>
      </div>
    </div>
  )
}

