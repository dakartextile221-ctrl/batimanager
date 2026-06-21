import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON
  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // Server-Side Gemini Smart Feedback Audits
  app.post("/api/gemini/analyze", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        return res.json({
          success: false,
          error: "API Key not configured",
          feedback: `### [Mode simulation active] 🤖 Assistant IA BatiManager

Pour tester ce module avec de véritables analyses de l'intelligence artificielle de Google Gemini, veuillez aller dans l'onglet **Settings > Secrets** puis ajouter votre clé \`GEMINI_API_KEY\`.

####  Résumé de l'audit de chantier simulé
Le chantier **${req.body.siteName || "Rénovation"}** présente un risque élevé dû à un désalignement budgétaire :
- **Avancement global** : ${req.body.progress || 67}%
- **Dépenses courantes** : ${req.body.expensesTotal || 74000} € (${Math.round((req.body.expensesTotal / (req.body.budget || 100000)) * 100)}% du budget)
- **Tendance financière** : Les dépenses représentent un ratio plus élevé que l'avancement physique des travaux. Risque de dépassement final estimé à **+12%** du budget alloué.

#### ⚠️ Risques identifiés
1. **Écart Budget/Avancement** : Consommation accélérée des ressources sur l'étape d'élévation/maçonnerie sans validation des jalons de finition.
2. **Rupture potentielle de stock** : Le niveau de ciment et de fer est en dessous du jalon de sécurité (10 sacs), ce qui pourrait arrêter les équipes la semaine prochaine.

#### 💡 Conseils d'amélioration
- Gel temporaire des achats de matériaux secondaires non critiques (carrelage/peinture) jusqu'à ce que la maçonnerie soit stabilisée.
- Réaffecter 2 manœuvres sur la préparation d'approvisionnement pour résorber le retard sur la pose.
- Négocier un acompte fournisseur sur la prochaine livraison de fer.`
        });
      }

      // Lazy load Gemini Client to ensure zero impact on cold-start if key goes missing
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const { siteName, budget, expensesTotal, progress, phases, materials, issues } = req.body;

      const prompt = `Génère une analyse d'audit approfondie et professionnelle pour un chef de chantier de BTP en français.
Détails du chantier :
- Nom : ${siteName}
- Budget initial : ${budget} €
- Dépenses totales actuelles : ${expensesTotal} €
- Avancement physique total : ${progress}%
- Jalons clés : ${JSON.stringify(phases || [])}
- Alertes de stock / Matériaux critiques : ${JSON.stringify(materials || [])}
- Problèmes soulevés : ${issues || "Aucun problème majeur signalé"}

Rends une réponse au format Markdown élégant avec :
1. Un titre accrocheur comme "### 🤖 Audit d'Intelligence Artificielle - BatiManager"
2. Un "Résumé de l'état général" (incluant une comparaison claire entre le coût réel et l'avancement % pour voir s'il y a surconsommation, ex: "Le chantier est avancé à X%. Les dépenses représentent Y% du budget...")
3. Un volet "⚠️ Risques Majeurs Détectés" (risques de retards, dérives budgétaires de plus de 10%, risques logistiques liés aux stocks faibles)
4. Un ensemble de "💡 Actions de mitigation immédiates" (conseils hyper pragmatiques de BTP : réallocation de main d'œuvre, négociation fournisseur, accélération de jalon)

Garde le ton rigoureux, professionnel d'un expert-auditeur certifié BTP.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          temperature: 0.7,
        },
      });

      return res.json({
        success: true,
        feedback: response.text,
      });
    } catch (err: any) {
      console.error("Gemini Error:", err);
      return res.json({
        success: false,
        error: err.message || "Impossible de joindre le service d'intelligence artificielle.",
        feedback: "Une erreur est survenue lors de l'exécution de l'audit intelligent."
      });
    }
  });

  // Vite Dev Server / Static Ingress
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // PORT is 3000 as required by default configuration
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BatiManager fully operational at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Server crushed during boot sequence:", err);
});
