import { Navigate, useLocation } from "react-router-dom";
import type { Locale } from "@/i18n/translations";

const detectLocale = (): Locale => {
  try {
    const saved = localStorage.getItem("locale");
    if (saved === "uk" || saved === "en") return saved;
  } catch {
    /* ignore */
  }
  const lang = (navigator.language || "").toLowerCase();
  return lang.startsWith("uk") || lang.startsWith("ru") ? "uk" : "en";
};

/** "/" sends visitors to /uk or /en: saved choice first, then the browser language. */
const RootRedirect = () => {
  const { hash } = useLocation();
  return <Navigate to={{ pathname: `/${detectLocale()}`, hash }} replace />;
};

export default RootRedirect;
