
import { useState } from "react";
import { ShieldCheck, LogIn } from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    alert("Login functionality will be connected to the backend.");
  };

  return (
    <div className="page-container login-container">

      <div className="login-card">

        <ShieldCheck size={45} color="#2563eb" />

        <h1>Welcome Back</h1>
        <p>Login to your SachCheck account.</p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="primary-btn">
            <LogIn size={18} />
            Login
          </button>

        </form>

        <p className="login-note">
          Authentication will be implemented in the next development stage.
        </p>

      </div>

    </div>
  );
}

export default Login;
