import { Link } from "react-router-dom";
import iconeImg from "../images/icone.jpeg";

export default function Header({ onResetSearch }) {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 48px",
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e2e8f0",
        flexWrap: "wrap",
        gap: "16px",
      }}
    >
      <Link
        to="/"
        onClick={onResetSearch}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          textDecoration: "none",
          color: "#0f172a",
          fontWeight: "700",
          fontSize: "20px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <img
          src={iconeImg}
          alt="Logo DomiClick"
          style={{
            width: "34px",
            height: "34px",
            objectFit: "cover",
            borderRadius: "8px",
            display: "block",
          }}
        />
        <span>DomiClick</span>
      </Link>

      <nav style={{ display: "flex", gap: "28px", alignItems: "center" }}>
        <Link
          to="/"
          onClick={onResetSearch}
          style={{
            textDecoration: "none",
            color: "#334155",
            fontSize: "14px",
            fontFamily: "Arial, sans-serif",
          }}
        >
          Accueil
        </Link>
        <Link
          to="/"
          onClick={onResetSearch}
          style={{
            textDecoration: "none",
            color: "#334155",
            fontSize: "14px",
            fontFamily: "Arial, sans-serif",
          }}
        >
          Services
        </Link>
        <Link
          to="/confirmation"
          style={{
            textDecoration: "none",
            color: "#334155",
            fontSize: "14px",
            fontFamily: "Arial, sans-serif",
          }}
        >
          Aide
        </Link>
      </nav>
    </header>
  );
}