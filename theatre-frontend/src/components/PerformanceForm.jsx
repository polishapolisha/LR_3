import { useState, useEffect } from "react";
import { isAuthorized } from "../utils/auth";

// Преобразуем ISO → datetime-local
const toLocalInputValue = (isoString) => {
  if (!isoString) return "";
  const d = new Date(isoString);
  const pad = (n) => n.toString().padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

// Преобразуем datetime-local → ISO (без секунд)
const toISOString = (localValue) => {
  if (!localValue) return "";
  const d = new Date(localValue);
  return d.toISOString(); // API принимает ISO
};

export default function PerformanceForm({
  theatres = [],
  performance = null,
  onCreated,
  onUpdated
}) {
  if (!isAuthorized()) return null;

  const isEdit = Boolean(performance);

  // Все поля формы
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [genre, setGenre] = useState("");
  const [theatreId, setTheatreId] = useState("");
  const [contact, setContact] = useState("");
  const [startTime, setStartTime] = useState("");
  const [durationMinutes, setDurationMinutes] = useState(60);

  // Загрузка данных при редактировании
  useEffect(() => {
    if (performance) {
      setTitle(performance.title || "");
      setDescription(performance.description || "");
      setGenre(performance.genre || "");
      setTheatreId(performance.theatreId || "");
      setContact(performance.contact || "");
      setStartTime(toLocalInputValue(performance.startTime));
      setDurationMinutes(performance.durationMinutes || 60);
    } else {
      // Сброс при создании
      setTitle("");
      setDescription("");
      setGenre("");
      setTheatreId("");
      setContact("");
      setStartTime("");
      setDurationMinutes(60);
    }
  }, [performance]);

  // Создание
  const handleCreate = async (e) => {
    e.preventDefault();

    if (!theatreId) {
      alert("Выберите театр");
      return;
    }

    try {
      const newPerformance = {
        title,
        description,
        genre,
        theatreId,
        contact,
        startTime: toISOString(startTime), // ✅ преобразуем в ISO
        durationMinutes: Number(durationMinutes)
      };

      const response = await fetch("http://localhost:5000/api/performances", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(newPerformance)
      });

      if (!response.ok) throw new Error(await response.text());

      alert("Спектакль создан");
      onCreated?.();
    } catch (err) {
      console.error("Ошибка создания:", err);
      alert(err.message || "Ошибка создания спектакля");
    }
  };

  // Полное обновление (редактирование)
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!theatreId) {
      alert("Выберите театр");
      return;
    }

    try {
      const updatedPerformance = {
        title,
        description,
        genre,
        theatreId,
        contact,
        startTime: toISOString(startTime),
        durationMinutes: Number(durationMinutes)
      };

      const response = await fetch(`http://localhost:5000/api/performances/${performance.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(updatedPerformance)
      });

      if (!response.ok) throw new Error(await response.text());

      alert("Спектакль обновлён");
      onUpdated?.();
    } catch (err) {
      console.error("Ошибка обновления:", err);
      alert(err.message || "Ошибка обновления спектакля");
    }
  };

  return (
    <form
      onSubmit={isEdit ? handleUpdate : handleCreate}
      style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "4px" }}
    >
      <h3>{isEdit ? "Редактировать спектакль" : "Создать спектакль"}</h3>

      <div style={{ marginBottom: "10px" }}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Название"
          style={{ width: "100%", padding: "6px" }}
          required
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <input
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Описание"
          style={{ width: "100%", padding: "6px" }}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <input
          value={genre}
          onChange={e => setGenre(e.target.value)}
          placeholder="Жанр"
          style={{ width: "100%", padding: "6px" }}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <select
          value={theatreId}
          onChange={e => setTheatreId(e.target.value)}
          style={{ width: "100%", padding: "6px" }}
          required
        >
          <option value="">Выберите театр</option>
          {theatres.map(t => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: "10px" }}>
        <input
          value={contact}
          onChange={e => setContact(e.target.value)}
          placeholder="Контакты"
          style={{ width: "100%", padding: "6px" }}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label style={{ display: "block", marginBottom: "4px" }}>Дата и время</label>
        <input
          type="datetime-local"
          value={startTime}
          onChange={e => setStartTime(e.target.value)}
          style={{ width: "100%", padding: "6px" }}
          required
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label style={{ display: "block", marginBottom: "4px" }}>Длительность (минуты)</label>
        <input
          type="number"
          value={durationMinutes}
          onChange={e => setDurationMinutes(e.target.value)}
          min="10"
          style={{ width: "100%", padding: "6px" }}
          required
        />
      </div>

      <button type="submit" style={{ marginRight: "8px" }}>
        {isEdit ? "Сохранить" : "Создать"}
      </button>
      {isEdit && (
        <button
          type="button"
          onClick={() => onUpdated?.()} // закрыть форму
          style={{ backgroundColor: "#ccc" }}
        >
          Отмена
        </button>
      )}
    </form>
  );
}