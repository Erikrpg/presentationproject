import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "../components/Layout";
import HomePage from "../features/home/pages/HomePage";
import ContactPage from "../features/contact/pages/ContactPage";
import PartnersPage from "../features/partners/pages/PartnersPage";
import GalleryPage from "../features/gallery/pages/GalleryPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
