import { useNavigate } from "react-router-dom";

export default function ConfirmationPage({ booking }) {
  const navigate = useNavigate();

  const serviceLabel = booking?.serviceName || "Ménage à domicile";
  const dateLabel = booking?.desiredDate || "à convenir";

  return (
    <main
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "56px 20px 72px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          backgroundColor: "#ffffff",
          border: "1px solid #e2e2e2",
          padding: "40px 32px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "16px",
        }}
      >
        <div
          style={{
            width: "44px",
            height: "44px",
            backgroundColor: "#e2e2e2",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
            color: "#1a1a1a",
          }}
        >
          ✓
        </div>

        <h1
          style={{
            fontSize: "24px",
            fontWeight: "700",
            color: "#111111",
            margin: 0,
          }}
        >
          Votre demande est envoyée
        </h1>

        <p
          style={{
            fontSize: "14px",
            color: "#444444",
            margin: 0,
            lineHeight: "1.5",
          }}
        >
          Merci ! Votre demande de réservation a bien été prise en compte.
        </p>

        <div
          style={{
            width: "100%",
            backgroundColor: "#f3f3f3",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            fontSize: "13px",
            color: "#333333",
          }}
        >
          <div
            style={{
              fontSize: "11px",
              fontWeight: "700",
              letterSpacing: "0.04em",
              color: "#222222",
              marginBottom: "4px",
            }}
          >
            RÉCAPITULATIF
          </div>
          <div>Service : {serviceLabel}</div>
          <div>Date : {dateLabel}</div>
          <div>Confirmation : envoyée par e-mail</div>
        </div>

        <button
          type="button"
          onClick={() => navigate("/")}
          style={{
            width: "100%",
            padding: "13px 16px",
            backgroundColor: "#bdbdbd",
            color: "#1a1a1a",
            border: "none",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          Retour à l&apos;accueil
        </button>

        <p style={{ fontSize: "12px", color: "#666666", margin: 0 }}>
          Besoin d&apos;aide ? Contactez notre équipe.
        </p>
      </div>
    </main>
  );
}