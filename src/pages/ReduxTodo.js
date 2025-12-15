import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PageCard from "../components/PageCard";
import {
  addTask,
  deleteTask,
  toggleCheck,
  completeTask
} from "../redux/todoSlice";

function ReduxTodo({ theme }) {
  const isDark = theme === "dark";

  const [taskText, setTaskText] = useState("");
  const dispatch = useDispatch();

  const { tasks, completedTasks } = useSelector((state) => state.todos);

  const handleAdd = () => {
    if (!taskText.trim()) return;
    dispatch(addTask(taskText.trim()));
    setTaskText("");
  };

  return (
    <PageCard
      theme={theme}
      title="Redux To-Do App"
      subtitle="Add · Delete · Complete (Global State)"
      centered
    >
      {/* ADD TASK */}
      <div className="mb-4 text-start">
        <input
          className="form-control mb-2"
          placeholder="Enter a task"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleAdd}>
          Add Task
        </button>
      </div>

      {/* PENDING TASKS */}
      <h5 className="mt-3">Pending Tasks</h5>
      {tasks.length === 0 && <p className="text-muted">No tasks added.</p>}

      <ul className="list-group mb-4 text-start">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="list-group-item d-flex justify-content-between align-items-center"
            style={{
              background: isDark ? "#1f2937" : "#f9fafb",
              color: isDark ? "#e5e7eb" : "#111827",
              border: isDark
                ? "1px solid rgba(255,255,255,0.1)"
                : "1px solid #e5e7eb"
            }}
          >
            <div className="d-flex align-items-center">
              {/* ✅ HIGH-CONTRAST CHECKBOX */}
              <input
                type="checkbox"
                checked={task.checked}
                onChange={(e) =>
                  dispatch(
                    toggleCheck({
                      id: task.id,
                      checked: e.target.checked
                    })
                  )
                }
                style={{
                  width: "20px",
                  height: "20px",
                  cursor: "pointer",
                  accentColor: isDark ? "#22d3ee" : "#2563eb",
                  border: "2px solid",
                  borderColor: isDark ? "#22d3ee" : "#2563eb"
                }}
                className="me-3"
              />
              <span>{task.text}</span>
            </div>

            <div>
              <button
                className="btn btn-success btn-sm me-2"
                onClick={() => dispatch(completeTask(task.id))}
              >
                Complete
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => dispatch(deleteTask(task.id))}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* COMPLETED TASKS */}
      <h5>Completed Tasks</h5>
      {completedTasks.length === 0 && (
        <p className="text-muted">No completed tasks.</p>
      )}

      <ul className="list-group text-start">
        {completedTasks.map((task) => (
          <li
            key={task.id}
            className="list-group-item"
            style={{
              background: isDark ? "#064e3b" : "#ecfdf5",
              color: isDark ? "#d1fae5" : "#065f46",
              border: isDark
                ? "1px solid rgba(255,255,255,0.1)"
                : "1px solid #a7f3d0"
            }}
          >
            ✅ {task.text}
          </li>
        ))}
      </ul>
    </PageCard>
  );
}

export default ReduxTodo;
