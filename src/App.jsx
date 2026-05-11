import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import HomePage from "./pages/HomePage";
import FarmClientForm from "./pages/FarmClientForm";
import FactoryForm from "./pages/FactoryForm";

export default function App() {
  const [page, setPage] = useState("home");
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <div className="min-h-screen">
      {page === "home" && <HomePage onNavigate={setPage} />}
      {page === "farm" && <FarmClientForm onBack={() => setPage("home")} />}
      {page === "factory" && <FactoryForm onBack={() => setPage("home")} />}
    </div>
  );
}
