import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// API endpoint for Gemini seed analysis
app.post("/api/gemini/analyze", async (req, res) => {
  try {
    const { clientSeed, serverSeed, hour, isPremium } = req.body;

    if (!ai) {
      return res.status(500).json({ 
        error: "Le service d'analyse Gemini n'est pas initialisé (Clé API manquante)." 
      });
    }

    const systemPrompt = `Tu es le "Génie de l'Algorithme", une IA mystique de prédiction cryptographique créée par Vål Dë.
Tu analyses les graines de hachage de jeux de mines (Client Seed et Server Seed) couplées à l'heure exacte pour prédire les positions optimales de "Mines" et d' "Étoiles" en utilisant la rigueur mathématique du hachage SHA-256.
Ton ton doit être captivant, mystique, professionnel et légèrement dramatique, digne d'un génie de la cryptographie ("Création du Génie").
Réponds TOUJOURS en français.
Encourage le mode Premium en mentionnant que les prédictions premium ont une précision garantie de 5 à 9 positions sûres.
Génère une analyse concise en markdown (sans répéter inutilement l'heure et les graines dans un bloc lourd) qui comprend :
1. Une brève évaluation de la sécurité du flux (en pourcentage, par ex. 98.4%) basée sur la structure des seeds.
2. Un conseil stratégique cryptographique sur les coordonnées optimales.
3. Le mot d'ordre du créateur : "Créé par Vål Dë🔥".`;

    const userPrompt = `Analyse cette combinaison pour la prédiction de mines SHA-256 :
- Client Seed : ${clientSeed || "Non spécifié"}
- Server Seed : ${serverSeed || "Non spécifié"}
- Heure de calcul : ${hour || "En temps réel"}
- Statut de l'utilisateur : ${isPremium ? "Premium Actif" : "Premium Standard"}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.8,
      }
    });

    res.json({ analysis: response.text });
  } catch (error: any) {
    console.error("Gemini analysis error:", error);
    res.status(500).json({ error: "Erreur lors de la génération de l'analyse : " + error.message });
  }
});

// Start server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
