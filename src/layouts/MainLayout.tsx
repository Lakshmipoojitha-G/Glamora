
import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import InteractiveButterfly from "../components/magic/InteractiveButterfly";
import InteractiveFlower from "../components/magic/InteractiveFlower";
import AuthModal from "../auth/AuthModal";

export default function MainLayout() {
  return (
    <div className="glamora-app">
      <InteractiveButterfly />
      <InteractiveFlower />

      <Navbar />

      <Outlet />

      <Footer />
      <AuthModal />
    </div>
  );
}
