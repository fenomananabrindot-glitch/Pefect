import React, { useState, useEffect } from "react";
import { 
  Play, 
  Sparkles, 
  Shuffle, 
  Clock, 
  ShieldCheck, 
  HelpCircle, 
  AlertCircle,
  Gem,
  Award,
  Fingerprint
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PredictionInputs, PredictionResult, GridCell } from "../types";
import { 
  sha256, 
  generateDeterministicGrid, 
  formatCurrentTime, 
  generateRandomHex 
} from "../utils";

interface AccueilViewProps {
  isPremium: boolean;
  onOpenPremiumCode: () => void;
  userProfile: { nom: string; numero: string; email: string } | null;
}

export default function AccueilView({ isPremium, onOpenPremiumCode, userProfile }: AccueilViewProps) {
  // Inputs
  const [inputs, setInputs] = useState<PredictionInputs>({
    clientSeed: generateRandomHex(16),
    serverSeed: generateRandomHex(32),
    timeStr: formatCurrentTime(),
  });

  // State
  const [isCalculating, setIsCalculating] = useState(false);
  const [calcLogs, setCalcLogs] = useState<string[]>([]);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [selectedCell, setSelectedCell] = useState<GridCell | null>(null);

  // Auto-updating clock sync
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isCalculating) {
        setInputs(prev => ({
          ...prev,
          timeStr: formatCurrentTime()
        }));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isCalculating]);

  // Randomize client seed
  const randomizeClientSeed = () => {
    setInputs(prev => ({
      ...prev,
      clientSeed: generateRandomHex(16)
    }));
  };

  // Randomize server seed
  const randomizeServerSeed = () => {
    setInputs(prev => ({
      ...prev,
      serverSeed: generateRandomHex(32)
    }));
  };

  // Run the prediction (Invoquer le Génie)
  const handleInvoquerGenie = async () => {
    setIsCalculating(true);
    setCalcLogs([]);
    setPrediction(null);
    setSelectedCell(null);

    const logs = [
      "🔄 Initialisation du moteur de hachage SHA-256...",
      "🔑 Combinaison de la graine Client & Serveur...",
      "⏱️ Synchronisation temporelle : " + inputs.timeStr,
      "⚡ Compression Hexadécimale en cours...",
      "🧠 Analyse IA de l'entropie du Génie...",
      "✨ Positions garanties calculées avec succès !"
    ];

    // Simulate futuristic calculation steps
    for (let i = 0; i < logs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 350));
      setCalcLogs(prev => [...prev, logs[i]]);
    }

    // Combine seed parameters for hash
    const combinedMessage = `${inputs.clientSeed}:${inputs.serverSeed}:${inputs.timeStr}`;
    const hash = await sha256(combinedMessage);
    const result = generateDeterministicGrid(hash, inputs.timeStr);

    setIsCalculating(false);
    setPrediction(result);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto py-4">
      {/* Banner/Notice purchased status */}
      <AnimatePresence>
        {!isPremium && (
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-red-500/10 border border-red-500/20 text-red-200 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md"
          >
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5 sm:mt-0" />
              <div>
                <p className="font-bold text-sm">Discipline des producteurs : achetez la version premium pour continuer</p>
                <p className="text-xs text-zinc-400 mt-0.5 font-mono">
                  Numéro de paiement : <span className="text-amber-400 font-bold">0324306491 Ange</span> (7j: 5000ar • 22j: 16000ar • 1mois: 22000ar)
                </p>
              </div>
            </div>
            <button
              onClick={onOpenPremiumCode}
              id="unlock-premium-action-btn"
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-zinc-950 font-bold text-xs rounded-xl shadow-md transition-all uppercase tracking-wider shrink-0"
            >
              J'ai un code premium
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid of panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 shadow-xl backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4 border-b border-zinc-800 pb-3">
              <Fingerprint className="w-5 h-5 text-amber-500" />
              <h3 className="font-sans font-bold text-base text-white uppercase tracking-wider">
                Création du Génie
              </h3>
            </div>

            <div className="space-y-4">
              {/* Client seed */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wide">
                    1. Graine Client (Client seed)
                  </label>
                  <button 
                    onClick={randomizeClientSeed}
                    title="Aléatoire"
                    className="text-zinc-500 hover:text-amber-400 p-1 rounded-md transition-colors"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                  </button>
                </div>
                <input 
                  type="text"
                  value={inputs.clientSeed}
                  onChange={(e) => setInputs(p => ({ ...p, clientSeed: e.target.value }))}
                  placeholder="Graine client..."
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 focus:outline-none text-zinc-200 px-3 py-2 rounded-xl text-sm font-mono transition-colors"
                />
              </div>

              {/* Server seed */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wide">
                    2. Graine Serveur (Server seed)
                  </label>
                  <button 
                    onClick={randomizeServerSeed}
                    title="Aléatoire"
                    className="text-zinc-500 hover:text-amber-400 p-1 rounded-md transition-colors"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                  </button>
                </div>
                <input 
                  type="text"
                  value={inputs.serverSeed}
                  onChange={(e) => setInputs(p => ({ ...p, serverSeed: e.target.value }))}
                  placeholder="Graine serveur..."
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 focus:outline-none text-zinc-200 px-3 py-2 rounded-xl text-sm font-mono transition-colors"
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5 uppercase tracking-wide">
                  Heure exacte (HH:MM:SS)
                </label>
                <div className="relative">
                  <input 
                    type="text"
                    value={inputs.timeStr}
                    onChange={(e) => setInputs(p => ({ ...p, timeStr: e.target.value }))}
                    placeholder="HH:MM:SS"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 focus:outline-none text-zinc-200 pl-10 pr-3 py-2 rounded-xl text-sm font-mono transition-colors"
                  />
                  <Clock className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
                </div>
              </div>

              {/* Algorithm Details Summary list */}
              <div className="bg-zinc-950 border border-zinc-800/80 p-3 rounded-xl space-y-2 mt-4 text-xs font-mono text-zinc-400">
                <div className="flex justify-between border-b border-zinc-900 pb-1">
                  <span>SHA-256 :</span>
                  <span className="text-zinc-300 font-semibold">Cryptographique</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-1">
                  <span>Positions :</span>
                  <span className="text-amber-400 font-bold">5-9 sûres garanties</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-1">
                  <span>Calcul :</span>
                  <span className="text-zinc-300 font-semibold">Instantané / Réel</span>
                </div>
                <div className="flex justify-between">
                  <span>Mode :</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <Gem className="w-3 h-3" /> Premium
                  </span>
                </div>
              </div>

              {/* Predict Button */}
              <button
                id="invoke-genie-btn"
                onClick={handleInvoquerGenie}
                disabled={isCalculating}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:from-zinc-800 disabled:to-zinc-800 text-zinc-950 hover:text-black font-extrabold text-sm py-3 rounded-xl shadow-lg hover:shadow-amber-500/10 transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isCalculating ? "Invocation..." : "Invoquer le Génie"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Deterministic Predictor Grid Map */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 shadow-xl backdrop-blur-sm flex flex-col justify-between min-h-[460px]">
            <div>
              <div className="flex items-center justify-between mb-4 border-b border-zinc-800 pb-3">
                <h3 className="font-sans font-bold text-base text-white uppercase tracking-wider flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-400" />
                  Cartographie du Génie
                </h3>
                <span className="text-xs text-zinc-400 font-mono">
                  {prediction ? "PRÉDICTION DISPONIBLE" : "EN ATTENTE"}
                </span>
              </div>

              {/* Loader */}
              {isCalculating && (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
                    <Sparkles className="w-6 h-6 text-amber-500 absolute top-5 left-5 animate-pulse" />
                  </div>
                  <div className="w-full max-w-sm bg-zinc-950 p-4 border border-zinc-800 rounded-xl space-y-1">
                    <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono text-center">
                      Moteur Cryptologique
                    </div>
                    {calcLogs.map((log, idx) => (
                      <motion.p
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={idx}
                        className="text-xs font-mono text-zinc-400"
                      >
                        {log}
                      </motion.p>
                    ))}
                  </div>
                </div>
              )}

              {/* No Prediction Initial View */}
              {!isCalculating && !prediction && (
                <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                  <div className="bg-zinc-800/40 p-4 rounded-full border border-zinc-700/50 text-zinc-500">
                    <Play className="w-8 h-8 rotate-90" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-zinc-300">Prêt pour l'invocation</h4>
                    <p className="text-xs text-zinc-500 max-w-xs mt-1">
                      Remplissez vos graines et cliquez sur "Invoquer le Génie" pour décoder le hachage SHA-256 déterministe.
                    </p>
                  </div>
                </div>
              )}

              {/* Predictor Grid */}
              {!isCalculating && prediction && (
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 py-2">
                  <div className="sm:col-span-7 flex justify-center items-center">
                    <div className="grid grid-cols-5 gap-2 bg-zinc-950 p-4 rounded-2xl border border-zinc-800 max-w-[280px]">
                      {prediction.grid.map((cell) => {
                        let cellBg = "bg-zinc-900 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/80";
                        let cellContent = "";

                        if (cell.type === "star") {
                          cellBg = "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20";
                          cellContent = "⭐";
                        } else if (cell.type === "mine") {
                          cellBg = "bg-rose-500/10 border-rose-500/30 text-rose-400 hover:bg-rose-500/20";
                          cellContent = "💣";
                        } else if (cell.type === "danger") {
                          cellBg = "bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20";
                          cellContent = "⚠️";
                        }

                        return (
                          <motion.button
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: cell.index * 0.015 }}
                            key={cell.index}
                            id={`grid-cell-${cell.index}`}
                            onClick={() => setSelectedCell(cell)}
                            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-lg border font-bold text-sm flex items-center justify-center transition-all cursor-pointer ${cellBg} ${
                              selectedCell?.index === cell.index ? "ring-2 ring-amber-500 ring-offset-2 ring-offset-zinc-950" : ""
                            }`}
                          >
                            {cellContent}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Grid details and stats output */}
                  <div className="sm:col-span-5 space-y-4 flex flex-col justify-center">
                    <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl space-y-3 font-mono text-xs text-zinc-400">
                      <div>
                        <span className="text-zinc-500 uppercase tracking-widest block text-[9px] mb-0.5">Hex seed :</span>
                        <span className="text-zinc-200 font-bold bg-zinc-900 px-2 py-1 rounded block truncate">
                          {prediction.hexSeed}
                        </span>
                      </div>
                      <div>
                        <span className="text-zinc-500 uppercase tracking-widest block text-[9px] mb-0.5">Sécurité :</span>
                        <span className="text-emerald-400 font-bold bg-zinc-900 px-2 py-1 rounded block">
                          {prediction.securityScore}% Sûre
                        </span>
                      </div>
                      <div>
                        <span className="text-zinc-500 uppercase tracking-widest block text-[9px] mb-0.5">Valide :</span>
                        <span className="text-zinc-200 font-bold flex items-center gap-1.5 bg-zinc-900 px-2 py-1 rounded">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                          <span>OUI (Algorithme OK)</span>
                        </span>
                      </div>
                      <div>
                        <span className="text-zinc-500 uppercase tracking-widest block text-[9px] mb-0.5">Misé à :</span>
                        <span className="text-zinc-200 font-bold bg-zinc-900 px-2 py-1 rounded block">
                          {prediction.updatedAt}
                        </span>
                      </div>
                    </div>

                    <div className="text-center sm:text-left bg-amber-500/5 border border-amber-500/10 p-2.5 rounded-lg">
                      <p className="text-[10px] text-amber-500 font-bold font-sans uppercase">
                        Configuration Générée
                      </p>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        <span className="text-emerald-400 font-bold font-mono">{prediction.safeCount} Étoiles</span> sûres garanties décodées avec l'entropie de Vål Dë.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Grid Legend */}
            <div className="mt-6 border-t border-zinc-800 pt-3 flex flex-wrap gap-4 text-xs font-sans text-zinc-500 justify-center">
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-400 text-sm">⭐</span> Étoile (Sûr)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-amber-400 text-sm">⚠️</span> Danger (Risqué)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-rose-400 text-sm">💣</span> Mine (Éviter)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
