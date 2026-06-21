import React, { useState } from 'react';
import { 
  Settings, 
  Building2, 
  Scale, 
  ShieldCheck, 
  KeyRound, 
  Save, 
  UserPlus, 
  CheckCircle2,
  FileBadge
} from 'lucide-react';

interface SettingsProps {
  isDarkMode: boolean;
}

export default function SettingsModule({ isDarkMode }: SettingsProps) {
  const [success, setSuccess] = useState('');

  // Enterprise details states
  const [corpName, setCorpName] = useState('BatiManager Teranga S.A.R.L.');
  const [corpCity, setCorpCity] = useState('Dakar, Point E');
  const [currency, setCurrency] = useState('XOF');
  const [vatRate, setVatRate] = useState('18');
  const [apiStatus, setApiStatus] = useState('ON_LINE');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess('Configuration de l\'entreprise BatiManager enregistrée avec succès.');
    setTimeout(() => setSuccess(''), 3000);
  };

  const cardStyle = isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-gray-200 text-gray-900 shadow-sm';
  const textMuted = isDarkMode ? 'text-zinc-400' : 'text-gray-500';
  const inputStyle = isDarkMode 
    ? 'bg-zinc-800 border-zinc-700 text-white' 
    : 'bg-white border-gray-300 text-zinc-950';

  return (
    <div id="settings-module" className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-amber-500">Paramètres de l'application</h1>
          <p className={`text-sm ${textMuted}`}>Configurez les coordonnées de facturation de l'entreprise, les taxes nationales et gérez les clés d'accès.</p>
        </div>
      </div>

      {success && (
        <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Form Settings coordinates */}
        <div className={`lg:col-span-7 p-6 rounded-2xl border ${cardStyle}`}>
          <h3 className="text-xs font-black uppercase tracking-wider text-amber-500 flex items-center gap-1.5 mb-4 border-b border-zinc-800/60 pb-2">
            <Building2 className="w-4 h-4" /> Identité de l'Entreprise BTP
          </h3>

          <form onSubmit={handleSaveSettings} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Raison Sociale / Nom d'enseigne</label>
                <input
                  type="text"
                  value={corpName}
                  onChange={(e) => setCorpName(e.target.value)}
                  className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Siège Social / Ville d'ancrage</label>
                <input
                  type="text"
                  value={corpCity}
                  onChange={(e) => setCorpCity(e.target.value)}
                  className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Devise monétaire par défaut</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className={`w-full text-xs p-2.5 rounded-lg border focus:ring-1 focus:ring-amber-500 outline-none ${isDarkMode ? 'bg-zinc-800 text-white border-zinc-700' : 'bg-white border-gray-300'}`}
                >
                  <option value="XOF">FCFA (Franc CFA - BCEAO)</option>
                  <option value="EUR">EUR (€ - Euro)</option>
                  <option value="USD">USD ($ - Dollars US)</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Taux TVA légal (%)</label>
                <input
                  type="number"
                  value={vatRate}
                  onChange={(e) => setVatRate(e.target.value)}
                  className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Statut d'intégration API</label>
                <span className="p-2 py-2.5 block rounded-lg bg-zinc-800/50 border border-zinc-800 font-extrabold text-[11px] text-emerald-400">
                  ⚡ Serveur Cloud Run En Ligne
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-extrabold rounded-lg text-xs cursor-pointer shadow-md flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                Sauvegarder les Paramètres
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Roles & Privileges table overview */}
        <div className={`lg:col-span-5 p-6 rounded-2xl border space-y-4 ${cardStyle}`}>
          <h3 className="text-xs font-black uppercase tracking-wider text-amber-500 flex items-center gap-1.5 border-b border-zinc-800/60 pb-2">
            <ShieldCheck className="w-4 h-4" /> Matrice des Droits d'Accès BatiManager
          </h3>

          <p className="text-[11px] text-zinc-400 leading-relaxed">
            Consultez les privilèges techniques alloués aux 5 rôles clés de la plate-forme BatiManager conformes à votre structure :
          </p>

          <div className="space-y-2 text-xs">
            <div className="p-2 rounded bg-zinc-800/30 border border-zinc-800/40 flex justify-between items-center">
              <div>
                <strong className="block text-amber-500">🛠️ Administrateur</strong>
                <span className="text-[10px] text-zinc-500">Droits d'écriture absolus sur l'application</span>
              </div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase">Super-utilisateur</span>
            </div>

            <div className="p-2 rounded bg-zinc-800/30 border border-zinc-800/40 flex justify-between items-center">
              <div>
                <strong className="block text-indigo-400">📈 Directeur</strong>
                <span className="text-[10px] text-zinc-500">Visualise l'avancement global d'un clin d'œil</span>
              </div>
              <span className="text-[10px] font-bold text-indigo-400 uppercase">Lecture & Rapports</span>
            </div>

            <div className="p-2 rounded bg-zinc-800/30 border border-zinc-800/40 flex justify-between items-center">
              <div>
                <strong className="block text-teal-400">👷 Chef de Chantier (Conducteur de travaux)</strong>
                <span className="text-[10px] text-zinc-500">Pointage des présences, photos avant/après, stocks</span>
              </div>
              <span className="text-[10px] font-bold text-teal-400 uppercase">Acteur Local</span>
            </div>

            <div className="p-2 rounded bg-zinc-800/30 border border-zinc-800/40 flex justify-between items-center">
              <div>
                <strong className="block text-yellow-400">💼 Comptable</strong>
                <span className="text-[10px] text-zinc-500">Valide les avances, paie les salaires finaux, factures</span>
              </div>
              <span className="text-[10px] font-bold text-yellow-500 uppercase">Valideur Trésor</span>
            </div>

            <div className="p-2 rounded bg-zinc-800/30 border border-zinc-800/40 flex justify-between items-center">
              <div>
                <strong className="block text-zinc-300 font-bold">👷‍♂️ Ouvrier</strong>
                <span className="text-[10px] text-zinc-500">Se connecte uniquement pour observer son bulletin</span>
              </div>
              <span className="text-[10px] font-bold text-zinc-400 uppercase">Espace Perso</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
