import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import ReduxTodo from "./pages/ReduxTodo";
import CrudApi from "./pages/CrudApi";
import Gallery from "./pages/Gallery";
import ContactForm from "./pages/ContactForm";

function App() {
  const [theme, setTheme] = useState("dark");

  const isDark = theme === "dark";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: isDark
          ? "radial-gradient(circle at top, #14162b, #05060a 70%)"
          : "#f4f6f9",
        color: isDark ? "#eaeaf0" : "#1f2937"
      }}
    >
      <Router>
        <Navbar theme={theme} setTheme={setTheme} />

        <div className="d-flex justify-content-center pt-5 pb-5">
          <div style={{ width: "100%", maxWidth: "860px" }}>
            <Routes>
              <Route path="/" element={<Home theme={theme} />} />
              <Route path="/about" element={<About theme={theme} />} />
              <Route path="/redux" element={<ReduxTodo theme={theme} />} />
              <Route path="/crud" element={<CrudApi theme={theme} />} />
              <Route path="/gallery" element={<Gallery theme={theme} />} />
              <Route path="/contact" element={<ContactForm theme={theme} />} />
            </Routes>
          </div>
        </div>
      </Router>
    </div>
  );
}

export default App;
