import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, BrainCircuit, RefreshCw, HelpCircle } from "lucide-react";
import { ChatMessage } from "../types";

interface GeminiViewProps {
  isPremium: boolean;
  clientSeed: string;
  serverSeed: string;
  timeStr: string;
}

export default function GeminiView({ isPremium, clientSeed, serverSeed, timeStr }: GeminiViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "génie",
      text: "Bienvenue, adepte de la cryptographie ! Je suis le Génie de l'Algorithme. Je peux analyser vos graines (seeds) et l'heure actuelle pour vous livrer une stratégie SHA-256 optimisée. Que souhaitez-vous savoir ?",
      timestamp: new Date().toLocaleTimeString(),
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text: input,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientSeed,
          serverSeed,
          hour: timeStr,
          isPremium,
          userPrompt: userMsg.text,
        }),
      });

      const data = await response.json();

      if (response.ok && data.analysis) {
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            sender: "génie",
            text: data.analysis,
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
      } else {
        throw new Error(data.error || "Erreur de communication avec le Génie.");
      }
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "system",
          text: `⚠️ Connexion perdue avec le Génie : ${err.message}`,
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Quick preset questions
  const quickQuestions = [
    "Analyse mes graines de hachage actuelles.",
    "Combien d'étoiles puis-je espérer en toute sécurité ?",
    "Comment fonctionne la preuve d'équité SHA-256 ?",
  ];

  return (
    <div className="max-w-4xl mx-auto py-2">
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl overflow-hidden shadow-xl backdrop-blur-sm flex flex-col h-[520px]">
        {/* Chat Header */}
        <div className="bg-zinc-950 px-5 py-4 border-b border-zinc-850 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500/10 border border-amber-500/20 p-2 rounded-xl text-amber-500">
              <BrainCircuit className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h4 className="font-sans font-bold text-sm text-white">
                Conseiller de l'Algorithme (IA)
              </h4>
              <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
                Modèle de prédiction Gemini active
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[10px] font-bold text-emerald-400 uppercase">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
            <span>En ligne</span>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin scrollbar-thumb-zinc-800">
          {messages.map((msg) => {
            const isUser = msg.sender === "user";
            const isSystem = msg.sender === "system";

            if (isSystem) {
              return (
                <div key={msg.id} className="flex justify-center">
                  <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs px-3.5 py-1.5 rounded-xl font-mono text-center">
                    {msg.text}
                  </div>
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${
                  isUser ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 shadow-md ${
                    isUser
                      ? "bg-zinc-800 text-zinc-300 border border-zinc-700"
                      : "bg-gradient-to-tr from-amber-500 to-rose-500 text-zinc-950"
                  }`}
                >
                  {isUser ? "Moi" : "G"}
                </div>

                {/* Message Bubble */}
                <div className="space-y-1">
                  <div
                    className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                      isUser
                        ? "bg-amber-500 text-zinc-950 font-medium rounded-tr-none"
                        : "bg-zinc-950 text-zinc-300 border border-zinc-850 rounded-tl-none whitespace-pre-wrap"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <div
                    className={`text-[9px] text-zinc-500 font-mono ${
                      isUser ? "text-right" : "text-left"
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Loader */}
          {isLoading && (
            <div className="flex gap-3 mr-auto max-w-[80%]">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-500 text-zinc-950 flex items-center justify-center text-xs font-bold animate-pulse">
                G
              </div>
              <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-amber-500 animate-spin" />
                <span className="text-xs text-zinc-500 font-mono uppercase tracking-wider">
                  Le Génie calcule...
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Preset suggestions */}
        <div className="px-5 pb-3 pt-1 flex flex-wrap gap-2 bg-zinc-950/20 border-t border-zinc-850">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => {
                setInput(q);
              }}
              className="text-[11px] bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input area */}
        <form
          onSubmit={handleSend}
          className="bg-zinc-950 p-4 border-t border-zinc-850 flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Posez une question sur vos configurations de mines..."
            className="flex-1 bg-zinc-900 border border-zinc-800 focus:border-amber-500 focus:outline-none text-zinc-200 px-4 py-2.5 rounded-xl text-sm transition-all"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            id="chat-send-btn"
            className="bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-800 text-zinc-950 hover:text-black font-bold p-3 rounded-xl transition-all shadow-md shadow-amber-500/5 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
