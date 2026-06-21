import React, { useState } from 'react';
import { InventoryMaterial, MaterialTransaction, MaterialCategory } from '../types';
import { 
  ArrowDownLeft, 
  ArrowUpRight, 
  Layers, 
  AlertTriangle, 
  Plus, 
  History,
  TrendingDown,
  Inbox
} from 'lucide-react';

interface InventoryProps {
  materials: InventoryMaterial[];
  transactions: MaterialTransaction[];
  onAddMaterial: (mat: InventoryMaterial) => void;
  onAddTransaction: (trans: MaterialTransaction) => void;
  isDarkMode: boolean;
}

const CATEGORY_ICONS: Record<MaterialCategory, string> = {
  CIMENT: '🧱',
  FER: '🍢',
  SABLE: '⏳',
  GRAVIER: '🪨',
  BOIS: '🪵',
  PEINTURE: '🎨',
  CARRELEUR: '🟫',
  AUTRE: '📦'
};

export default function InventoryModule({ materials, transactions, onAddMaterial, onAddTransaction, isDarkMode }: InventoryProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showTransactionForm, setShowTransactionForm] = useState(false);

  // New material states
  const [newName, setNewName] = useState('');
  const [newQuantity, setNewQuantity] = useState('100');
  const [newUnit, setNewUnit] = useState('Sacs');
  const [newMinLevel, setNewMinLevel] = useState('30');
  const [newCategory, setNewCategory] = useState<MaterialCategory>('CIMENT');

  // New transaction states
  const [transMaterialId, setTransMaterialId] = useState(materials[0]?.id || '');
  const [transType, setTransType] = useState<'ENTRY' | 'EXIT'>('EXIT');
  const [transQty, setTransQty] = useState('10');
  const [transBy, setTransBy] = useState('');
  const [transNotes, setTransNotes] = useState('');

  const handleCreateMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;

    const newMat: InventoryMaterial = {
      id: `mat-${Date.now()}`,
      siteId: 'site-1',
      category: newCategory,
      name: newName,
      stockRemaining: parseFloat(newQuantity) || 0,
      minStockAlert: parseFloat(newMinLevel) || 10,
      unit: newUnit,
    };

    onAddMaterial(newMat);
    
    // Clear
    setNewName('');
    setNewQuantity('100');
    setNewMinLevel('30');
    setShowAddForm(false);
  };

  const handleCreateTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transMaterialId || !transQty) return;

    const matchedMat = materials.find(m => m.id === transMaterialId);
    if (!matchedMat) return;

    const qtyNum = parseFloat(transQty) || 0;
    
    const newTrans: MaterialTransaction = {
      id: `trans-${Date.now()}`,
      materialId: transMaterialId,
      siteId: 'site-1',
      type: transType,
      quantity: qtyNum,
      date: new Date().toISOString().split('T')[0],
      user: transBy ? `${transBy} (${transNotes || 'Mouvement'})` : `Conducteur (${transNotes || 'Flux'})`
    };

    onAddTransaction(newTrans);
    
    // reset states
    setTransNotes('');
    setTransBy('');
    setShowTransactionForm(false);
  };

  const cardStyle = isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-gray-200 text-gray-900 shadow-sm';
  const textMuted = isDarkMode ? 'text-zinc-400' : 'text-gray-500';
  const inputStyle = isDarkMode 
    ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500' 
    : 'bg-white border-gray-300 text-gray-950 placeholder-gray-400';

  return (
    <div id="materials-module" className="space-y-6">
      
      {/* Header and top controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-amber-500">Stock & Matériaux</h1>
          <p className={`text-sm ${textMuted}`}>Gére l'approvisionnement (ciment, sables, rond de fer) et enregistre les bons d'entrée et de sortie.</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => {
              if (materials.length > 0 && !transMaterialId) {
                setTransMaterialId(materials[0].id);
              }
              setShowTransactionForm(!showTransactionForm);
              setShowAddForm(false);
            }}
            className="p-2 px-4 rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <History className="w-4 h-4" /> Acte Stock (In/Out)
          </button>
          <button
            onClick={() => {
              setShowAddForm(!showAddForm);
              setShowTransactionForm(false);
            }}
            className="p-2 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
          >
            <Plus className="w-4 h-4" /> Nouveau Matériau
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Form A: Catalogue Addition */}
        {showAddForm && (
          <div className={`p-5 rounded-xl border animate-fadeIn ${cardStyle}`}>
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500 mb-3">Ajouter une référence d'appro</h3>
            <form onSubmit={handleCreateMaterial} className="space-y-3">
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Désignation du Matériau</label>
                <input
                  type="text"
                  placeholder="Ex : Sococim Ciment CPJ 42.5"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className={`w-full text-xs p-2.5 rounded border outline-none ${inputStyle}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Catégorie BatiManager</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as MaterialCategory)}
                    className={`w-full text-xs p-2.5 rounded border focus:ring-1 focus:ring-amber-500 outline-none ${isDarkMode ? 'bg-zinc-800 text-white border-zinc-700' : 'bg-white border-gray-300'}`}
                  >
                    <option value="CIMENT">Ciment</option>
                    <option value="FER">Rond à Béton (Fer)</option>
                    <option value="SABLE">Sable fin / Grosseur</option>
                    <option value="GRAVIER">Gravier concassé</option>
                    <option value="BOIS">Bois & Coffrages</option>
                    <option value="PEINTURE">Peinture & Enduit</option>
                    <option value="AUTRE">Autre fourniture</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Unité</label>
                  <input
                    type="text"
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    placeholder="Sacs, Pièces, Tonnes"
                    className={`w-full text-xs p-2.5 rounded border outline-none ${inputStyle}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Quantité Initiale</label>
                  <input
                    type="number"
                    value={newQuantity}
                    onChange={(e) => setNewQuantity(e.target.value)}
                    className={`w-full text-xs p-2.5 rounded border outline-none ${inputStyle}`}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Seuil Alerte Sécurité</label>
                  <input
                    type="number"
                    value={newMinLevel}
                    onChange={(e) => setNewMinLevel(e.target.value)}
                    className={`w-full text-xs p-2.5 rounded border outline-none ${inputStyle}`}
                  />
                </div>
              </div>

              <button type="submit" className="w-full mt-2 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-xs cursor-pointer">
                Sauvegarder et Référencer
              </button>
            </form>
          </div>
        )}

        {/* Form B: Stock Movement Transaction */}
        {showTransactionForm && (
          <div className={`p-5 rounded-xl border animate-fadeIn ${cardStyle}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500">Enregistrer un mouvement de stock</h3>
              <button onClick={() => setShowTransactionForm(false)} className={`text-xs hover:underline ${textMuted}`}>Fermer [X]</button>
            </div>

            <form onSubmit={handleCreateTransaction} className="space-y-3">
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Sélectionner un matériau</label>
                <select
                  value={transMaterialId}
                  onChange={(e) => setTransMaterialId(e.target.value)}
                  className={`w-full text-xs p-2.5 rounded border focus:ring-1 focus:ring-amber-500 outline-none ${isDarkMode ? 'bg-zinc-800 text-white border-zinc-700' : 'bg-white border-gray-300'}`}
                >
                  {materials.map(m => (
                    <option key={m.id} value={m.id}>{m.name} ({m.stockRemaining} {m.unit} restants)</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Sens du Flux</label>
                  <select
                    value={transType}
                    onChange={(e) => setTransType(e.target.value as 'ENTRY' | 'EXIT')}
                    className={`w-full text-xs p-2.5 rounded border focus:ring-1 focus:ring-amber-500 outline-none ${isDarkMode ? 'bg-zinc-800 text-white border-zinc-700' : 'bg-white border-gray-300'}`}
                  >
                    <option value="ENTRY">📥 Entrée de Stocks (Livraison)</option>
                    <option value="EXIT">📤 Sortie de Stocks (Consommation)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Quantité déplacée</label>
                  <input
                    type="number"
                    value={transQty}
                    onChange={(e) => setTransQty(e.target.value)}
                    className={`w-full text-xs p-2.5 rounded border outline-none ${inputStyle}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Opérateur / Chauffeur</label>
                  <input
                    type="text"
                    placeholder="Ex: Babacar Diallo"
                    value={transBy}
                    onChange={(e) => setTransBy(e.target.value)}
                    className={`w-full text-xs p-2.5 rounded border outline-none ${inputStyle}`}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Commentaires</label>
                  <input
                    type="text"
                    placeholder="Ex: Coulage dalle niveau 3"
                    value={transNotes}
                    onChange={(e) => setTransNotes(e.target.value)}
                    className={`w-full text-xs p-2.5 rounded border outline-none ${inputStyle}`}
                  />
                </div>
              </div>

              <button type="submit" className="w-full mt-2 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-xs cursor-pointer">
                Soumettre le Bon de Stock
              </button>
            </form>
          </div>
        )}

      </div>

      {/* Grid displays: Alarm levels on left, Transaction journal on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column: Materials status catalogue */}
        <div className={`lg:col-span-7 p-6 rounded-2xl border ${cardStyle}`}>
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-amber-500 flex items-center gap-1.5 pb-2 border-b border-zinc-850">
            <Layers className="w-4 h-4 text-amber-500" /> Catalogue des consommables en stock
          </h3>

          <div className="space-y-3">
            {materials.length === 0 ? (
              <div className="p-12 text-center text-zinc-500 border border-dashed border-zinc-800 rounded-2xl">
                <Inbox className="w-10 h-10 mx-auto opacity-40 mb-2" />
                <p className="text-xs">Aucune référence d'appro enregistrée pour l'instant.</p>
              </div>
            ) : (
              materials.map((mat) => {
                const isLow = mat.stockRemaining <= mat.minStockAlert;
                const isCritical = mat.stockRemaining < (mat.minStockAlert / 2);
                
                return (
                  <div key={mat.id} className="p-3 rounded-xl bg-zinc-800/20 border border-zinc-800/60 flex justify-between items-center hover:border-amber-500/10 transition-all">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span>{CATEGORY_ICONS[mat.category] || '📦'}</span>
                        <span className="font-bold text-xs block text-zinc-200">{mat.name}</span>
                      </div>
                      <span className="text-[10px] block text-zinc-500">Seuil alerte de sécurité : {mat.minStockAlert} {mat.unit}</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span className={`text-sm font-black block ${isCritical ? 'text-rose-500 animate-pulse' : isLow ? 'text-yellow-500' : 'text-emerald-400'}`}>
                          {mat.stockRemaining} {mat.unit}
                        </span>
                        {isLow && (
                          <span className="text-[8px] font-extrabold uppercase text-yellow-500 tracking-wider flex items-center justify-end gap-1 mt-0.5">
                            <AlertTriangle className="w-2.5 h-2.5" strokeWidth={3} /> Alerte Seuil
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right column: Recent Transactions ledger */}
        <div className={`lg:col-span-5 p-6 rounded-2xl border ${cardStyle}`}>
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-zinc-855">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400">Journal des Flux Réveillés</h3>
            <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">🟢 Temps Réel</span>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto">
            {transactions.length === 0 ? (
              <p className="text-xs text-center p-8 text-zinc-655">Aucun flux de stock saisi aujourd'hui.</p>
            ) : (
              transactions.map((trans) => {
                // Find matching material
                const materialRef = materials.find(m => m.id === trans.materialId);
                const matName = materialRef ? materialRef.name : 'Matériau';
                const matUnit = materialRef ? materialRef.unit : 'Unités';

                return (
                  <div key={trans.id} className="p-2.5 rounded-lg bg-zinc-800/20 border border-zinc-800 text-[11px] flex justify-between items-center">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-1 rounded-full ${trans.type === 'ENTRY' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'}`}>
                        {trans.type === 'ENTRY' ? <ArrowDownLeft className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
                      </div>
                      <div>
                        <span className="font-bold block text-zinc-200 truncate max-w-[140px]">{matName}</span>
                        <span className="text-[10px] block text-zinc-500 truncate max-w-[180px]">{trans.user}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <strong className={`block font-black ${trans.type === 'ENTRY' ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {trans.type === 'ENTRY' ? '+' : '-'}{trans.quantity} {matUnit}
                      </strong>
                      <span className="text-[8px] text-zinc-500 block">{trans.date}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
