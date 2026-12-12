import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeServicesPage from "./pages/HomeServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import BookingFormPage from "./pages/BookingFormPage";
import ConfirmationPage from "./pages/ConfirmationPage";

import menageImg from "./images/MenageADomicile.jpeg";
import plomberieImg from "./images/Plomberie.jpeg";
import electriciteImg from "./images/Electrecite.jpeg";
import jardinageImg from "./images/Jardinage.jpeg";

export default function App() {
  const [services] = useState([
    {
      id: "menage-a-domicile",
      title: "Ménage à domicile",
      priceLabel: "À partir de 25 € / h",
      detailPriceLabel: "À partir de 25 € / heure",
      image: menageImg,
      description:
        "Un intérieur propre et agréable, sans effort. Réservez un professionnel pour un entretien régulier ou un grand nettoyage, selon vos besoins.",
      includes: [
        "Nettoyage des pièces de vie",
        "Produits et matériel adaptés",
        "Horaires flexibles",
      ],
    },
    {
      id: "plomberie",
      title: "Plomberie",
      priceLabel: "À partir de 45 €",
      detailPriceLabel: "À partir de 45 € / intervention",
      image: plomberieImg,
      description:
        "Réparation de fuites, remplacement de robinetterie et dépannage rapide par un plombier qualifié pour votre domicile.",
      includes: [
        "Diagnostic et réparation de fuite",
        "Pose et vérification de robinetterie",
        "Intervention rapide et soignée",
      ],
    },
    {
      id: "electricite",
      title: "Électricité",
      priceLabel: "À partir de 40 €",
      detailPriceLabel: "À partir de 40 € / intervention",
      image: electriciteImg,
      description:
        "Installation de prises, luminaires et résolution de pannes électriques en toute sécurité avec un professionnel.",
      includes: [
        "Recherche et réparation de panne",
        "Pose de prises et éclairages",
        "Contrôle de sécurité de base",
      ],
    },
    {
      id: "jardinage",
      title: "Jardinage",
      priceLabel: "À partir de 30 € / h",
      detailPriceLabel: "À partir de 30 € / heure",
      image: jardinageImg,
      description:
        "Entretien des espaces verts, tonte, taille et nettoyage extérieur pour garder votre jardin propre toute l'année.",
      includes: [
        "Tonte et taille des végétaux",
        "Désherbage et entretien courant",
        "Évacuation des déchets verts",
      ],
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedService, setSelectedService] = useState(services[0]);
  const [lastBooking, setLastBooking] = useState(null);

  const handleResetSearch = () => {
    setSearchQuery("");
  };

  return (
    <BrowserRouter>
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#ffffff",
        }}
      >
        <Header onResetSearch={handleResetSearch} />

        <div style={{ flex: 1 }}>
          <Routes>
            <Route
              path="/"
              element={
                <HomeServicesPage
                  services={services}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  onSelectService={setSelectedService}
                />
              }
            />
            <Route
              path="/service/:id"
              element={
                <ServiceDetailPage
                  services={services}
                  onSelectService={setSelectedService}
                />
              }
            />
            <Route
              path="/reserver"
              element={
                <BookingFormPage
                  selectedService={selectedService}
                  onConfirmBooking={setLastBooking}
                />
              }
            />
            <Route
              path="/confirmation"
              element={<ConfirmationPage booking={lastBooking} />}
            />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}