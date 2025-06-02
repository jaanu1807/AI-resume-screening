import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ task: '', status: '', deadline: '' });
  const [editingId, setEditingId] = useState(null);

  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:5000/api/tasks');
    setTasks(res.data);
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`http://localhost:5000/api/tasks/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post('http://localhost:5000/api/tasks', form);
    }
    setForm({ task: '', status: '', deadline: '' });
    fetchTasks();
  };

  const handleEdit = (task) => {
    setForm(task);
    setEditingId(task._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div className="App">
      <h1>To Do List</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Task" value={form.task} onChange={e => setForm({ ...form, task: e.target.value })} />
        <input placeholder="Status" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} />
        <input type="date" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} />
        <button type="submit">{editingId ? 'Update' : 'Add'}</button>
      </form>

      <table>
        <thead><tr><th>Task</th><th>Status</th><th>Deadline</th><th>Actions</th></tr></thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task._id}>
              <td>{task.task}</td>
              <td>{task.status}</td>
              <td>{task.deadline.slice(0,10)}</td>
              <td>
                <button onClick={() => handleEdit(task)}>Edit</button>
                <button onClick={() => handleDelete(task._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
