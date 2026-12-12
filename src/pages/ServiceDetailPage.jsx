import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function ServiceDetailPage({ services, onSelectService }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const service = services.find((item) => item.id === id) || services[0];

  const handleBookClick = () => {
    onSelectService(service);
    navigate("/reserver");
  };

  return (
    <main
      style={{
        maxWidth: "1120px",
        margin: "0 auto",
        padding: "36px 24px 64px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          fontSize: "13px",
          color: "#666666",
          marginBottom: "28px",
          display: "flex",
          gap: "8px",
          alignItems: "center",
        }}
      >
        <Link to="/" style={{ textDecoration: "none", color: "#666666" }}>
          Accueil
        </Link>
        <span>/</span>
        <Link to="/" style={{ textDecoration: "none", color: "#666666" }}>
          Services
        </Link>
        <span>/</span>
        <span style={{ color: "#222222" }}>{service.title}</span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "44px",
          alignItems: "start",
        }}
      >
        <img
          src={service.image}
          alt={service.title}
          style={{
            width: "100%",
            height: "360px",
            objectFit: "cover",
            display: "block",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <h1
            style={{
              fontSize: "32px",
              fontWeight: "700",
              color: "#111111",
              margin: 0,
            }}
          >
            {service.title}
          </h1>

          <p
            style={{
              fontSize: "16px",
              color: "#444444",
              margin: 0,
              paddingBottom: "14px",
              borderBottom: "1px solid #e5e5e5",
            }}
          >
            {service.detailPriceLabel}
          </p>

          <p
            style={{
              fontSize: "14px",
              color: "#333333",
              lineHeight: "1.6",
              margin: "4px 0 10px 0",
            }}
          >
            {service.description}
          </p>

          <h2
            style={{
              fontSize: "14px",
              fontWeight: "700",
              color: "#1a1a1a",
              margin: "4px 0",
            }}
          >
            Ce qui est inclus
          </h2>

          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: "0 0 16px 0",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            {service.includes.map((item) => (
              <li
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "13px",
                  color: "#444444",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    backgroundColor: "#b8b8b8",
                    display: "inline-block",
                  }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={handleBookClick}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => {
              setHovered(false);
              setPressed(false);
            }}
            onMouseDown={() => setPressed(true)}
            onMouseUp={() => setPressed(false)}
            style={{
              width: "100%",
              padding: "14px 20px",
              backgroundColor: hovered ? "#1d4ed8" : "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: pressed
                ? "0 1px 3px rgba(37, 99, 235, 0.25)"
                : hovered
                ? "0 6px 14px rgba(37, 99, 235, 0.30)"
                : "0 3px 8px rgba(37, 99, 235, 0.20)",
              transform: pressed
                ? "translateY(1px)"
                : hovered
                ? "translateY(-1px)"
                : "translateY(0)",
              transition: "all 0.16s ease",
            }}
          >
            Prendre rendez-vous
          </button>
        </div>
      </div>
    </main>
  );
}