import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, MessageSquare, FileText, User, ShieldCheck } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import HomePage from "./pages/Home";
import ChatPage from "./pages/Chat";
import UploadPage from "./pages/Upload";
import ProfilePage from "./pages/Profile";
import PrivacyPage from "./pages/Privacy";
import Disclaimer from "./components/Disclaimer";
import Navigation from "./components/Navigation";

type Page = "home" | "chat" | "upload" | "profile" | "privacy";

function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onStart={() => setCurrentPage("chat")} />;
      case "chat":
        return <ChatPage />;
      case "upload":
        return <UploadPage />;
      case "profile":
        return <ProfilePage />;
      case "privacy":
        return <PrivacyPage />;
      default:
        return <HomePage onStart={() => setCurrentPage("chat")} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans pb-24">
      <Disclaimer />
      
      <main className="max-w-md mx-auto px-4 pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <Toaster position="top-center" />
    </div>
  );
}

export default App;