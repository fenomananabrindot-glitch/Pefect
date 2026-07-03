export interface UserProfile {
  nom: string;
  numero: string;
  email: string;
}

export type CellType = "star" | "danger" | "mine" | "unknown";

export interface GridCell {
  index: number;
  x: number;
  y: number;
  type: CellType;
  isPredicted: boolean;
}

export interface PredictionResult {
  hexSeed: string;
  securityScore: number;
  isValid: boolean;
  updatedAt: string;
  grid: GridCell[];
  safeCount: number;
}

export interface PredictionInputs {
  clientSeed: string;
  serverSeed: string;
  timeStr: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  duration: string;
  price: string;
  details?: string;
}

export type TabName = "Accueil" | "Producteur" | "Gemini" | "Paramètres";

export interface ChatMessage {
  id: string;
  sender: "user" | "génie" | "system";
  text: string;
  timestamp: string;
}
