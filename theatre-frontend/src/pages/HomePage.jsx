import { Link } from "react-router-dom";
import { isAuthorized } from "../utils/auth";

export default function HomePage() {
  const authorized = isAuthorized();

  return (
    <div className="container" style={{ paddingTop: "40px", paddingBottom: "40px" }}>
      <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
        <h1>Добро пожаловать в Theatre App </h1>
        <p style={{ fontSize: "16px", color: "#666", marginBottom: "24px" }}>
          Здесь вы можете просматривать театры и спектакли.
          {authorized
            ? " Вы вошли в систему."
            : " Для редактирования и создания необходимо войти."}
        </p>

        {!authorized && (
          <Link to="/login">
            <button className="btn">Войти</button>
          </Link>
        )}
      </div>
    </div>
  );
}