import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import WhatsAppFloat from "../components/common/WhatsAppFloat";
import ErrorBoundary from "../components/common/ErrorBoundary";
import badgeLogo from "../assets/ts-logo-badge.png";

function OutletLoader() {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center px-6 bg-white">
      <div className="relative w-16 h-16 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-[3px] border-[#E9E5FF] border-t-[#6D28D9] animate-spin" />
        <img src={badgeLogo} alt="TS Advertising" className="w-8 h-8 object-contain" />
      </div>
    </div>
  );
}

export default function PublicLayout() {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E1B3A]">
      <Navbar />
      <main className="flex-1 pt-[72px]">
        <ErrorBoundary resetKey={pathname}>
          <Suspense fallback={<OutletLoader />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
