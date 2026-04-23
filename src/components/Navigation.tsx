import React from "react";
import { Home, MessageSquare, FileText, User, ShieldCheck } from "lucide-react";

type Page = "home" | "chat" | "upload" | "profile" | "privacy";

interface NavigationProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: "home", icon: Home, label: "Home" },
    { id: "chat", icon: MessageSquare, label: "Check" },
    { id: "upload", icon: FileText, label: "Upload" },
    { id: "profile", icon: User, label: "Profile" },
    { id: "privacy", icon: ShieldCheck, label: "Privacy" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-3 flex justify-between items-center z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.03)] max-w-md mx-auto">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setCurrentPage(item.id as Page)}
          className={`flex flex-col items-center gap-1 transition-colors ${
            currentPage === item.id ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
          }`}
        >
          <item.icon size={22} strokeWidth={currentPage === item.id ? 2.5 : 2} />
          <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;