import { useState } from "react";
import { isAuthorized } from "../utils/auth";
import { deletePerformance, updatePerformanceTime, updateRegisteredCount } from "../api/performanceApi";

function PerformanceCard({ performance, onAction }) {
  // ✅ Защита от undefined
  if (!performance) return null;

  const authorized = isAuthorized();

  // Состояния для редактирования времени и количества
  const [editTime, setEditTime] = useState("");
  const [isEditingTime, setIsEditingTime] = useState(false);
  const [editCount, setEditCount] = useState(performance.registeredCount || 0);
  const [isEditingCount, setIsEditingCount] = useState(false);

  // Форматирование даты
  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    const date = new Date(dateStr);
    return date.toLocaleString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  // ✅ Удаление через prompt
  const handleDelete = async () => {
    const input = prompt(`Для удаления спектакля "${performance.title}" введите его ID:`, "");
    if (input !== String(performance.id)) {
      alert("ID не совпадает!");
      return;
    }
    try {
      await deletePerformance(performance.id);
      alert("Спектакль удалён");
      onAction();
    } catch (err) {
      console.error("Ошибка удаления:", err);
      alert("Не удалось удалить спектакль");
    }
  };

  // --- Редактирование времени ---
  const startEditTime = () => {
    const d = new Date(performance.startTime);
    const pad = (n) => n.toString().padStart(2, "0");
    const local = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    setEditTime(local);
    setIsEditingTime(true);
  };

  const saveTime = async () => {
    let isoTime = editTime;
    if (isoTime.length === 16) {
      isoTime += ":00";
    }
    try {
      await updatePerformanceTime(performance.id, isoTime);
      alert("Время обновлено");
      setIsEditingTime(false);
      onAction();
    } catch (err) {
      console.error("Ошибка времени:", err);
      alert("Не удалось обновить время");
    }
  };

  // --- Редактирование количества ---
  const saveCount = async () => {
    try {
      await updateRegisteredCount(performance.id, Number(editCount));
      alert("Количество обновлено");
      setIsEditingCount(false);
      onAction();
    } catch (err) {
      console.error("Ошибка количества:", err);
      alert("Не удалось обновить количество");
    }
  };

  return (
    <div className="card">
      <h3>{performance.title}</h3>
      <p><b>Театр:</b> {performance.theatreName || "—"}</p>
      <p><b>Описание:</b> {performance.description || "—"}</p>
      <p><b>Жанр:</b> {performance.genre || "—"}</p>
      <p><b>Дата:</b> {formatDate(performance.startTime)}</p>
      <p><b>Зрители:</b> {performance.registeredCount || 0}</p>
      <p><b>Контактное лицо:</b> {performance.contact || 0}</p>

      {authorized && (
        <div className="flex gap-8" style={{ marginTop: "10px" }}>
          {/* 🕒 Время */}
          {isEditingTime ? (
            <>
              <input
                type="datetime-local"
                value={editTime}
                onChange={(e) => setEditTime(e.target.value)}
                className="input"
                style={{ fontSize: "14px", padding: "4px" }}
              />
              <button onClick={saveTime} style={{ fontSize: "14px" }}>✅</button>
              <button onClick={() => setIsEditingTime(false)} style={{ fontSize: "14px" }}>✖️</button>
            </>
          ) : (
            <button onClick={startEditTime} style={{ fontSize: "14px" }}>Время</button>
          )}

          {/* 👥 Количество */}
          {isEditingCount ? (
            <>
              <input
                type="number"
                value={editCount}
                onChange={(e) => setEditCount(e.target.value)}
                min="0"
                className="input"
                style={{ fontSize: "14px", padding: "4px", width: "70px" }}
              />
              <button onClick={saveCount} style={{ fontSize: "14px" }}>✅</button>
              <button onClick={() => setIsEditingCount(false)} style={{ fontSize: "14px" }}>✖️</button>
            </>
          ) : (
            <button onClick={() => setIsEditingCount(true)} style={{ fontSize: "14px" }}>Зрители</button>
          )}

          {/* 🗑 Удаление */}
          <button
            onClick={handleDelete}
            style={{ fontSize: "14px", backgroundColor: "#d32f2f", color: "white" }}
          >
            Удалить
          </button>
        </div>
      )}
    </div>
  );
}

export default PerformanceCard;