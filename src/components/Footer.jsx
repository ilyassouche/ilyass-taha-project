import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 48px",
        backgroundColor: "#ffffff",
        borderTop: "1px solid #e5e5e5",
        color: "#555555",
        fontSize: "13px",
        flexWrap: "wrap",
        gap: "12px",
      }}
    >
      <div>DomiClick · Services à domicile</div>
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ textDecoration: "none", color: "#555555" }}>
          À propos
        </Link>
        <Link to="/" style={{ textDecoration: "none", color: "#555555" }}>
          Contact
        </Link>
        <Link to="/" style={{ textDecoration: "none", color: "#555555" }}>
          Mentions légales
        </Link>
      </div>
    </footer>
  );
}