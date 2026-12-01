
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import "./styles/base.css";
import "./styles/navigation.css";
import "./styles/home-and-landing.css";
import "./styles/app-pages.css";
import "./styles/interactive-butterfly.css";
import "./styles/responsive.css";
import "./styles/magic-animations.css";
import { AuthProvider } from "./auth/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
