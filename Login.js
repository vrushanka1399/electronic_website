import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Auto redirect if already logged in
  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");
    if (loggedIn) navigate("/");
  }, [navigate]);

  const handleLogin = () => {
    if (!email || !password) {
      alert("Fill all fields");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("No account found. Signup first.");
      return;
    }

    if (user.email !== email || user.password !== password) {
      alert("Invalid credentials");
      return;
    }

    // Create login session
    localStorage.setItem("loggedIn", "true");

    navigate("/");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <h2>Login</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        <p
          className="auth-link"
          onClick={() => navigate("/forgot")}
        >
          Forgot Password?
        </p>

        <p>
          New user? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}
