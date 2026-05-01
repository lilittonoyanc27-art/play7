export interface HacerQuestion {
  sentence: string; 
  options: string[];
  correct: string;
  explanation: string;
}

export const HACER_CONJUGATION = [
  { subject: "Yo", conjugation: "hago" },
  { subject: "Tú", conjugation: "haces" },
  { subject: "Él/Ella/Usted", conjugation: "hace" },
  { subject: "Nosotros/as", conjugation: "hacemos" },
  { subject: "Vosotros/as", conjugation: "hacéis" },
  { subject: "Ellos/Ellas/Ustedes", conjugation: "hacen" }
];

export const HACER_DATA: HacerQuestion[] = [
  { 
    sentence: "Yo ____ la maleta para el viaje.", 
    options: ["hago", "haces", "hace"], 
    correct: "hago", 
    explanation: "Yo -> hago. It's an irregular 'GO' verb in the first person present.",
  },
  { 
    sentence: "¿Qué ____ tú esta tarde?", 
    options: ["hago", "haces", "hacen"], 
    correct: "haces", 
    explanation: "Tú -> haces.",
  },
  { 
    sentence: "Mi hermano ____ mucho deporte.", 
    options: ["hago", "hace", "hacen"], 
    correct: "hace", 
    explanation: "Mi hermano (él) -> hace.",
  },
  { 
    sentence: "Nosotros ____ los deberes juntos.", 
    options: ["hacemos", "hacéis", "hacen"], 
    correct: "hacemos", 
    explanation: "Nosotros -> hacemos.",
  },
  { 
    sentence: "Ellas ____ una fiesta sorpresa.", 
    options: ["haces", "hacen", "hace"], 
    correct: "hacen", 
    explanation: "Ellas (they) -> hacen.",
  },
  { 
    sentence: "Yo siempre ____ mi cama.", 
    options: ["hago", "haces", "hace"], 
    correct: "hago", 
    explanation: "Yo -> hago.",
  },
  { 
    sentence: "¿____ (vosotros) la comida hoy?", 
    options: ["hacéis", "hacen", "haces"], 
    correct: "hacéis", 
    explanation: "Vosotros -> hacéis.",
  },
  { 
    sentence: "Usted ____ un café excelente.", 
    options: ["hago", "haces", "hace"], 
    correct: "hace", 
    explanation: "Usted (you formal) -> hace.",
  },
  { 
    sentence: "Los niños ____ dibujos en clase.", 
    options: ["hacen", "hacemos", "hace"], 
    correct: "hacen", 
    explanation: "Los niños (ellos) -> hacen.",
  },
  { 
    sentence: "Tú y yo ____ el trabajo.", 
    options: ["hacemos", "hacen", "hago"], 
    correct: "hacemos", 
    explanation: "Tú y yo = Nosotros -> hacemos.",
  },
  { 
    sentence: "¿Qué ____ ustedes ahora?", 
    options: ["hacen", "hace", "hacemos"], 
    correct: "hacen", 
    explanation: "Ustedes -> hacen.",
  },
  { 
    sentence: "Marta ____ yoga los lunes.", 
    options: ["hace", "hago", "hacen"], 
    correct: "hace", 
    explanation: "Marta (ella) -> hace.",
  },
  { 
    sentence: "Yo no ____ nada especial.", 
    options: ["hago", "hace", "hacen"], 
    correct: "hago", 
    explanation: "Yo -> hago.",
  },
  { 
    sentence: "Vosotras ____ mucho ruido.", 
    options: ["hacéis", "hacen", "haces"], 
    correct: "hacéis", 
    explanation: "Vosotras -> hacéis.",
  },
  { 
    sentence: "Juan y Ana ____ la compra.", 
    options: ["hacen", "hace", "haces"], 
    correct: "hacen", 
    explanation: "Juan y Ana (ellos) -> hacen.",
  }
];
