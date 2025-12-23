import { Link } from "react-router-dom";
import { isAuthorized, logout } from "../utils/auth";

export default function Menu() {
  const authorized = isAuthorized();

  return (
    <nav style={{ display: "flex", gap: "15px" }}>
      <Link to="/">Главная</Link>
      <Link to="/theatres">Театры</Link>
      <Link to="/performances">Постановки</Link>
      {authorized ? (
        <button onClick={logout}>Выйти</button>
      ) : (
        <Link to="/login">Войти</Link>
      )}
    </nav>
  );
}
