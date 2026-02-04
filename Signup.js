import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/auth.css";


export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!email || !password) {
      alert("Fill all fields");
      return;
    }

    // Save account ONLY
    localStorage.setItem(
      "user",
      JSON.stringify({ email, password })
    );

    alert("Signup successful");

    // Go to login page
    navigate("/login");
  };

  return (
    <div className="auth-container">

      <h2>Signup</h2>

      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <br /><br />

      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <br /><br />

      <button onClick={handleSignup}>Signup</button>

      <p>
        Already have account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
