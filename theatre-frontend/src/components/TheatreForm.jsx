import { useState, useEffect } from "react";
import { createTheatre, updateTheatre, deleteTheatre } from "../api/theatreApi";
import { isAuthorized } from "../utils/auth";

export default function TheatreForm({ theatre = null, onCreated, onUpdated, onDeleted }) {
  const authorized = isAuthorized();
  if (!authorized) return null;

  const isEdit = Boolean(theatre);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (theatre) {
      setName(theatre.name || "");
      setAddress(theatre.address || "");
    } else {
      setName("");
      setAddress("");
    }
  }, [theatre]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !address.trim()) {
      alert("Заполните все поля");
      return;
    }

    try {
      if (isEdit) {
        await updateTheatre(theatre.id, { name, address });
        alert("Театр обновлён");
        onUpdated?.();
      } else {
        await createTheatre({ name, address });
        alert("Театр создан");
        onCreated?.();
      }
    } catch (err) {
      console.error("Ошибка сохранения:", err.response?.data || err.message);
      alert("Не удалось сохранить театр");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Удалить театр? Это действие нельзя отменить.")) return;
    try {
      await deleteTheatre(theatre.id);
      alert("Театр удалён");
      onDeleted?.();
    } catch (err) {
      console.error("Ошибка удаления:", err.response?.data || err.message);
      alert("Не удалось удалить театр");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: "16px" }}>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: "600" }}>
          Название
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
          required
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: "600" }}>
          Адрес
        </label>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="input"
          required
        />
      </div>

      <div className="flex gap-8">
        <button type="submit" className="btn">
          {isEdit ? "Сохранить" : "Создать"}
        </button>

        {isEdit && (
          <button
            type="button"
            onClick={handleDelete}
            className="btn btn--danger"
          >
            Удалить
          </button>
        )}
      </div>
    </form>
  );
}