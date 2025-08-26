
import React, { useState } from 'react';

function TaskForm({ addTask }) {
  const [value, setValue] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!value) return;
    addTask(value);
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex mb-4">
      <input
        type="text"
        className="form-control me-2"
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="Add a new task"
      />
      <button type="submit" className="btn btn-primary">Add</button>
    </form>
  );
}

export default TaskForm;
