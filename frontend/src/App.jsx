
import { useState, useEffect } from "react";
import axios from "axios";

import {
  CheckCircle2,
  Circle,
  Clock3,
  ListTodo,
  TrendingUp,
  Plus,
  Search,
  Pencil,
  Trash2,
  Check,
  X,
  ArrowUpRight,
  Sparkles,
  CalendarDays,
  Target,
  ClipboardList,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Delete popup states
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Fetch all tasks
  const fetchTodos = async () => {
    try {
      const response = await axios.get(`${API_URL}/todos`);
      setTodos(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Reset form
  const resetForm = () => {
    setTitle("");
    setDescription("");
    setEditId(null);
  };

  // Add or update task
  const addTodo = async () => {
    if (!title.trim()) {
      alert("Please enter a task title!");
      return;
    }

    try {
      setSaving(true);

      if (editId) {
        await axios.put(`${API_URL}/todos/${editId}`, {
          title,
          description,
        });
      } else {
        await axios.post(`${API_URL}/todos`, {
          title,
          description,
          status: "Pending",
        });
      }

      resetForm();
      await fetchTodos();
    } catch (error) {
      alert("Something went wrong!");
    } finally {
      setSaving(false);
    }
  };

  // Edit task
  const editTodo = (todo) => {
    setEditId(todo._id);
    setTitle(todo.title);
    setDescription(todo.description || "");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete task
  const deleteTodo = async () => {
    if (!deleteId || deleting) return;

    try {
      setDeleting(true);

      await axios.delete(`${API_URL}/todos/${deleteId}`);

      setDeleteId(null);
      await fetchTodos();
    } catch (error) {
      alert("Delete failed!");
    } finally {
      setDeleting(false);
    }
  };

  // Toggle task status
  const toggleStatus = async (todo) => {
    const newStatus =
      todo.status === "Pending" ? "Completed" : "Pending";

    try {
      await axios.put(`${API_URL}/todos/${todo._id}`, {
        status: newStatus,
      });

      await fetchTodos();
    } catch (error) {
      alert("Status update failed!");
    }
  };

  // Statistics
  const completed = todos.filter(
    (todo) => todo.status === "Completed"
  ).length;

  const pending = todos.filter(
    (todo) => todo.status === "Pending"
  ).length;

  const progress =
    todos.length === 0
      ? 0
      : Math.round((completed / todos.length) * 100);

  // Search and filter
  const filteredTodos = todos.filter((todo) => {
    const matchesFilter =
      filter === "All" || todo.status === filter;

    const matchesSearch =
      todo.title.toLowerCase().includes(search.toLowerCase()) ||
      (todo.description || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const filters = [
    { name: "All", count: todos.length },
    { name: "Pending", count: pending },
    { name: "Completed", count: completed },
  ];

  return (
    <div className="app-shell">

      {/* HEADER */}
      <header className="top-header">
        <div className="header-inner">

          {/* Animated TaskFlow Brand */}
          <div className="brand">

            <div className="brand-icon">
              <CheckCircle2 size={25} />
            </div>

            <div className="brand-content">

              <h1 className="taskflow-logo">
                <span className="task">Task</span>
                <span className="flow">Flow</span>
              </h1>

              <span className="brand-subtitle">
                PRODUCTIVITY WORKSPACE
              </span>

            </div>

          </div>

          <div className="header-right">

            <div className="live-indicator">
              <span className="live-dot"></span>
              Your workspace
            </div>

            <div className="header-avatar">TF</div>

          </div>

        </div>
      </header>

      <main className="main-container">

        {/* WELCOME SECTION */}
        <section className="welcome-section">

          <div>

            <div className="eyebrow">
              <Sparkles size={14} />
              YOUR PERSONAL WORKSPACE
            </div>

            <h2>
              Welcome to your <span>Dashboard.</span>
            </h2>

            <p>
              Plan your day, manage your tasks and achieve more.
            </p>

          </div>

          <div className="date-badge">
            <CalendarDays size={18} />

            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>

        </section>

        {/* STATISTICS */}
        <section className="stats-grid">

          {/* Total Tasks */}
          <div className="stat-card stat-purple">

            <div className="stat-top">
              <div className="stat-icon">
                <ListTodo size={23} />
              </div>

              <ArrowUpRight size={19} className="stat-arrow" />
            </div>

            <p>Total Tasks</p>
            <h3>{todos.length}</h3>
            <span>All your activities</span>

          </div>

          {/* Completed */}
          <div className="stat-card stat-green">

            <div className="stat-top">
              <div className="stat-icon">
                <CheckCircle2 size={23} />
              </div>

              <ArrowUpRight size={19} className="stat-arrow" />
            </div>

            <p>Completed</p>
            <h3>{completed}</h3>
            <span>Successfully finished</span>

          </div>

          {/* Pending */}
          <div className="stat-card stat-orange">

            <div className="stat-top">
              <div className="stat-icon">
                <Clock3 size={23} />
              </div>

              <ArrowUpRight size={19} className="stat-arrow" />
            </div>

            <p>Pending Tasks</p>
            <h3>{pending}</h3>
            <span>Waiting for completion</span>

          </div>

          {/* Progress */}
          <div className="stat-card stat-blue">

            <div className="stat-top">
              <div className="stat-icon">
                <TrendingUp size={23} />
              </div>

              <ArrowUpRight size={19} className="stat-arrow" />
            </div>

            <p>Overall Progress</p>
            <h3>{progress}%</h3>

            <div className="progress-track">
              <div
                className="progress-bar"
                style={{ width: `${progress}%` }}
              />
            </div>

          </div>

        </section>

        {/* CREATE TASK SECTION */}
        <section className="create-section">

          <div className="section-heading">

            <div className="heading-icon">
              {editId ? (
                <Pencil size={22} />
              ) : (
                <Plus size={23} />
              )}
            </div>

            <div>
              <h3>
                {editId ? "Update Your Task" : "Add a New Task"}
              </h3>

              <p>
                {editId
                  ? "Make changes to your task details below."
                  : "Plan your work, stay organized, and get things done."}
              </p>
            </div>

          </div>

          <div className="form-grid">

            <div className="input-group">

              <label>Task Title</label>

              <input
                type="text"
                placeholder="What needs to be done?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

            </div>

            <div className="input-group">

              <label>Description</label>

              <textarea
                rows="3"
                placeholder="Add more details about your task..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

            </div>

          </div>

          <div className="form-actions">

            <button
              onClick={addTodo}
              disabled={saving}
              className="main-button"
            >

              {saving ? (
                <RefreshCw size={18} className="spin" />
              ) : editId ? (
                <Check size={19} />
              ) : (
                <Plus size={20} />
              )}

              {saving
                ? "Saving..."
                : editId
                  ? "Update Task"
                  : "Create Task"}

            </button>

            {editId && (
              <button
                onClick={resetForm}
                className="secondary-button"
              >
                <X size={18} />
                Cancel
              </button>
            )}

          </div>

        </section>

        {/* TASK LIST */}
        <section className="tasks-section">

          <div className="tasks-heading">

            <div>

              <div className="eyebrow">
                <Target size={14} />
                TASK MANAGEMENT
              </div>

              <h3>My Tasks</h3>

              <p>Organize everything in one place.</p>

            </div>

            <div className="task-total">
              <ClipboardList size={17} />
              {todos.length} Tasks
            </div>

          </div>

          {/* SEARCH AND FILTER */}
          <div className="toolbar">

            <div className="search-field">

              <Search size={19} />

              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            <div className="filter-group">

              {filters.map((item) => (

                <button
                  key={item.name}
                  onClick={() => setFilter(item.name)}
                  className={`filter-button ${
                    filter === item.name ? "active-filter" : ""
                  }`}
                >

                  {item.name}
                  <span>{item.count}</span>

                </button>

              ))}

            </div>

          </div>

          {/* TASK CARDS */}
          {loading ? (

            <div className="empty-state">
              <RefreshCw size={30} className="spin" />
              <h3>Loading your tasks...</h3>
            </div>

          ) : filteredTodos.length === 0 ? (

            <div className="empty-state">

              <div className="empty-icon">
                {search ? (
                  <Search size={32} />
                ) : (
                  <ClipboardList size={32} />
                )}
              </div>

              <h3>
                {search ? "No matching tasks" : "No tasks found"}
              </h3>

              <p>
                {search
                  ? "Try another search keyword."
                  : "Create your first task to get started."}
              </p>

            </div>

          ) : (

            <div className="task-grid">

              {filteredTodos.map((todo) => (

                <article className="task-card" key={todo._id}>

                  <div className="task-card-top">

                    <div className="task-status">

                      {todo.status === "Completed" ? (
                        <CheckCircle2 size={17} />
                      ) : (
                        <Circle size={17} />
                      )}

                      <span
                        className={
                          todo.status === "Completed"
                            ? "completed-text"
                            : "pending-text"
                        }
                      >
                        {todo.status}
                      </span>

                    </div>

                    <span className="task-label">TASK</span>

                  </div>

                  <h4
                    className={
                      todo.status === "Completed"
                        ? "task-title completed-title"
                        : "task-title"
                    }
                  >
                    {todo.title}
                  </h4>

                  <p className="task-description">
                    {todo.description || "No description added."}
                  </p>

                  <div className="task-divider"></div>

                  <div className="task-actions">

                    <button
                      onClick={() => toggleStatus(todo)}
                      className={
                        todo.status === "Pending"
                          ? "action-complete"
                          : "action-pending"
                      }
                    >

                      {todo.status === "Pending" ? (
                        <CheckCircle2 size={16} />
                      ) : (
                        <Clock3 size={16} />
                      )}

                      {todo.status === "Pending"
                        ? "Complete"
                        : "Mark Pending"}

                    </button>

                    <button
                      onClick={() => editTodo(todo)}
                      className="action-edit"
                      aria-label="Edit task"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => setDeleteId(todo._id)}
                      className="action-delete"
                      aria-label="Delete task"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>

                </article>

              ))}

            </div>

          )}

        </section>

      </main>

      {/* DELETE CONFIRMATION POPUP */}
      {deleteId && (

        <div
          className="modal-overlay"
          onClick={() => !deleting && setDeleteId(null)}
        >

          <div
            className="delete-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setDeleteId(null)}
              disabled={deleting}
              aria-label="Close popup"
            >
              <X size={19} />
            </button>

            <div className="delete-modal-icon">
              <AlertTriangle size={30} />
            </div>

            <h2>Delete Task?</h2>

            <p>
              Are you sure you want to delete this task?
              This action cannot be undone.
            </p>

            <div className="modal-actions">

              <button
                className="modal-cancel"
                onClick={() => setDeleteId(null)}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                className="modal-delete"
                onClick={deleteTodo}
                disabled={deleting}
              >

                {deleting ? (
                  <RefreshCw size={17} className="spin" />
                ) : (
                  <Trash2 size={17} />
                )}

                {deleting ? "Deleting..." : "Delete Task"}

              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;
