import React, { useState } from 'react';
import { ConstructionSite, SitePhase, InventoryMaterial, SiteExpense } from '../types';
import Markdown from 'react-markdown';
import { 
  Sparkles, 
  Send, 
  Building, 
  HelpCircle, 
  Loader2, 
  Scale, 
  TrendingUp, 
  Settings, 
  Cpu
} from 'lucide-react';

interface AiFeedbackProps {
  sites: ConstructionSite[];
  phases: SitePhase[];
  materials: InventoryMaterial[];
  expenses: SiteExpense[];
  isDarkMode: boolean;
}

export default function AiFeedbackModule({
  sites,
  phases,
  materials,
  expenses,
  isDarkMode
}: AiFeedbackProps) {

  const [selectedSiteId, setSelectedSiteId] = useState<string>(sites[0]?.id || '');
  const [issuesInput, setIssuesInput] = useState('Approvisionnement en sable plus lent en raison de blocages temporaires sur la route Dakar-Mbour. Également, 2 jours d\'orages tropicaux annoncés cette semaine.');
  const [isLoading, setIsLoading] = useState(false);
  const [feedbackText, setFeedbackText] = useState<string>('');
  const [error, setError] = useState('');

  const activeSite = sites.find(s => s.id === selectedSiteId) || sites[0];

  const handleRunAudit = async () => {
    if (!activeSite) return;
    setIsLoading(true);
    setError('');
    setFeedbackText('');

    // Compute site specific expenses and properties
    const siteExpenses = expenses.filter(e => e.siteId === selectedSiteId);
    const expensesTotal = siteExpenses.reduce((acc, curr) => acc + curr.amount, 0);

    const sitePhases = phases.filter(p => p.siteId === selectedSiteId);
    const progress = sitePhases.length > 0
      ? Math.round(sitePhases.reduce((acc, curr) => acc + curr.progress, 0) / sitePhases.length)
      : 0;

    // Filter stock materials falling below safety thresholds
    const criticalMaterials = materials.filter(m => m.stockRemaining <= m.minStockAlert);

    try {
      const response = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          siteName: activeSite.name,
          budget: activeSite.budget,
          expensesTotal,
          progress,
          phases: sitePhases.map(p => ({ name: p.name, progress: p.progress, expected: p.dateExpected })),
          materials: criticalMaterials.map(m => ({ name: m.name, current: m.stockRemaining, alertLevel: m.minStockAlert })),
          issues: issuesInput
        }),
      });

      const data = await response.json();
      if (data.feedback) {
        setFeedbackText(data.feedback);
      } else {
        setError(data.error || "Impossible d'analyser le chantier.");
      }
    } catch (err: any) {
      setError("Erreur de connexion avec le serveur d'intelligence artificielle BatiManager.");
    } finally {
      setIsLoading(false);
    }
  };

  const cardStyle = isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-gray-200 text-gray-900 shadow-sm';
  const textMuted = isDarkMode ? 'text-zinc-400' : 'text-gray-500';
  const inputStyle = isDarkMode 
    ? 'bg-zinc-800 border-zinc-700 text-zinc-100 placeholder-zinc-500' 
    : 'bg-white border-gray-300 text-gray-950 placeholder-gray-400';

  return (
    <div id="ai-module" className="space-y-6">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-amber-500 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-500" />
            Co-pilote IA (Google Gemini)
          </h1>
          <p className={`text-sm ${textMuted}`}>Analysez l'avancement physique, comparez le budget brûlé et prédisez les risques d'ingénierie.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Control Panel: Options formulations */}
        <div className={`lg:col-span-4 p-5 rounded-2xl border space-y-4 ${cardStyle}`}>
          <h3 className="text-xs font-black uppercase tracking-wider text-amber-500 flex items-center gap-1.5 pb-2 border-b border-zinc-800">
            <Cpu className="w-4 h-4" /> Configurer l'audit IA
          </h3>

          {/* Site selection */}
          <div className="space-y-1">
            <label className="block text-[10px] uppercase font-bold text-zinc-400">Chantier à analyser</label>
            <select
              value={selectedSiteId}
              onChange={(e) => setSelectedSiteId(e.target.value)}
              className={`w-full text-xs p-2.5 rounded-lg border focus:ring-1 focus:ring-amber-500 outline-none ${isDarkMode ? 'bg-zinc-800 text-white border-zinc-700' : 'bg-white border-gray-300'}`}
            >
              {sites.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          {/* Prompt context helper */}
          <div className="space-y-1">
            <label className="block text-[10px] uppercase font-bold text-zinc-400">Contraintes terrain supplémentaires</label>
            <textarea
              rows={4}
              value={issuesInput}
              onChange={(e) => setIssuesInput(e.target.value)}
              placeholder="Ex: Pénuries de ciment, pluies torrentielles, grèves..."
              className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
            />
          </div>

          <button
            onClick={handleRunAudit}
            disabled={isLoading || !selectedSiteId}
            className="w-full py-3 bg-amber-600 hover:bg-amber-700 disabled:bg-zinc-800 disabled:text-zinc-500 text-white font-extrabold rounded-xl text-xs hover:shadow-lg active:scale-95 transform transition-all cursor-pointer flex justify-center items-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Génération du rapport Gemini...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 animate-pulse text-yellow-300" />
                <span>Lancer l'audit de chantier</span>
              </>
            )}
          </button>

          <div className="p-3.5 rounded-lg bg-zinc-800/10 border border-zinc-800/40 text-[10px] text-zinc-450 space-y-1">
            <span className="font-bold text-amber-500 block">⚡ Données envoyées aux LLM :</span>
            <span className="block">• Coûts cumulés du chantier cible</span>
            <span className="block">• Progression moyenne en %</span>
            <span className="block">• État de rupture de l'inventaire</span>
            <span className="block">• Calendrier des phases du projet</span>
          </div>
        </div>

        {/* Right Audit Board: Response output */}
        <div className={`lg:col-span-8 p-6 rounded-2xl border flex flex-col justify-between ${cardStyle}`}>
          
          <div className="flex-1">
            <div className="flex justify-between items-center mb-4 border-b border-zinc-800 pb-3">
              <span className="text-xs font-black uppercase tracking-wider text-zinc-400">Rapport d'analyse stratégique</span>
              <span className="text-[10px] bg-amber-500/10 text-amber-500 p-0.5 px-2.5 rounded-full font-bold border border-amber-500/10">
                Gemini 3.5 Flash
              </span>
            </div>

            {error && (
              <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-500 text-xs my-2">
                {error}
              </div>
            )}

            {/* Markdown feedback presentation */}
            {feedbackText ? (
              <div className="prose prose-invert max-w-none text-xs leading-relaxed space-y-4 max-h-[480px] overflow-y-auto pr-2">
                <div className="markdown-body">
                  <Markdown>{feedbackText}</Markdown>
                </div>
              </div>
            ) : !isLoading ? (
              <div className="h-64 flex flex-col justify-center items-center gap-3 text-center p-4">
                <div className="p-4 bg-amber-500/10 rounded-full animate-pulse border border-amber-500/10">
                  <Sparkles className="w-8 h-8 text-amber-500" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-zinc-300">Prêt pour l'audit instantané</h4>
                  <p className="text-xs text-zinc-500 mt-1 max-w-sm">
                    Cliquez sur "Lancer l'audit" pour interroger l'IA Google Gemini. Elle effectuera une comparaison fine entre votre budget financier consommé et votre avancement physique.
                  </p>
                </div>
              </div>
            ) : (
              <div className="h-64 flex flex-col justify-center items-center gap-3 text-center p-4">
                <Loader2 className="w-10 h-10 animate-spin text-amber-500" />
                <div>
                  <h4 className="text-xs font-bold uppercase text-zinc-300">Analyse cognitive en cours...</h4>
                  <p className="text-xs text-zinc-500 mt-1 max-w-xs">
                    Comparaison des matrices comptables et des alertes de rupture d'approvisionnement SOCOCIM...
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-amber-500/5 p-3 rounded-lg border border-amber-500/10 mt-6 flex gap-2 items-center text-[10px] text-amber-500">
            <Scale className="w-4 h-4 flex-shrink-0" />
            <span>Moteur d'analyse budgétaire et d'alignement physique conforme aux critères des ingénieurs territoriaux.</span>
          </div>

        </div>

      </div>

    </div>
  );
}
