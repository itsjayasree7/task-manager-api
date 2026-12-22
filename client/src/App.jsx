

import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./services/api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
    dueDate: ""
  };

  const [form, setForm] = useState(emptyForm);

  async function loadTasks() {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data.tasks || []);
      setError("");
    } catch (err) {
      setError("Unable to load tasks. Please check your API connection.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.title.trim()) return;

    try {
      const taskData = {
        ...form,
        dueDate: form.dueDate || undefined
      };

      if (editingId) {
        await updateTask(editingId, taskData);
      } else {
        await createTask(taskData);
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadTasks();
    } catch (err) {
      setError("Unable to save task. Please try again.");
    }
  }

  function editTask(task) {
    setEditingId(task._id);
    setForm({
      title: task.title || "",
      description: task.description || "",
      status: task.status || "pending",
      priority: task.priority || "medium",
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function removeTask(id) {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await deleteTask(id);
      await loadTasks();
    } catch (err) {
      setError("Unable to delete task.");
    }
  }

  async function changeStatus(task, status) {
    try {
      await updateTask(task._id, { status });
      await loadTasks();
    } catch (err) {
      setError("Unable to update task status.");
    }
  }

  const filteredTasks = tasks.filter(task => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description || "").toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const completed = tasks.filter(t => t.status === "completed").length;
  const pending = tasks.filter(t => t.status === "pending").length;
  const progress = tasks.filter(t => t.status === "in-progress").length;

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>TaskFlow<span>.</span></h2>
        <p className="sidebar-label">WORKSPACE</p>
        <div className="nav-active">▦ &nbsp; Dashboard</div>
        <div className="sidebar-note">Organize your day. Achieve more.</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="welcome">WORKSPACE / OVERVIEW</p>
            <h1>My Dashboard</h1>
          </div>
          <span className="today">
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric"
            })}
          </span>
        </header>

        <section className="stats">
          <div className="stat-card">
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
            <span>All your tasks</span>
          </div>
          <div className="stat-card">
            <p>Pending</p>
            <h2>{pending}</h2>
            <span>Waiting to start</span>
          </div>
          <div className="stat-card">
            <p>In Progress</p>
            <h2>{progress}</h2>
            <span>Currently working</span>
          </div>
          <div className="stat-card">
            <p>Completed</p>
            <h2>{completed}</h2>
            <span>Successfully finished</span>
          </div>
        </section>

        <section className="task-section">
          <div className="section-heading">
            <div>
              <p className="welcome">TASK MANAGEMENT</p>
              <h2>{editingId ? "Edit Task" : "Create a Task"}</h2>
            </div>
          </div>

          <form className="task-form" onSubmit={handleSubmit}>
            <input
              placeholder="Task title *"
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              required
            />

            <textarea
              placeholder="Task description"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
            />

            <div className="form-row">
              <select
                value={form.priority}
                onChange={e => setForm({ ...form, priority: e.target.value })}
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>

              <select
                value={form.status}
                onChange={e => setForm({ ...form, status: e.target.value })}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>

              <input
                type="date"
                value={form.dueDate}
                onChange={e => setForm({ ...form, dueDate: e.target.value })}
              />
            </div>

            <div className="form-actions">
              <button className="primary-btn" type="submit">
                {editingId ? "Save Changes" : "+ Add Task"}
              </button>
              {editingId && (
                <button
                  className="cancel-btn"
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="task-section">
          <div className="section-heading">
            <div>
              <p className="welcome">YOUR WORK</p>
              <h2>All Tasks</h2>
            </div>
            <span className="task-count">{filteredTasks.length} tasks</span>
          </div>

          <div className="filters">
            <input
              placeholder="Search tasks..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>
              <option value="all">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {error && <p className="error-message">{error}</p>}

          {loading ? (
            <p className="empty-state">Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="empty-state">No tasks found. Create your first task above!</p>
          ) : (
            <div className="task-list">
              {filteredTasks.map(task => (
                <article className="task-card" key={task._id}>
                  <div className="task-info">
                    <h3>{task.title}</h3>
                    <p>{task.description || "No description provided."}</p>
                    <div className="task-tags">
                      <span className={`status ${task.status}`}>
                        {task.status.replace("-", " ")}
                      </span>
                      <span className={`priority ${task.priority}`}>
                        {task.priority} priority
                      </span>
                      {task.dueDate && (
                        <span className="due-date">
                          Due: {new Date(task.dueDate).toLocaleDateString("en-IN")}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="task-actions">
                    <select
                      aria-label="Change task status"
                      value={task.status}
                      onChange={e => changeStatus(task, e.target.value)}
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                    <button onClick={() => editTask(task)}>Edit</button>
                    <button className="delete-btn" onClick={() => removeTask(task._id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
