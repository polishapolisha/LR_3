import { useState } from "react";
import { isAuthorized } from "../utils/auth";
import { deleteTheatre } from "../api/theatreApi";

function TheatreCard({ theatre, onAction, onEdit }) {
  const authorized = isAuthorized();

  const handleDelete = async () => {
    const input = prompt(`Для удаления театра "${theatre.name}" введите его ID:`, "");
    if (input !== String(theatre.id)) {
      alert("ID не совпадает!");
      return;
    }
    try {
      await deleteTheatre(theatre.id);
      alert("Театр удалён");
      onAction();
    } catch (err) {
      console.error("Ошибка удаления театра:", err);
      alert("Не удалось удалить театр");
    }
  };

  const handleEdit = () => {
    onEdit?.(theatre);
  };

  return (
    <div className="card">
      <h3>{theatre.name}</h3>
      <p><b>Адрес:</b> {theatre.address}</p>

      {authorized && (
        <div className="flex gap-8" style={{ marginTop: "12px" }}>
          <button onClick={handleEdit} className="btn btn--outline">
            Редактировать
          </button>
          <button
            onClick={handleDelete}
            className="btn btn--danger"
          >
            Удалить
          </button>
        </div>
      )}
    </div>
  );
}

export default TheatreCard;