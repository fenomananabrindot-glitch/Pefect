import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import AccueilView from "./components/AccueilView";
import ProducteurView from "./components/ProducteurView";
import GeminiView from "./components/GeminiView";
import ParametresView from "./components/ParametresView";
import { TabName, UserProfile } from "./types";
import { formatCurrentTime } from "./utils";

export default function App() {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<TabName>("Accueil");

  // Premium mode (defaults to true as specified "Premium actif" in welcoming screen)
  const [isPremium, setIsPremium] = useState<boolean>(true);

  // User registration memory
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("mine_predictor_profile");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return {
      nom: "Fenomanana",
      numero: "0324306491",
      email: "fenomananabrindot@gmail.com",
    };
  });

  // Keep exact clock time for Gemini context tracking
  const [currentTime, setCurrentTime] = useState(formatCurrentTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(formatCurrentTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Save profile to local storage
  const handleProfileSave = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem("mine_predictor_profile", JSON.stringify(profile));
  };

  // Submit premium code validation
  const handleCodeSubmit = (code: string): boolean => {
    const cleanCode = code.trim().toLowerCase();
    if (cleanCode === "40000#" || cleanCode === "40000# android") {
      setIsPremium(true);
      return true;
    }
    return false;
  };

  // Toggle premium manually via header button
  const handleTogglePremium = () => {
    setIsPremium((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-amber-500 selection:text-zinc-950">
      {/* Top Banner Branding Header */}
      <Header isPremium={isPremium} onTogglePremium={handleTogglePremium} />

      {/* Main layout body */}
      <main className="flex-1 px-4 py-6 md:px-8 max-w-7xl w-full mx-auto pb-24 sm:pb-8 space-y-6">
        
        {/* Registration Quick Greeting Banner */}
        <div className="bg-zinc-900/40 border border-zinc-900/80 px-5 py-3 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div>
            <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block">
              Session d'Inscription active
            </span>
            <span className="text-sm text-zinc-300 font-medium">
              Bienvenue, <span className="text-amber-500 font-bold">{userProfile.nom || "Utilisateur"}</span> • <span className="text-zinc-400 font-mono text-xs">{userProfile.email}</span>
            </span>
          </div>
          <div className="text-zinc-500 text-xs font-mono">
            {currentTime} UTC
          </div>
        </div>

        {/* View Selection Swapper */}
        <div className="min-h-[400px]">
          {activeTab === "Accueil" && (
            <AccueilView 
              isPremium={isPremium} 
              onOpenPremiumCode={() => {
                setActiveTab("Paramètres");
                // Focus element could be simulated
              }}
              userProfile={userProfile}
            />
          )}

          {activeTab === "Producteur" && (
            <ProducteurView />
          )}

          {activeTab === "Gemini" && (
            <GeminiView 
              isPremium={isPremium}
              clientSeed={userProfile.nom + "_seed"}
              serverSeed="f308a3f8a00e57ba5e8bc499b9cf95cf"
              timeStr={currentTime}
            />
          )}

          {activeTab === "Paramètres" && (
            <ParametresView 
              userProfile={userProfile}
              onProfileSave={handleProfileSave}
              isPremium={isPremium}
              onCodeSubmit={handleCodeSubmit}
            />
          )}
        </div>

      </main>

      {/* Dynamic Navigation Tabs deck */}
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
