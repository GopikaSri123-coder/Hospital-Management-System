import { useState } from "react";

function Login() {
  const [loginData, setLoginData] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      loginData.username === "admin" &&
      loginData.password === "admin123"
    ) {
      alert("Login Successful!");
    } else {
      alert("Invalid Username or Password!");
    }

    setLoginData({
      username: "",
      password: ""
    });
  };

  return (
    <section className="login-section">
      <div className="login-container">
        <h2>Hospital Login</h2>

        <form onSubmit={handleSubmit} className="login-form">

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={loginData.username}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={loginData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p className="login-info">
          Demo Login: admin / admin123
        </p>
      </div>
    </section>
  );
}

export default Login;