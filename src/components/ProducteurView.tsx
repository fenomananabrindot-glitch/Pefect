import React from "react";
import { Cpu, ShieldCheck, HelpCircle, Key, RefreshCw, Zap } from "lucide-react";

export default function ProducteurView() {
  const steps = [
    {
      title: "1. Capturer l'Entropie",
      desc: "Nous combinons la graine du client (Client Seed), la graine générée par le serveur (Server Seed) et l'heure précise à la milliseconde près pour créer un message d'entropie unique.",
      icon: Key
    },
    {
      title: "2. Hachage SHA-256",
      desc: "Ce message d'entropie est passé dans l'algorithme cryptographique sécurisé SHA-256. Cet algorithme produit une chaîne de 64 caractères hexadécimaux immuable et 100% déterministe.",
      icon: Cpu
    },
    {
      title: "3. Décodage de la Cartographie",
      desc: "Le hachage hexadécimal est découpé en octets. Ces octets sont utilisés comme facteurs de tri pour mélanger les positions de la grille 5x5, isolant précisément les positions sûres (étoiles) et dangereuses.",
      icon: RefreshCw
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Bio section */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
          <div className="w-20 h-20 bg-gradient-to-tr from-amber-500 to-rose-500 rounded-2xl flex items-center justify-center text-4xl text-zinc-950 font-extrabold shadow-lg shadow-rose-500/10">
            VD
          </div>
          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <h3 className="font-sans font-extrabold text-2xl text-white">Vål Dë</h3>
              <span className="bg-rose-500/10 border border-rose-500/30 text-rose-400 font-bold px-2.5 py-0.5 rounded text-xs">
                Créateur Principal 🔥
              </span>
            </div>
            <p className="text-sm text-zinc-400 max-w-xl">
              Architecte de sécurité informatique et expert en modélisation algorithmique déterministe. 
              Connu pour la rigueur de ses analyses de flux de jeux provably fair et l'optimisation des prédictions cryptographiques de grilles.
            </p>
          </div>
        </div>
      </div>

      {/* Explanatory system section */}
      <div className="space-y-4">
        <h4 className="font-sans font-extrabold text-lg text-white uppercase tracking-wider text-center sm:text-left">
          Comment fonctionne le calcul déterministe ?
        </h4>
        <p className="text-sm text-zinc-400 text-center sm:text-left">
          Contrairement à des tirages pseudo-aléatoires basés sur le hasard pur, notre outil applique le principe du 
          <strong> Provably Fair (Équité Prouvable)</strong>. La grille est scellée mathématiquement à l'avance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div 
                key={idx}
                className="bg-zinc-900/30 border border-zinc-850 p-5 rounded-2xl space-y-3 shadow-md hover:border-zinc-800 transition-colors"
              >
                <div className="bg-zinc-900 p-2.5 rounded-xl border border-zinc-800 w-fit text-amber-500 shadow-inner">
                  <Icon className="w-5 h-5" />
                </div>
                <h5 className="font-bold text-white text-sm">{step.title}</h5>
                <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* FAQ Banner */}
      <div className="bg-zinc-950/60 border border-zinc-850 p-5 rounded-2xl flex items-start gap-4">
        <HelpCircle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h5 className="font-bold text-white text-sm">Pourquoi l'Heure Exacte (HH:MM:SS) est importante ?</h5>
          <p className="text-xs text-zinc-500 leading-relaxed font-sans">
            L'heure exacte sert de variable de rotation de clé (Salt rotatif). Cela garantit qu'aucune prédiction n'est statique. 
            Même si vous utilisez les mêmes graines, un décalage d'une seconde génère une signature SHA-256 entièrement neuve, 
            garantissant l'adaptation instantanée de la cartographie.
          </p>
        </div>
      </div>
    </div>
  );
}
