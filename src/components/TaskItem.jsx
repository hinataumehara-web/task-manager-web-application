
import React from 'react';

function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <li className={`list-group-item d-flex justify-content-between align-items-center ${task.isCompleted ? 'list-group-item-light text-decoration-line-through' : ''}`}>
      <div className="form-check">
        <input
          className="form-check-input"
          type="checkbox"
          checked={task.isCompleted}
          onChange={() => toggleTask(task.id)}
        />
        <label className="form-check-label">
          {task.text}
        </label>
      </div>
      <button onClick={() => deleteTask(task.id)} className="btn btn-danger btn-sm">Delete</button>
    </li>
  );
}

export default TaskItem;
