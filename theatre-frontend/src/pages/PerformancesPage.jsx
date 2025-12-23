import { useState, useEffect } from "react";
import { getPerformances } from "../api/performanceApi";
import { getTheatres } from "../api/theatreApi";
import { isAuthorized } from "../utils/auth";

import Filter from "../components/Filter";
import PerformanceCard from "../components/PerformanceCard";
import PerformanceForm from "../components/PerformanceForm";
import TableView from "../components/TableView";
import CardView from "../components/CardView";

export default function PerformancePage() {
  const authorized = isAuthorized();

  const [performances, setPerformances] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("nearest");
  const [view, setView] = useState("cards");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [p, t] = await Promise.all([getPerformances(), getTheatres()]);
      setPerformances(p || []);
      setTheatres(t || []);
    } catch (err) {
      console.error("Ошибка загрузки:", err);
      alert("Не удалось загрузить данные");
    }
  };

  const isValidDate = (dateStr) => {
    const d = new Date(dateStr);
    return !isNaN(d);
  };

  const filtered = performances.filter(p => {
    const matches = p.title?.toLowerCase().includes(searchTerm.toLowerCase());
    if (dateFilter === "nearest") {
      if (!p.startTime || !isValidDate(p.startTime)) return matches;
      return matches && new Date(p.startTime) >= new Date();
    }
    return matches;
  });

  const sorted = dateFilter === "nearest"
    ? [...filtered].sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
    : filtered;

  const columns = [
    { key: "title", title: "Название" },
    { 
      key: "theatreName", 
      title: "Театр",
      render: (val) => val || "—"
    },
    { 
      key: "genre", 
      title: "Жанр",
      render: (val) => val || "—"
    },
    {
      key: "startTime",
      title: "Дата",
      render: (val) => {
        if (!val) return "—";
        const date = new Date(val);
        return isNaN(date)
          ? "—" 
          : date.toLocaleString("ru-RU", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit"
            });
      }
    },
    { 
      key: "registeredCount", 
      title: "Зрители",
      render: (val) => val || 0
    },
    { 
      key: "contact", 
      title: "Контактное лицо",
      render: (val) => val || "—"
    }
  ];

  return (
    <div className="container" style={{ paddingTop: "20px", paddingBottom: "40px" }}>
      <h2>Постановки</h2>

      {authorized && (
        <div className="card" style={{ marginBottom: "24px" }}>
          <PerformanceForm performance={null} theatres={theatres} onCreated={loadData} />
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

      <Filter onSearch={setSearchTerm} onDateFilter={setDateFilter} showDateFilter={true} />

      {view === "table" ? (
        <div className="card">
          <TableView data={sorted} columns={columns} authorized={authorized} />
        </div>
      ) : (
        <div className="card">
          <CardView
            data={sorted}
            renderItem={(p) => (
              <PerformanceCard key={p.id} performance={p} onAction={loadData} />
            )}
          />
        </div>
      )}
    </div>
  );
}