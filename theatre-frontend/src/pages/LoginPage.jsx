import { useState } from "react";
import { login } from "../api/authApi";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [loginValue, setLoginValue] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await login(loginValue, password);
      const token = response.token;
      if (!token) throw new Error("Сервер не вернул токен");
      localStorage.setItem("token", token);
      navigate("/");
    } catch (err) {
      console.error("Ошибка входа:", err);
      alert("Неверный логин или пароль");
    }
  };

  return (
    <div className="container" style={{ paddingTop: "40px", maxWidth: "500px" }}>
      <div className="card" style={{ padding: "24px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "24px" }}>Вход</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "16px" }}>
            <input
              type="text"
              placeholder="Логин"
              value={loginValue}
              onChange={(e) => setLoginValue(e.target.value)}
              className="input"
            />
          </div>
          <div style={{ marginBottom: "24px" }}>
            <input
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"
            />
          </div>
          <button type="submit" className="btn" style={{ width: "100%" }}>
            Войти
          </button>
        </form>
      </div>
    </div>
  );
}