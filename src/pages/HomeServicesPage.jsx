import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HomeServicesPage({
  services,
  searchQuery,
  setSearchQuery,
  onSelectService,
}) {
  const navigate = useNavigate();
  const [hoveredBtn, setHoveredBtn] = useState(null);
  const [pressedBtn, setPressedBtn] = useState(null);

  const filteredServices = services.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  const handleViewService = (service) => {
    onSelectService(service);
    navigate(`/service/${service.id}`);
  };

  return (
    <main
      style={{
        maxWidth: "1120px",
        margin: "0 auto",
        padding: "44px 24px 64px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "40px",
          lineHeight: "1.15",
          fontWeight: "700",
          color: "#111111",
          margin: "0 0 12px 0",
        }}
      >
        Les services à domicile,
        <br />
        simplement.
      </h1>

      <p
        style={{
          fontSize: "15px",
          color: "#444444",
          margin: "0 0 28px 0",
        }}
      >
        Des professionnels de confiance pour vous accompagner au quotidien.
      </p>

      <form
        onSubmit={handleSearchSubmit}
        style={{
          display: "flex",
          width: "100%",
          marginBottom: "44px",
          border: "1px solid #d4d4d4",
          backgroundColor: "#ffffff",
          padding: "6px",
          gap: "8px",
        }}
      >
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Quel service recherchez-vous ?"
          style={{
            flex: 1,
            padding: "10px 14px",
            border: "none",
            outline: "none",
            fontSize: "14px",
            color: "#222222",
            backgroundColor: "transparent",
          }}
        />
        <button
          type="submit"
          onMouseEnter={() => setHoveredBtn("search")}
          onMouseLeave={() => {
            setHoveredBtn(null);
            setPressedBtn(null);
          }}
          onMouseDown={() => setPressedBtn("search")}
          onMouseUp={() => setPressedBtn(null)}
          style={{
            padding: "10px 22px",
            backgroundColor: hoveredBtn === "search" ? "#1d4ed8" : "#2563eb",
            color: "#ffffff",
            border: "none",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow:
              pressedBtn === "search"
                ? "0 1px 3px rgba(37, 99, 235, 0.25)"
                : hoveredBtn === "search"
                ? "0 6px 14px rgba(37, 99, 235, 0.30)"
                : "0 3px 8px rgba(37, 99, 235, 0.20)",
            transform:
              pressedBtn === "search"
                ? "translateY(1px)"
                : hoveredBtn === "search"
                ? "translateY(-1px)"
                : "translateY(0)",
            transition: "all 0.16s ease",
          }}
        >
          Rechercher
        </button>
      </form>

      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "12px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <h2
          style={{
            fontSize: "22px",
            fontWeight: "700",
            color: "#111111",
            margin: 0,
          }}
        >
          Nos services
        </h2>
        <span style={{ fontSize: "13px", color: "#555555" }}>
          {filteredServices.length} prestations disponibles
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "18px",
        }}
      >
        {filteredServices.map((service) => {
          const isHovered = hoveredBtn === service.id;
          const isPressed = pressedBtn === service.id;

          return (
            <div
              key={service.id}
              style={{
                border: "1px solid #e2e2e2",
                backgroundColor: "#ffffff",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <img
                src={service.image}
                alt={service.title}
                style={{
                  height: "145px",
                  width: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />

              <div
                style={{
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  flex: 1,
                }}
              >
                <h3
                  style={{
                    fontSize: "15px",
                    fontWeight: "700",
                    color: "#1a1a1a",
                    margin: 0,
                  }}
                >
                  {service.title}
                </h3>

                <p
                  style={{
                    fontSize: "13px",
                    color: "#555555",
                    margin: "0 0 10px 0",
                  }}
                >
                  {service.priceLabel}
                </p>

                <button
                  type="button"
                  onClick={() => handleViewService(service)}
                  onMouseEnter={() => setHoveredBtn(service.id)}
                  onMouseLeave={() => {
                    setHoveredBtn(null);
                    setPressedBtn(null);
                  }}
                  onMouseDown={() => setPressedBtn(service.id)}
                  onMouseUp={() => setPressedBtn(null)}
                  style={{
                    width: "100%",
                    padding: "11px 14px",
                    backgroundColor: isHovered ? "#1d4ed8" : "#2563eb",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontWeight: "600",
                    cursor: "pointer",
                    marginTop: "auto",
                    boxShadow: isPressed
                      ? "0 1px 3px rgba(37, 99, 235, 0.25)"
                      : isHovered
                      ? "0 6px 14px rgba(37, 99, 235, 0.30)"
                      : "0 3px 8px rgba(37, 99, 235, 0.20)",
                    transform: isPressed
                      ? "translateY(1px)"
                      : isHovered
                      ? "translateY(-1px)"
                      : "translateY(0)",
                    transition: "all 0.16s ease",
                  }}
                >
                  Voir le service
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}