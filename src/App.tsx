import { useState, useEffect } from "react";
import { Authenticated, Unauthenticated, useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { Navigation } from "./components/Navigation";
import { Home } from "./pages/Home";
import { VillasForSale } from "./pages/VillasForSale";
import { VillasForRent } from "./pages/VillasForRent";
import { Analysis } from "./pages/Analysis";
import { Contact } from "./pages/Contact";
import { Footer } from "./components/Footer";

type Page = "home" | "sale" | "rent" | "analysis" | "contact";

const pageTitle: Record<Page, string> = {
  home: "LuxVilla - Premium Villa Rentals & Sales",
  sale: "Villas for Sale - LuxVilla",
  rent: "Villas for Rent - LuxVilla", 
  analysis: "Market Analysis - LuxVilla",
  contact: "Contact Us - LuxVilla"
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const seedVillas = useMutation(api.villas.seedVillas);
  const villas = useQuery(api.villas.list, {});

  // Update document title when page changes
  useEffect(() => {
    document.title = pageTitle[currentPage];
  }, [currentPage]);

  // Seed data on first load if no villas exist
  useEffect(() => {
    if (villas !== undefined && villas.length === 0) {
      seedVillas();
    }
  }, [villas, seedVillas]);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home onNavigate={setCurrentPage} />;
      case "sale":
        return <VillasForSale />;
      case "rent":
        return <VillasForRent />;
      case "analysis":
        return <Analysis />;
      case "contact":
        return <Contact />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <Authenticated>
        <main className="pt-20">
          {renderPage()}
        </main>
        <Footer />
      </Authenticated>

      <Unauthenticated>
        <main className="flex-1 flex items-center justify-center p-8 pt-32">
          <div className="w-full max-w-md mx-auto">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-600 to-orange-600 rounded-2xl flex items-center justify-center transform rotate-12">
                  <span className="text-2xl font-bold text-white transform -rotate-12">LV</span>
                </div>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-4">
                Welcome to LuxVilla
              </h1>
              <p className="text-xl text-gray-600">
                Discover luxury villas worldwide
              </p>
            </div>
            <SignInForm />
          </div>
        </main>
      </Unauthenticated>

      <Toaster />
    </div>
  );
}
