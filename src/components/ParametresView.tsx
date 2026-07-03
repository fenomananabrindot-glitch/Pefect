import React, { useState } from "react";
import { 
  User, 
  Phone, 
  Mail, 
  Coins, 
  LockKeyhole, 
  CheckCircle, 
  ShieldAlert, 
  Save, 
  Smartphone 
} from "lucide-react";
import { UserProfile } from "../types";

interface ParametresViewProps {
  userProfile: UserProfile;
  onProfileSave: (profile: UserProfile) => void;
  isPremium: boolean;
  onCodeSubmit: (code: string) => boolean;
}

export default function ParametresView({ 
  userProfile, 
  onProfileSave, 
  isPremium, 
  onCodeSubmit 
}: ParametresViewProps) {
  // Local profile state
  const [profile, setProfile] = useState<UserProfile>({ ...userProfile });
  const [premiumCode, setPremiumCode] = useState("");
  const [profileSaved, setProfileSaved] = useState(false);
  const [codeError, setCodeError] = useState(false);
  const [codeSuccess, setCodeSuccess] = useState(false);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onProfileSave(profile);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = onCodeSubmit(premiumCode);
    if (success) {
      setCodeSuccess(true);
      setCodeError(false);
      setPremiumCode("");
    } else {
      setCodeError(true);
      setCodeSuccess(false);
    }
  };

  const pricingPlans = [
    { duration: "7 Jours", price: "5 000 Ar", detail: "Idéal pour tester la performance" },
    { duration: "22 Jours", price: "16 000 Ar", detail: "Recommandé pour un cycle complet" },
    { duration: "1 Mois", price: "22 000 Ar", detail: "Accès illimité sans publicité" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Registration Profile (Inscription) */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4 border-b border-zinc-850 pb-3">
            <User className="w-5 h-5 text-amber-500" />
            <h4 className="font-sans font-extrabold text-base text-white uppercase tracking-wider">
              Fiche d'Inscription
            </h4>
          </div>

          <form onSubmit={handleProfileSubmit} className="space-y-4">
            {/* Nom */}
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">
                Nom complet
              </label>
              <div className="relative">
                <input 
                  type="text"
                  required
                  value={profile.nom}
                  onChange={(e) => setProfile(p => ({ ...p, nom: e.target.value }))}
                  placeholder="Ex : Jean Dupont"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 focus:outline-none text-zinc-200 pl-10 pr-3 py-2.5 rounded-xl text-sm transition-colors"
                />
                <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Numéro */}
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">
                Numéro de téléphone
              </label>
              <div className="relative">
                <input 
                  type="text"
                  required
                  value={profile.numero}
                  onChange={(e) => setProfile(p => ({ ...p, numero: e.target.value }))}
                  placeholder="Ex : 034XXXXXXX"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 focus:outline-none text-zinc-200 pl-10 pr-3 py-2.5 rounded-xl text-sm transition-colors"
                />
                <Phone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">
                Adresse Email
              </label>
              <div className="relative">
                <input 
                  type="email"
                  required
                  value={profile.email}
                  onChange={(e) => setProfile(p => ({ ...p, email: e.target.value }))}
                  placeholder="Ex : jean.dupont@email.com"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 focus:outline-none text-zinc-200 pl-10 pr-3 py-2.5 rounded-xl text-sm transition-colors"
                />
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Success Profile saved notification */}
            {profileSaved && (
              <div className="text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-2.5 rounded-xl flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>Inscription mise à jour et sauvegardée localement.</span>
              </div>
            )}

            <button
              type="submit"
              id="save-profile-btn"
              className="w-full bg-zinc-800 hover:bg-zinc-750 text-white font-bold text-xs py-2.5 rounded-xl transition-all uppercase tracking-wider flex items-center justify-center gap-2 border border-zinc-700 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Sauvegarder l'Inscription</span>
            </button>
          </form>
        </div>

        {/* Premium Activation & Pricing (Discipline des producteurs) */}
        <div className="space-y-6">
          {/* Subscription payment notice */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4 border-b border-zinc-850 pb-3">
              <Coins className="w-5 h-5 text-amber-500" />
              <h4 className="font-sans font-extrabold text-base text-white uppercase tracking-wider">
                Discipline des Producteurs
              </h4>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Pour obtenir un accès Premium complet garanti avec une cartographie à 
                <span className="text-amber-400 font-bold"> 5-9 positions sûres</span>, veuillez régler l'abonnement :
              </p>

              {/* Pricing Cards */}
              <div className="space-y-2.5">
                {pricingPlans.map((plan, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                    <div>
                      <span className="text-xs font-bold text-white block">{plan.duration}</span>
                      <span className="text-[10px] text-zinc-500 block">{plan.detail}</span>
                    </div>
                    <span className="text-sm font-extrabold text-amber-500 font-mono">
                      {plan.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* Recipient Details */}
              <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850/60 space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono block">
                  Numéro de paiement officiel :
                </span>
                <div className="flex items-center justify-between text-zinc-200">
                  <span className="font-extrabold text-sm text-rose-400">0324306491 Ange</span>
                  <span className="text-[10px] text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 flex items-center gap-1 font-sans">
                    <Smartphone className="w-3 h-3 text-amber-500" /> Mobile Money
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Premium Code console */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4 border-b border-zinc-850 pb-3">
              <LockKeyhole className="w-5 h-5 text-amber-500" />
              <h4 className="font-sans font-extrabold text-base text-white uppercase tracking-wider">
                Console d'Activation Code
              </h4>
            </div>

            <form onSubmit={handleCodeSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wide">
                  Saisir le Code Premium
                </label>
                <input 
                  type="text"
                  value={premiumCode}
                  onChange={(e) => setPremiumCode(e.target.value)}
                  placeholder="Code de validation..."
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 focus:outline-none text-zinc-200 px-3 py-2.5 rounded-xl text-sm font-mono tracking-widest transition-colors"
                />
              </div>

              {/* Feedback codes */}
              {codeError && (
                <div className="text-xs bg-rose-500/10 border border-rose-500/20 text-rose-400 p-2.5 rounded-xl flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Code invalide. Essayez le code officiel de validation.</span>
                </div>
              )}

              {codeSuccess && (
                <div className="text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-2.5 rounded-xl flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Premium activé avec succès ! Bienvenue.</span>
                </div>
              )}

              {isPremium && !codeSuccess && (
                <div className="text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-2.5 rounded-xl flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Le mode Premium est actif ! Profitez d'une précision 100% Déterministe.</span>
                </div>
              )}

              <button
                type="submit"
                id="activate-premium-code-btn"
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-zinc-950 font-bold text-xs py-2.5 rounded-xl transition-all uppercase tracking-wider cursor-pointer"
              >
                Valider le code
              </button>

              <div className="text-center">
                <span className="text-[10px] text-zinc-500 block font-mono">
                  Valide : *141# etc. (ou saisissez <span className="text-amber-500 font-bold">40000# android</span>)
                </span>
              </div>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
