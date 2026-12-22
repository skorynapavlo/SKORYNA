import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider } from "@/i18n/I18nProvider";
import type { Locale } from "@/i18n/translations";
import Index from "./pages/Index";
import RootRedirect from "./pages/RootRedirect";

const Localized = ({ locale }: { locale: Locale }) => (
  <I18nProvider locale={locale}>
    <Index />
  </I18nProvider>
);

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/uk" element={<Localized locale="uk" />} />
        <Route path="/en" element={<Localized locale="en" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
);

export default App;
