import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function BookingFormPage({ selectedService, onConfirmBooking }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    desiredDate: "",
    description: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const isFormComplete =
    formData.fullName.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.phone.trim() !== "" &&
    formData.desiredDate.trim() !== "";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim()) {
      setErrorMsg(
        "Veuillez renseigner au moins votre nom complet et votre e-mail."
      );
      return;
    }

    onConfirmBooking({
      serviceName: selectedService.title,
      priceLabel: selectedService.detailPriceLabel,
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      desiredDate: formData.desiredDate.trim() || "à convenir",
      description: formData.description.trim(),
    });

    navigate("/confirmation");
  };

  const buttonBg = isFormComplete
    ? hovered
      ? "#15803d"
      : "#16a34a"
    : hovered
    ? "#1d4ed8"
    : "#2563eb";

  const buttonShadow = isFormComplete
    ? pressed
      ? "0 2px 6px rgba(22, 163, 74, 0.25)"
      : hovered
      ? "0 8px 20px rgba(22, 163, 74, 0.42)"
      : "0 5px 14px rgba(22, 163, 74, 0.35)"
    : pressed
    ? "0 1px 3px rgba(37, 99, 235, 0.25)"
    : hovered
    ? "0 6px 14px rgba(37, 99, 235, 0.30)"
    : "0 3px 8px rgba(37, 99, 235, 0.20)";

  return (
    <main
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "44px 20px 64px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: "460px",
          backgroundColor: "#ffffff",
          border: "1px solid #e2e2e2",
          padding: "32px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "24px",
              fontWeight: "700",
              color: "#111111",
              margin: "0 0 6px 0",
            }}
          >
            Réserver un service
          </h1>
          <p style={{ fontSize: "13px", color: "#555555", margin: 0 }}>
            {selectedService.title} - {selectedService.detailPriceLabel}
          </p>
        </div>

        {errorMsg && (
          <div
            style={{
              padding: "10px 12px",
              backgroundColor: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#b91c1c",
              fontSize: "13px",
            }}
          >
            {errorMsg}
          </div>
        )}

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            fontSize: "13px",
            color: "#222222",
          }}
        >
          <span>Nom complet</span>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Votre nom"
            style={{
              padding: "11px 12px",
              border: "1px solid #d4d4d4",
              fontSize: "14px",
              color: "#222222",
            }}
          />
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            fontSize: "13px",
            color: "#222222",
          }}
        >
          <span>E-mail</span>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="nom@exemple.fr"
            style={{
              padding: "11px 12px",
              border: "1px solid #d4d4d4",
              fontSize: "14px",
              color: "#222222",
            }}
          />
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            fontSize: "13px",
            color: "#222222",
          }}
        >
          <span>Téléphone</span>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+33 6 00 00 00 00"
            style={{
              padding: "11px 12px",
              border: "1px solid #d4d4d4",
              fontSize: "14px",
              color: "#222222",
            }}
          />
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            fontSize: "13px",
            color: "#222222",
          }}
        >
          <span>Date souhaitée</span>
          <input
            type="text"
            name="desiredDate"
            value={formData.desiredDate}
            onChange={handleChange}
            placeholder="JJ / MM / AAAA"
            style={{
              padding: "11px 12px",
              border: "1px solid #d4d4d4",
              fontSize: "14px",
              color: "#222222",
            }}
          />
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            fontSize: "13px",
            color: "#222222",
          }}
        >
          <span>Description</span>
          <textarea
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            placeholder="Précisez votre besoin..."
            style={{
              padding: "11px 12px",
              border: "1px solid #d4d4d4",
              fontSize: "14px",
              color: "#222222",
              resize: "vertical",
            }}
          />
        </label>

        <button
          type="submit"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => {
            setHovered(false);
            setPressed(false);
          }}
          onMouseDown={() => setPressed(true)}
          onMouseUp={() => setPressed(false)}
          style={{
            width: "100%",
            padding: "13px 16px",
            backgroundColor: buttonBg,
            color: "#ffffff",
            border: "none",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
            marginTop: "4px",
            boxShadow: buttonShadow,
            transform: pressed
              ? "translateY(1px)"
              : hovered
              ? "translateY(-1px)"
              : "translateY(0)",
            transition: "all 0.18s ease",
          }}
        >
          {isFormComplete ? "Confirmer la réservation ✓" : "Confirmer la réservation"}
        </button>

        <p style={{ fontSize: "12px", color: "#666666", margin: 0 }}>
          Vos informations sont utilisées uniquement pour traiter votre demande.
        </p>
      </form>
    </main>
  );
}