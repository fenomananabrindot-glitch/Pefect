import React from "react";
import { Sparkles, Zap, ShieldAlert } from "lucide-react";

interface HeaderProps {
  isPremium: boolean;
  onTogglePremium?: () => void;
}

export default function Header({ isPremium, onTogglePremium }: HeaderProps) {
  return (
    <header className="bg-zinc-900/90 border-b border-zinc-800 backdrop-blur-md sticky top-0 z-50 py-4 px-6 shadow-lg shadow-black/40">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Title */}
        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <div className="bg-gradient-to-tr from-amber-500 to-rose-500 p-1.5 rounded-lg text-black shadow-md shadow-rose-500/10">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <h1 className="font-sans font-extrabold text-xl sm:text-2xl tracking-tight text-white flex items-center gap-1.5">
              Mine Predictor <span className="text-amber-500 text-lg sm:text-xl font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">SHA-256</span>
            </h1>
          </div>
          <p className="text-xs text-zinc-400 mt-1 font-mono tracking-wider">
            ALGORITHME CRYPTOGRAPHIQUE 100% DÉTERMINISTE
          </p>
        </div>

        {/* Creator and Premium status badge */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <span className="text-xs text-zinc-500 block">Créateur officiel</span>
            <span className="text-sm font-semibold text-rose-400 font-sans tracking-wide">
              Vål Dë🔥
            </span>
          </div>

          <div className="h-8 w-[1px] bg-zinc-800 hidden md:block"></div>

          <button
            onClick={onTogglePremium}
            id="premium-status-btn"
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md ${
              isPremium
                ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 shadow-emerald-500/20 hover:scale-105 active:scale-95"
                : "bg-zinc-800 text-zinc-400 hover:bg-zinc-750 border border-zinc-700 hover:text-zinc-300"
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${isPremium ? "fill-zinc-950 animate-bounce" : ""}`} />
            <span>{isPremium ? "Premium Actif" : "Premium Inactif"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
