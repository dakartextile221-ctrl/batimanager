import React, { useState } from 'react';
import { SiteExpense, ExpenseCategory } from '../types';
import { 
  Receipt, 
  Plus, 
  TrendingUp, 
  Trash, 
  Calendar, 
  Coins, 
  Paperclip, 
  DollarSign, 
  ArrowUpRight 
} from 'lucide-react';

interface FinancialsProps {
  expenses: SiteExpense[];
  onAddExpense: (expense: SiteExpense) => void;
  isDarkMode: boolean;
}

const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  MAIN_DOEUVRE: "👷 Main d'œuvre / Journaliers",
  MATERIAUX: "🧱 Matériaux d'Infrastructures",
  TRANSPORT: "🚛 Logistique / Transport",
  LOCATION_MATERIEL: "🏗️ Location Engins & Équipements",
  CARBURANT: "⛽ Carburant & Énergie",
  DIVERS: "⚙️ Divers / Administratif"
};

export default function FinancialsModule({ expenses, onAddExpense, isDarkMode }: FinancialsProps) {
  const [showForm, setShowForm] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('45000');
  const [category, setCategory] = useState<ExpenseCategory>('CARBURANT');
  const [notes, setNotes] = useState('');

  const handleCreateExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;

    const newExp: SiteExpense = {
      id: `exp-${Date.now()}`,
      siteId: 'site-1',
      category,
      amount: parseFloat(amount) || 20000,
      description: notes ? `${title} (Réf: ${notes})` : title,
      date: new Date().toISOString().split('T')[0],
    };

    onAddExpense(newExp);
    
    // clear
    setTitle('');
    setAmount('45000');
    setNotes('');
    setShowForm(false);
  };

  const totalSum = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const formatCurrency = (amt: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 }).format(amt).replace('XOF', 'FCFA');
  };

  const cardStyle = isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-gray-200 text-gray-900 shadow-sm';
  const textMuted = isDarkMode ? 'text-zinc-400' : 'text-gray-500';
  const inputStyle = isDarkMode 
    ? 'bg-zinc-800 border-zinc-700 text-zinc-100 placeholder-zinc-500' 
    : 'bg-white border-gray-300 text-gray-950 placeholder-gray-400';

  return (
    <div id="financials-module" className="space-y-6">
      
      {/* Header card */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-amber-500 font-sans">Dépenses opérationnelles</h1>
          <p className={`text-sm ${textMuted}`}>Enregistrez les transactions, les frais de transport et de carburant pour auditer le budget mobilisé.</p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-amber-605 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md transition-colors"
        >
          <Plus className="w-4 h-4" /> Enregistrer Frais
        </button>
      </div>

      {/* Stats summaries Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`p-4 rounded-xl border flex justify-between items-center ${cardStyle}`}>
          <div>
            <span className={`block text-[10px] uppercase font-bold text-zinc-500`}>Volume Dépensé</span>
            <span className="text-xl font-bold text-amber-500 mt-1 block">{formatCurrency(totalSum)}</span>
          </div>
          <div className="p-2.5 bg-rose-500/10 rounded-xl">
            <Receipt className="w-5 h-5 text-rose-500" />
          </div>
        </div>
        
        <div className={`p-4 rounded-xl border flex justify-between items-center ${cardStyle}`}>
          <div>
            <span className={`block text-[10px] uppercase font-bold text-zinc-500`}>Nombre Transactions</span>
            <span className="text-xl font-bold text-zinc-100 mt-1 block">{expenses.length} justificatifs</span>
          </div>
          <div className="p-2.5 bg-amber-500/10 rounded-xl">
            <Coins className="w-5 h-5 text-amber-500" />
          </div>
        </div>

        <div className={`p-4 rounded-xl border flex justify-between items-center ${cardStyle}`}>
          <div>
            <span className={`block text-[10px] uppercase font-bold text-zinc-500`}>Audit & Contrôle fiscal</span>
            <span className="text-xs font-semibold text-emerald-400 mt-1 block">TVA calculée 18% inclusive</span>
          </div>
          <div className="p-2.5 bg-emerald-500/10 rounded-xl">
            <ArrowUpRight className="w-5 h-5 text-emerald-500" />
          </div>
        </div>
      </div>

      {/* New Invoice Form container */}
      {showForm && (
        <div className={`p-6 rounded-xl border animate-fadeIn ${cardStyle}`}>
          <div className="flex justify-between items-center mb-4 border-b border-zinc-800 pb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500">Ajouter un justificatif de dépense</h3>
            <button onClick={() => setShowForm(false)} className={`text-xs hover:underline ${textMuted}`}>Fermer [X]</button>
          </div>

          <form onSubmit={handleCreateExpense} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Désignation du Frais *</label>
              <input
                type="text"
                required
                placeholder="Ex: Plein gasoil camion Berliet"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Montant TTC (FCFA) *</label>
              <input
                type="number"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Catégorie Comptable *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                className={`w-full text-xs p-2.5 rounded-lg border focus:ring-1 focus:ring-amber-500 outline-none ${isDarkMode ? 'bg-zinc-800 text-white border-zinc-700' : 'bg-white border-gray-300'}`}
              >
                {Object.entries(CATEGORY_LABELS).map(([key, val]) => (
                  <option key={key} value={key}>{val}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Référence fac./devis</label>
              <input
                type="text"
                placeholder="Ex: Facture N° 890"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
              />
            </div>

            <div className="md:col-span-4 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg text-xs cursor-pointer shadow-md"
              >
                Archiver et valider la transaction
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Expenses list panel */}
      <div className={`p-6 rounded-xl border overflow-x-auto ${cardStyle}`}>
        <h4 className="text-xs font-black uppercase tracking-wider text-zinc-400 mb-4">Grand journal de facturation</h4>

        <table className="w-full text-left border-collapse" style={{ minWidth: '600px' }}>
          <thead>
            <tr className="border-b border-zinc-800 text-xs text-zinc-400 uppercase font-bold">
              <th className="pb-3">Désignation</th>
              <th className="pb-3">Catégorie</th>
              <th className="pb-3">Date d'enregistrement</th>
              <th className="pb-3">Archivé par</th>
              <th className="pb-3 text-right">Montant TTC (FCFA)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/40 text-xs">
            {expenses.map((exp) => (
              <tr key={exp.id} className="hover:bg-zinc-800/10 transition-colors">
                <td className="py-4">
                  <span className="font-bold block">{exp.description}</span>
                </td>
                <td className="py-4">
                  <span className="p-1 px-2 text-[10px] font-bold rounded-full bg-zinc-800 text-zinc-300 border border-zinc-750">
                    {CATEGORY_LABELS[exp.category]}
                  </span>
                </td>
                <td className="py-4">
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-zinc-500" /> {exp.date}</span>
                </td>
                <td className="py-4 text-zinc-400">
                  <span>Comptabilité BatiManager</span>
                </td>
                <td className="py-4 text-right font-black text-amber-500 text-sm">
                  {formatCurrency(exp.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
