import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import WhatsAppFloat from "../components/common/WhatsAppFloat";
import WelcomePopupModal from "../components/common/WelcomePopupModal";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E1B3A]">
      <Navbar />
      <main className="flex-1 pt-[72px]">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
      <WelcomePopupModal />
    </div>
  );
}
