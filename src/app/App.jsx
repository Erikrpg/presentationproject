import AppRoutes from "../routes/AppRoutes";
import { ThemeProvider } from "./ThemeContext";
import ScrollToTop from "../components/ScrollToTop";

export default function App() {
  return (
    <ThemeProvider>
      <AppRoutes />
      <ScrollToTop />
    </ThemeProvider>
  );
}
