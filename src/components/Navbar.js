import { Link } from "react-router-dom";

function Navbar({ theme, setTheme }) {
  const isDark = theme === "dark";

  return (
    <nav
      style={{
        background: isDark ? "rgba(5,6,15,0.9)" : "#ffffff",
        borderBottom: isDark
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid #e5e7eb"
      }}
      className={`navbar navbar-expand-lg px-4 ${
        isDark ? "navbar-dark" : "navbar-light"
      }`}
    >
      <span className="navbar-brand fw-bold">
        • CSCI 6333 · Final Examination
      </span>

      <div className="navbar-nav ms-4">
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/about">About</Link>
        <Link className="nav-link" to="/redux">Redux</Link>
        <Link className="nav-link" to="/crud">CRUD</Link>
        <Link className="nav-link" to="/gallery">Gallery</Link>
        <Link className="nav-link" to="/contact">Contact</Link>
      </div>

      <div className="ms-auto d-flex align-items-center gap-3">
        <span
          style={{
            padding: "6px 14px",
            borderRadius: "20px",
            background: isDark
              ? "linear-gradient(135deg, #5865f2, #7b61ff)"
              : "#2563eb",
            color: "#ffffff",
            fontSize: "0.85rem",
            fontWeight: "600"
          }}
        >
          Mohana Akhil Verma Kalidindi · B00123710
        </span>

        <button
          className={`btn btn-sm ${
            isDark ? "btn-outline-light" : "btn-outline-dark"
          }`}
          onClick={() => setTheme(isDark ? "light" : "dark")}
        >
          {isDark ? "Light 🌞" : "Dark 🌙"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
