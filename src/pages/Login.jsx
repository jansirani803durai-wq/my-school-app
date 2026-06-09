import { useState } from "react";

export default function Login({ onLogin }) {
  const [role, setRole] = useState("Admin");

  const [email, setEmail] = useState("admin@edusmart.com");
  const [password, setPassword] = useState("admin123");

  const fillLogin = (selectedRole) => {
    setRole(selectedRole);

    if (selectedRole === "Admin") {
      setEmail("admin@edusmart.com");
      setPassword("admin123");
    } else {
      setEmail("crams6021@gmail.com");
      setPassword("1234567890");
    }
  };

  const submitLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    onLogin(role);
  };

  return (
    <div className="loginPage">
      <div className="loginCard">
        <h1>Welcome Back</h1>
        <h2>Sign into your EduSmart account</h2>

        <div className="roleBtns">
          <button
            type="button"
            className={role === "Admin" ? "active" : ""}
            onClick={() => fillLogin("Admin")}
          >
            Admin
          </button>

          <button
            type="button"
            className={role === "Teacher" ? "active" : ""}
            onClick={() => fillLogin("Teacher")}
          >
            Teacher
          </button>
        </div>

        <form onSubmit={submitLogin}>
          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="signBtn">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}