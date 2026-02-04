import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Forgot() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const reset = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("No user registered");
      return;
    }

    if (user.email !== email) {
      alert("Email not found");
      return;
    }

    alert("Password reset link sent (demo)");

    navigate("/login");
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Forgot Password</h2>

      <input
        placeholder="Enter your email"
        onChange={e => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={reset}>Reset Password</button>
    </div>
  );
}
