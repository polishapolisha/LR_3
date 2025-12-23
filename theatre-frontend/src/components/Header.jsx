import { Link, useNavigate } from "react-router-dom";
import { isAuthorized } from "../utils/auth";
import logo from "../assets/logo.svg"; // ✅ не забудь добавить свой логотип

export default function Header() {
  const authorized = isAuthorized();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <header
      style={{
        backgroundColor: "#8e24aa",
        color: "white",
        padding: "12px 0",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between", // кнопки справа, меню слева
          gap: "24px",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 16px",
        }}
      >
        {/* Логотип + Навигация */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <img src={logo} alt="Логотип" style={{ height: "32px" }} />
          <nav>
            <Link
              to="/"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "600",
                marginRight: "16px",
              }}
            >
              Главная
            </Link>
            <Link
              to="/theatres"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "600",
                marginRight: "16px",
              }}
            >
              Театры
            </Link>
            <Link
              to="/performances"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              Постановки
            </Link>
          </nav>
        </div>

        {/* Кнопки вход/выход */}
        <div>
          {authorized ? (
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "white",
                color: "#8e24aa",
                border: "none",
                borderRadius: "6px",
                padding: "8px 16px",
                fontWeight: "600",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Выйти
            </button>
          ) : (
            <Link to="/login">
              <button
                style={{
                  backgroundColor: "white",
                  color: "#8e24aa",
                  border: "none",
                  borderRadius: "6px",
                  padding: "8px 16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Войти
              </button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}