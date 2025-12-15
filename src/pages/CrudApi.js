import { useEffect, useState } from "react";
import axios from "axios";
import PageCard from "../components/PageCard";

/* Generate random phone numbers for fetched users */
const generatePhone = () => {
  const a = Math.floor(200 + Math.random() * 700);
  const b = Math.floor(200 + Math.random() * 700);
  const c = Math.floor(1000 + Math.random() * 9000);
  return `(${a}) ${b}-${c}`;
};

function CrudApi({ theme }) {
  const isDark = theme === "dark";

  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  /* Fetch users & normalize phone numbers */
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        const normalized = res.data.map((u) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          phone: generatePhone()
        }));
        setUsers(normalized);
      });
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* New user: manual phone entry */
  const handleCreate = () => {
    if (!form.name || !form.email || !form.phone) return;

    const newUser = {
      id: users.length + 1,
      name: form.name,
      email: form.email,
      phone: form.phone
    };

    axios
      .post("https://jsonplaceholder.typicode.com/users", newUser)
      .then(() => {
        setUsers([...users, newUser]);
        setForm({ name: "", email: "", phone: "" });
      });
  };

  const handleDelete = (id) => {
    axios
      .delete(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(() => {
        setUsers(users.filter((u) => u.id !== id));
      });
  };

  return (
    <PageCard
      theme={theme}
      title="Users CRUD (JSONPlaceholder + Axios)"
      subtitle="Fetch · Create · Delete"
      centered
    >
      {/* CREATE USER FORM */}
      <div
        className="card mb-4 text-start"
        style={{
          background: isDark ? "#1e293b" : "#eef2f7",
          color: isDark ? "#e5e7eb" : "#111827",
          border: isDark
            ? "1px solid rgba(255,255,255,0.1)"
            : "1px solid #e5e7eb"
        }}
      >
        <div className="card-body">
          <h5>Create New User</h5>

          <input
            className="form-control mb-2"
            name="name"
            placeholder="Enter name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            className="form-control mb-2"
            name="email"
            placeholder="Enter email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            className="form-control mb-3"
            name="phone"
            placeholder="Enter phone"
            value={form.phone}
            onChange={handleChange}
          />

          <button className="btn btn-primary" onClick={handleCreate}>
            Create User
          </button>
        </div>
      </div>

      {/* USERS TABLE */}
      <div className="table-responsive">
        <table
          className="table align-middle"
          style={{
            background: isDark ? "#1e293b" : "#eef2f7",
            color: isDark ? "#e5e7eb" : "#111827"
          }}
        >
          <thead
            style={{
              background: isDark ? "#334155" : "#dbe2ea",
              color: isDark ? "#e0f2fe" : "#1f2937"
            }}
          >
            <tr>
              <th style={{ width: "60px" }}>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th style={{ width: "160px" }}>Phone</th>
              <th style={{ width: "150px" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr
                key={u.id}
                style={{
                  background: isDark ? "#0f172a" : "transparent",
                  borderBottom: isDark
                    ? "1px solid rgba(255,255,255,0.08)"
                    : "1px solid rgba(0,0,0,0.08)"
                }}
              >
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td className="text-break">{u.email}</td>
                <td>{u.phone}</td>

                {/* Buttons always side-by-side */}
                <td>
                  <div className="d-flex gap-2 justify-content-center">
                    <button className="btn btn-primary btn-sm">
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(u.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageCard>
  );
}

export default CrudApi;
