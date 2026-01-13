import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { registerUser } from "../api/auth.js";
import { useNavigate, Link } from "react-router-dom";
import "./auth.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // <-- inline error
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Register data:", { name, email, password }); // debug

    try {
      const res = await registerUser({ name, email, password });
      login(res.data.token);
      navigate("/chat"); // redirect to chat page
    } catch (err) {
      console.log("Backend error:", err.response?.data);
      setError(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1 className="auth-logo">Sigma GPT</h1>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="auth-btn">Register</button>

        {error && <p className="auth-error">{error}</p>} {/* inline error */}

        <p className="auth-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

