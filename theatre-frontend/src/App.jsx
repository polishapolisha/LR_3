import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LoginPage from "./pages/LoginPage";
import TheatresPage from "./pages/TheatresPage";
import PerformancesPage from "./pages/PerformancesPage";
import HomePage from "./pages/HomePage";
import './styles/global.css';

function App() {
  const [authorized, setAuthorized] = useState(
    Boolean(localStorage.getItem("token"))
  );

  return (
    <BrowserRouter>
      <Header authorized={authorized} setAuthorized={setAuthorized} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage setAuthorized={setAuthorized} />} />
        <Route path="/theatres" element={<TheatresPage authorized={authorized} />} />
        <Route path="/performances" element={<PerformancesPage authorized={authorized} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
