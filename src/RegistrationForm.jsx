import { useEffect, useState } from "react";
import "./RegistrationForm.css";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [theme, setTheme] = useState("dark");

  // Apply theme to body
  useEffect(() => {
    document.body.className = theme === "light" ? "light-theme" : "";
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const [users, setUsers] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUsers([...users, formData]);
    setFormData({ username: "", email: "", password: "" });
  };

  return (
    <div className="register-container">
      {/* Theme Toggle */}
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Login Form</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>
      </form>

      <div className="register-output">
        <h3>Stored Users</h3>
        <pre>{JSON.stringify(users, null, 2)}</pre>

        <button
          style={{ marginTop: "10px", background: "red", color: "#fff" }}
          onClick={() => setUsers([])}
        >
          Clear JSON Data
        </button>
      </div>

      {/* ✅ FOOTER */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Form Validation | Developed by{" "}
          <a
            href="https://pranav-portfolio-theta.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <b>Pranav Khegade</b>
          </a>
        </p>
      </footer>
    </div>
  );
}

export default RegistrationForm;
