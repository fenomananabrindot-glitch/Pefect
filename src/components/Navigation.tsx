import React from "react";
import { LayoutGrid, Cpu, Sparkles, Settings } from "lucide-react";
import { TabName } from "../types";

interface NavigationProps {
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs = [
    { name: "Accueil" as TabName, icon: LayoutGrid, label: "Accueil" },
    { name: "Producteur" as TabName, icon: Cpu, label: "Producteur" },
    { name: "Gemini" as TabName, icon: Sparkles, label: "Gémin (IA)" },
    { name: "Paramètres" as TabName, icon: Settings, label: "Paramètres" },
  ];

  return (
    <nav className="bg-zinc-900/90 border-t sm:border-t-0 sm:border-b border-zinc-800 backdrop-blur-md sticky bottom-0 sm:top-18 sm:bottom-auto z-40 py-2 sm:py-3 px-4 shadow-xl">
      <div className="max-w-7xl mx-auto flex justify-around sm:justify-start gap-1 sm:gap-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.name;
          return (
            <button
              key={tab.name}
              id={`nav-tab-${tab.name.toLowerCase()}`}
              onClick={() => onTabChange(tab.name)}
              className={`flex flex-col sm:flex-row items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "bg-amber-500 text-zinc-950 font-bold shadow-md shadow-amber-500/15 scale-105"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
              }`}
            >
              <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              <span className="font-sans tracking-wide">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
