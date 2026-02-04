import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/auth.css";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("No account found. Signup first.");
      return;
    }

    if (user.email !== email || user.password !== password) {
      alert("Invalid credentials");
      return;
    }

    // Login session
    localStorage.setItem("loggedIn", "true");

    navigate("/");
  };

  return (
      
    <div className="auth-container">
      <h2>Login</h2>

      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <br /><br />

      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <p>
        New user? <Link to="/signup">Signup</Link>
      </p>
    </div>
  );
}
