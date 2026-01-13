import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { loginUser } from "../api/auth.js";
import { useNavigate, Link } from "react-router-dom"; // <-- add Link
import "./auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser({ email, password });
      login(res.data.token);
      navigate("/chat"); // redirect to chat page
    } catch (err) {
      alert(err.response?.data?.error || "Login failed"); // use .error from backend
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1 className="auth-logo">Sigma GPT</h1>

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

        <button type="submit" className="auth-btn">Login</button>

        {/* New register link */}
        <p className="auth-text">
          New user? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
}

