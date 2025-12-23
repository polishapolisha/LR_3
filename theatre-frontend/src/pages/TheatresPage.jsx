import { useEffect, useState } from "react";
import { getTheatres, deleteTheatre, createTheatre } from "../api/theatreApi";
import { isAuthorized } from "../utils/auth";

import Filter from "../components/Filter";
import TheatreCard from "../components/TheatreCard";
import TableView from "../components/TableView";
import CardView from "../components/CardView";
import TheatreForm from "../components/TheatreForm";

export default function TheatrePage() {
  const authorized = isAuthorized();

  const [theatres, setTheatres] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [view, setView] = useState("table");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [editingTheatre, setEditingTheatre] = useState(null);

  // ✅ Сортировка
  const [sortField, setSortField] = useState("name"); // 'name' или 'popularity'
  const [sortDirection, setSortDirection] = useState("asc"); // 'asc' или 'desc'

  useEffect(() => {
    loadTheatres();
  }, []);

  const loadTheatres = async () => {
    try {
      const data = await getTheatres();
      setTheatres(data || []);
    } catch (err) {
      console.error("Ошибка загрузки театров:", err);
      alert("Не удалось загрузить список театров");
    }
  };

  const handleCreate = async () => {
    if (!name.trim() || !address.trim()) {
      alert("Заполните все поля");
      return;
    }
    try {
      await createTheatre({ name, address });
      setName("");
      setAddress("");
      loadTheatres();
    } catch (err) {
      console.error("Ошибка создания театра:", err);
      alert("Не удалось создать театр");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Вы уверены, что хотите удалить театр?")) return;
    try {
      await deleteTheatre(id);
      loadTheatres();
      if (editingTheatre?.id === id) setEditingTheatre(null);
    } catch (err) {
      console.error("Ошибка удаления театра:", err);
      alert("Не удалось удалить театр");
    }
  };

  // ✅ Функция сортировки
  const sortTheatres = (theatres, field, direction) => {
    return [...theatres].sort((a, b) => {
      let valA = a[field];
      let valB = b[field];

      if (field === "popularity") {
        valA = Number(valA) || 0;
        valB = Number(valB) || 0;
        return direction === "asc" ? valA - valB : valB - valA;
      }

      valA = String(valA).toLowerCase();
      valB = String(valB).toLowerCase();
      if (valA < valB) return direction === "asc" ? -1 : 1;
      if (valA > valB) return direction === "asc" ? 1 : -1;
      return 0;
    });
  };

  const filtered = theatres.filter(t =>
    t.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Применяем сортировку
  const sortedTheatres = sortTheatres(filtered, sortField, sortDirection);

  const columns = [
    { key: "name", title: "Название" },
    { key: "address", title: "Адрес" },
    { key: "popularity", title: "Популярность" }
  ];

  return (
    <div className="container" style={{ paddingTop: "20px", paddingBottom: "40px" }}>
      <h2>Театры</h2>

      {authorized && !editingTheatre && (
        <div className="card" style={{ marginBottom: "24px" }}>
          <h3>Создать театр</h3>
          <div style={{ marginTop: "12px" }}>
            <input
              placeholder="Название"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input"
              style={{ marginBottom: "12px" }}
            />
            <input
              placeholder="Адрес"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="input"
              style={{ marginBottom: "16px" }}
            />
            <button onClick={handleCreate} className="btn">
              Создать
            </button>
          </div>
        </div>
      )}

      {authorized && editingTheatre && (
        <div className="card" style={{ marginBottom: "24px" }}>
          <TheatreForm
            theatre={editingTheatre}
            onUpdated={() => {
              setEditingTheatre(null);
              loadTheatres();
            }}
            onDeleted={() => {
              setEditingTheatre(null);
              loadTheatres();
            }}
          />
        </div>
      )}

      <div className="flex gap-8 mb-16">
        <button
          onClick={() => setView("table")}
          className={`btn ${view === "table" ? "" : "btn--outline"}`}
        >
          Таблица
        </button>
        <button
          onClick={() => setView("cards")}
          className={`btn ${view === "cards" ? "" : "btn--outline"}`}
        >
          Карточки
        </button>
      </div>

      <Filter onSearch={setSearchTerm} />

      {/* ✅ Кнопки сортировки — только в режиме таблицы */}
      {view === "table" && (
        <div className="mb-16">
          <strong>Сортировка:</strong>
          <button
            className={`btn ${sortField === "name" ? "" : "btn--outline"}`}
            onClick={() => {
              if (sortField === "name") {
                setSortDirection(sortDirection === "asc" ? "desc" : "asc");
              } else {
                setSortField("name");
                setSortDirection("asc");
              }
            }}
            style={{ marginLeft: "8px" }}
          >
            По названию {sortField === "name" && (sortDirection === "asc" ? "↑" : "↓")}
          </button>
          <button
            className={`btn ${sortField === "popularity" ? "" : "btn--outline"}`}
            onClick={() => {
              if (sortField === "popularity") {
                setSortDirection(sortDirection === "asc" ? "desc" : "asc");
              } else {
                setSortField("popularity");
                setSortDirection("desc"); // по убыванию по умолчанию
              }
            }}
            style={{ marginLeft: "8px" }}
          >
            По популярности {sortField === "popularity" && (sortDirection === "desc" ? "↓" : "↑")}
          </button>
        </div>
      )}

      {view === "table" ? (
        <div className="card">
          <TableView
            data={sortedTheatres} // ✅ используем отсортированные данные
            columns={columns}
            authorized={authorized}
            onDelete={handleDelete}
            onEdit={setEditingTheatre}
          />
        </div>
      ) : (
        <CardView
          data={filtered} // в карточках сортировка не обязательна, но можно заменить на sortedTheatres
          renderItem={(theatre) => (
            <TheatreCard
              key={theatre.id}
              theatre={theatre}
              onDeleted={() => handleDelete(theatre.id)}
              onEdit={setEditingTheatre}
            />
          )}
        />
      )}
    </div>
  );
}