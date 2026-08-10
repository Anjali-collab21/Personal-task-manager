import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";


const API_URL = "http://localhost:8000/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    dueDate: "",
  });

  const [filter, setFilter] = useState("all");

  // Get tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);

      setTasks(response.data.data);
    } catch (error) {
      setError(
        error.response?.data?.message || "failed to fetch tasks"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Create task
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }

    try {
      setError("");

      const response = await axios.post(API_URL, {
        ...form,
        status: "todo",
      });

      setTasks([...tasks, response.data.data]);

      setForm({
        title: "",
        description: "",
        priority: "medium",
        dueDate: "",
      });
    } catch (error) {
      setError(
        error.response?.data?.message || "failed to create task"
      );
    }
  };

  // Update task status
  const updateStatus = async (id, status) => {
    try {
      setError("");

      const response = await axios.put(`${API_URL}/${id}`, {
        status,
      });

      setTasks(
        tasks.map((task) =>
          task._id === id ? response.data.data : task
        )
      );
    } catch (error) {
      setError(
        error.response?.data?.message || "failed to update task"
      );
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      setError("");

      await axios.delete(`${API_URL}/${id}`);

      setTasks(
        tasks.filter((task) => task._id !== id)
      );
    } catch (error) {
      setError(
        error.response?.data?.message || "failed to delete task"
      );
    }
  };

  const filteredTasks =
    filter === "all"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  return (
    <div className="app">
      <h1 style={{ textAlign: "center" }}>Task Manager</h1>

      {error && <p className="error">{error}</p>}

      <TaskForm
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
      />

      <div className="filters">
        <button onClick={() => setFilter("all")}>
          All
        </button>

        <button onClick={() => setFilter("todo")}>
          Todo
        </button>

        <button onClick={() => setFilter("in_progress")}>
          In Progress
        </button>

        <button onClick={() => setFilter("done")}>
          Done
        </button>
      </div>

      <h2>Tasks</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <TaskList
          tasks={filteredTasks}
          onStatusChange={updateStatus}
          onDelete={deleteTask}
        />
      )}
    </div>
  );
}

export default App;