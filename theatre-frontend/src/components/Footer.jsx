// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer style={{ textAlign: "center", padding: "20px 0", marginTop: "40px", borderTop: "1px solid #ddd" }}>
      © {new Date().getFullYear()} Студенческие театры
    </footer>
  );
}