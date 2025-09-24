import { useState } from "react";
import { LoginPage } from "./components/LoginPage";
import { RegisterPage } from "./components/RegisterPage";
import { LandingPage } from "./components/LandingPage";
import { AboutPage } from "./components/AboutPage";
import { ReportsPage } from "./components/ReportsPage";
import { ContactPage } from "./components/ContactPage";
import { AdminDashboard } from "./components/AdminDashboard";
import { NgoDashboard } from "./components/NgoDashboard";
import { BuyerDashboard } from "./components/BuyerDashboard";
import { VerifierDashboard } from "./components/VerifierDashboard";
import { InfoCardsDemo } from "./components/InfoCardsDemo";

export type PageType = "landing" | "login" | "register" | "about" | "reports" | "contact" | "admin-dashboard" | "ngo-dashboard" | "buyer-dashboard" | "verifier-dashboard" | "info-cards";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("landing");

  const renderPage = () => {
    switch (currentPage) {
      case "landing":
        return <LandingPage onNavigate={setCurrentPage} />;
      case "login":
        return <LoginPage onNavigate={setCurrentPage} />;
      case "register":
        return <RegisterPage onNavigate={setCurrentPage} />;
      case "about":
        return <AboutPage onNavigate={setCurrentPage} />;
      case "reports":
        return <ReportsPage onNavigate={setCurrentPage} />;
      case "contact":
        return <ContactPage onNavigate={setCurrentPage} />;
      case "admin-dashboard":
        return <AdminDashboard onNavigate={setCurrentPage} />;
      case "ngo-dashboard":
        return <NgoDashboard onNavigate={setCurrentPage} />;
      case "buyer-dashboard":
        return <BuyerDashboard onNavigate={setCurrentPage} />;
      case "verifier-dashboard":
        return <VerifierDashboard onNavigate={setCurrentPage} />;
      case "info-cards":
        return <InfoCardsDemo onNavigate={setCurrentPage} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return <div className="min-h-screen">{renderPage()}</div>;
}