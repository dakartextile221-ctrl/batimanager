import React, { useState } from 'react';
import { 
  Building, 
  MapPin, 
  Clock, 
  DollarSign, 
  User, 
  Paperclip, 
  Layers, 
  Plus, 
  Activity, 
  CheckCircle2, 
  AlertCircle, 
  Users, 
  Calendar, 
  FileText, 
  Image as ImageIcon, 
  Eye, 
  Trash,
  ArrowRight,
  UploadCloud
} from 'lucide-react';
import { 
  ConstructionSite, 
  SitePhase, 
  Employee, 
  SiteExpense, 
  SitePhoto, 
  SiteDocument, 
  SiteActivityLog,
  SiteStatus
} from '../types';

interface SitesModuleProps {
  sites: ConstructionSite[];
  phases: SitePhase[];
  employees: Employee[];
  documents: SiteDocument[];
  photos: SitePhoto[];
  activityLogs: SiteActivityLog[];
  currentUserRole: string;
  onAddSite: (site: ConstructionSite) => void;
  onUpdateSiteStatus: (siteId: string, status: SiteStatus) => void;
  onUpdatePhaseProgress: (phaseId: string, progress: number) => void;
  onAddPhoto: (photo: SitePhoto) => void;
  onAddDocument: (doc: SiteDocument) => void;
  onAddActivityLog: (siteId: string, action: string) => void;
  isDarkMode: boolean;
}

export default function SitesModule({
  sites,
  phases,
  employees,
  documents,
  photos,
  activityLogs,
  currentUserRole,
  onAddSite,
  onUpdateSiteStatus,
  onUpdatePhaseProgress,
  onAddPhoto,
  onAddDocument,
  onAddActivityLog,
  isDarkMode
}: SitesModuleProps) {
  
  const [selectedSiteId, setSelectedSiteId] = useState<string>(sites[0]?.id || '');
  const [activeSubTab, setActiveSubTab] = useState<'progress' | 'labor' | 'docs' | 'photos' | 'logs'>('progress');
  const [showAddSiteForm, setShowAddSiteForm] = useState(false);

  // New site form states
  const [newName, setNewName] = useState('');
  const [newClient, setNewClient] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newBudget, setNewBudget] = useState('150000000');
  const [newManager, setNewManager] = useState('');
  const [newStartDate, setNewStartDate] = useState('2026-06-15');
  const [newEndDate, setNewEndDate] = useState('2026-12-30');
  const [newDesc, setNewDesc] = useState('');

  // Simulated Upload State
  const [uploadProgress, setUploadProgress] = useState(false);
  const [docName, setDocName] = useState('');
  const [docType, setDocType] = useState<'CONTRACT' | 'PLAN' | 'DEVIS' | 'INVOICE' | 'REPORT'>('PLAN');

  // Preview Modal States
  const [previewDoc, setPreviewDoc] = useState<SiteDocument | null>(null);
  const [previewPhoto, setPreviewPhoto] = useState<SitePhoto | null>(null);

  // Filter components relevant to selected site
  const activeSite = sites.find(s => s.id === selectedSiteId) || sites[0];
  const sitePhases = phases.filter(p => p.siteId === selectedSiteId);
  const siteDocs = documents.filter(d => d.siteId === selectedSiteId);
  const sitePhotos = photos.filter(p => p.siteId === selectedSiteId);
  const siteLogs = activityLogs.filter(l => l.siteId === selectedSiteId);

  // Average progress calculation based on active site phases
  const siteProgressAvg = sitePhases.length > 0
    ? Math.round(sitePhases.reduce((acc, curr) => acc + curr.progress, 0) / sitePhases.length)
    : 0;

  const handleCreateSite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newClient || !newAddress) return;

    const newSite: ConstructionSite = {
      id: `site-${Date.now()}`,
      name: newName,
      client: newClient,
      address: newAddress,
      startDate: newStartDate,
      endDateExpected: newEndDate,
      budget: parseFloat(newBudget) || 120000000,
      managerName: newManager || 'Cheikh Tidiane Sarr',
      description: newDesc,
      status: 'PREPARATION'
    };

    onAddSite(newSite);
    onAddActivityLog(newSite.id, "Initialisation du nouveau chantier");
    setSelectedSiteId(newSite.id);
    setShowAddSiteForm(false);
    
    // reset form
    setNewName('');
    setNewClient('');
    setNewAddress('');
    setNewBudget('150000000');
    setNewManager('');
    setNewStartDate('2026-06-15');
    setNewEndDate('2026-12-30');
    setNewDesc('');
  };

  const handleStatusChange = (status: SiteStatus) => {
    if (!activeSite) return;
    onUpdateSiteStatus(activeSite.id, status);
    onAddActivityLog(activeSite.id, `Statut du chantier modifié à: ${status}`);
  };

  const handleSimulateUploadDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName) return;
    setUploadProgress(true);
    setTimeout(() => {
      const newDoc: SiteDocument = {
        id: `doc-${Date.now()}`,
        siteId: selectedSiteId,
        name: docName.endsWith('.pdf') ? docName : `${docName}.pdf`,
        type: docType,
        fileSize: `${(Math.random() * 8 + 1).toFixed(1)} MB`,
        uploadedAt: new Date().toISOString().split('T')[0],
        url: '#'
      };
      onAddDocument(newDoc);
      onAddActivityLog(selectedSiteId, `Document téléversé : ${newDoc.name}`);
      setDocName('');
      setUploadProgress(false);
    }, 1000);
  };

  const handleSimulateUploadPhoto = () => {
    const categories: Array<'AVANT' | 'APRES' | 'PROGRESS'> = ['PROGRESS', 'AVANT', 'APRES'];
    const selectedCat = categories[Math.floor(Math.random() * categories.length)];
    const titles = ["Contrôle ouvrage escalier", "Niveau dalle supérieur", "Inspection goulotte", "Façade R+5"];
    const randomTitle = titles[Math.floor(Math.random() * titles.length)];

    const geoCoords = [
      "14.7118° N, 17.4725° W (Dakar)", 
      "14.6934° N, 17.4475° W", 
      "14.7210° N, 17.4589° W"
    ];

    const newPhoto: SitePhoto = {
      id: `photo-${Date.now()}`,
      siteId: selectedSiteId,
      title: `${randomTitle} (${selectedCat})`,
      category: selectedCat,
      imageUrl: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80',
      date: new Date().toISOString().split('T')[0],
      coordinates: geoCoords[Math.floor(Math.random() * geoCoords.length)]
    };

    onAddPhoto(newPhoto);
    onAddActivityLog(selectedSiteId, `Photo géolocalisée ajoutée : ${newPhoto.title}`);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 }).format(amount).replace('XOF', 'FCFA');
  };

  const cardStyle = isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-gray-200 text-gray-900 shadow-sm';
  const textMuted = isDarkMode ? 'text-zinc-400' : 'text-gray-500';
  const inputStyle = isDarkMode 
    ? 'bg-zinc-800 border-zinc-700 text-zinc-100 placeholder-zinc-500' 
    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400';

  return (
    <div id="sites-module" className="space-y-6">

      {/* Sites Tabs selection & creation bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
          {sites.map((site) => (
            <button
              key={site.id}
              onClick={() => setSelectedSiteId(site.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedSiteId === site.id
                  ? 'bg-amber-600 text-white shadow-md'
                  : isDarkMode ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {site.name}
            </button>
          ))}
        </div>

        {currentUserRole !== 'EMPLOYEE' && (
          <button
            onClick={() => setShowAddSiteForm(!showAddSiteForm)}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-amber-500 border border-amber-500/20 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Nouveau Chantier
          </button>
        )}
      </div>

      {/* Add Site Form Box */}
      {showAddSiteForm && (
        <div className={`p-6 rounded-xl border animate-fadeIn ${cardStyle}`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-amber-500 uppercase tracking-wider">Créer un nouveau chantier BTP</h3>
            <button onClick={() => setShowAddSiteForm(false)} className={`text-xs hover:underline ${textMuted}`}>Fermer</button>
          </div>
          
          <form onSubmit={handleCreateSite} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Nom du Chantier *</label>
              <input 
                type="text" 
                required 
                placeholder="Exemple: Immeuble Saly R+2" 
                value={newName} 
                onChange={(e) => setNewName(e.target.value)} 
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`} 
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Budget Total (FCFA) *</label>
              <input 
                type="number" 
                required 
                value={newBudget} 
                onChange={(e) => setNewBudget(e.target.value)} 
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`} 
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Maître d'Ouvrage / Client *</label>
              <input 
                type="text" 
                required 
                placeholder="Exemple: SCI Teranga" 
                value={newClient} 
                onChange={(e) => setNewClient(e.target.value)} 
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`} 
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Adresse Complète *</label>
              <input 
                type="text" 
                required 
                placeholder="Exemple: Mbour, Dakar" 
                value={newAddress} 
                onChange={(e) => setNewAddress(e.target.value)} 
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`} 
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Conducteur de Travaux (Manager) *</label>
              <input 
                type="text" 
                placeholder="Exemple: Babacar Ndiaye" 
                value={newManager} 
                onChange={(e) => setNewManager(e.target.value)} 
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`} 
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Date de démarrage</label>
              <input 
                type="date" 
                value={newStartDate} 
                onChange={(e) => setNewStartDate(e.target.value)} 
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`} 
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Livraison prévue</label>
              <input 
                type="date" 
                value={newEndDate} 
                onChange={(e) => setNewEndDate(e.target.value)} 
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`} 
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Descriptif & Objectifs Techniques</label>
              <textarea 
                rows={2} 
                placeholder="Spécifications béton, fondations spéciales, raccordements..." 
                value={newDesc} 
                onChange={(e) => setNewDesc(e.target.value)} 
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`} 
              />
            </div>

            <div className="md:col-span-3 pt-2">
              <button 
                type="submit" 
                className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg text-xs"
              >
                Créer la Fiche de Chantier
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Active Site Resume Panel */}
      {activeSite && (
        <div className={`p-6 rounded-xl border ${cardStyle}`}>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6 border-b border-zinc-800/20 pb-4">
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Building className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg font-bold">{activeSite.name}</h2>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-zinc-400" /> {activeSite.address}</span>
                <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-zinc-400" /> Resp: {activeSite.managerName}</span>
              </div>
            </div>

            {/* Change Status select box inside app */}
            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="block text-[10px] text-zinc-400 uppercase font-bold">Avancement Moyen</span>
                <span className="text-lg font-black text-amber-500">{siteProgressAvg}%</span>
              </div>
              
              <div className="flex flex-col">
                <span className="text-[9px] uppercase font-bold text-zinc-400 mb-1">Statut Actualisé</span>
                {currentUserRole !== 'EMPLOYEE' ? (
                  <select
                    value={activeSite.status}
                    onChange={(e) => handleStatusChange(e.target.value as SiteStatus)}
                    className={`text-xs p-1.5 rounded-lg border font-semibold bg-transparent ${isDarkMode ? 'border-zinc-700 text-white bg-zinc-900' : 'border-gray-300 text-gray-950'}`}
                  >
                    <option value="PREPARATION">Préfabrication / Préparation</option>
                    <option value="IN_PROGRESS">En cours d'exécution</option>
                    <option value="SUSPENDED">Arrêt technique / Suspendu</option>
                    <option value="DONE">Travaux achevés</option>
                    <option value="DELIVERED">Remis / Livré au client</option>
                  </select>
                ) : (
                  <span className="p-1 px-3.5 bg-amber-500/10 text-amber-400 text-xs font-bold rounded-full border border-amber-500/10">
                    {activeSite.status}
                  </span>
                )}
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className={`p-3 rounded-lg border ${isDarkMode ? 'bg-zinc-800/40 border-zinc-800' : 'bg-gray-50 border-gray-100'}`}>
              <span className={`block text-[10px] uppercase font-bold ${textMuted}`}>Maître d'Ouvrage</span>
              <span className="text-xs font-semibold">{activeSite.client}</span>
            </div>
            <div className={`p-3 rounded-lg border ${isDarkMode ? 'bg-zinc-800/40 border-zinc-800' : 'bg-gray-50 border-gray-100'}`}>
              <span className={`block text-[10px] uppercase font-bold ${textMuted}`}>Date de Démarrage</span>
              <span className="text-xs font-semibold flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {activeSite.startDate}</span>
            </div>
            <div className={`p-3 rounded-lg border ${isDarkMode ? 'bg-zinc-800/40 border-zinc-800' : 'bg-gray-50 border-gray-100'}`}>
              <span className={`block text-[10px] uppercase font-bold ${textMuted}`}>Échéance contractuelle</span>
              <span className="text-xs font-semibold flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {activeSite.endDateExpected}</span>
            </div>
            <div className={`p-3 rounded-lg border ${isDarkMode ? 'bg-zinc-800/40 border-zinc-800' : 'bg-gray-50 border-gray-100'}`}>
              <span className={`block text-[10px] uppercase font-bold ${textMuted}`}>Budget Mobilisé</span>
              <span className="text-xs font-semibold text-amber-500">{formatCurrency(activeSite.budget)}</span>
            </div>
          </div>

          <p className={`text-xs ${textMuted} italic bg-amber-500/5 p-3 rounded-lg mb-6 border border-amber-500/5`}>
            <strong>Note de cadrage :</strong> {activeSite.description || "Aucune note complémentaire."}
          </p>

          {/* Sub Tab Navigation for Site Details */}
          <div className="border-b border-zinc-700/50 mb-6 flex gap-1 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveSubTab('progress')}
              className={`px-4 py-2.5 text-xs font-bold whitespace-nowrap border-b-2 cursor-pointer transition-colors ${
                activeSubTab === 'progress'
                  ? 'border-amber-500 text-amber-500'
                  : 'border-transparent hover:text-amber-500'
              }`}
            >
              📈 Avancement des Phases
            </button>
            <button
              onClick={() => setActiveSubTab('labor')}
              className={`px-4 py-2.5 text-xs font-bold whitespace-nowrap border-b-2 cursor-pointer transition-colors ${
                activeSubTab === 'labor'
                  ? 'border-amber-500 text-amber-500'
                  : 'border-transparent hover:text-amber-500'
              }`}
            >
              👷‍♂️ Personnel Rattaché
            </button>
            <button
              onClick={() => setActiveSubTab('docs')}
              className={`px-4 py-2.5 text-xs font-bold whitespace-nowrap border-b-2 cursor-pointer transition-colors ${
                activeSubTab === 'docs'
                  ? 'border-amber-500 text-amber-500'
                  : 'border-transparent hover:text-amber-500'
              }`}
            >
              📁 Documentation (Plans & Devis)
            </button>
            <button
              onClick={() => setActiveSubTab('photos')}
              className={`px-4 py-2.5 text-xs font-bold whitespace-nowrap border-b-2 cursor-pointer transition-colors ${
                activeSubTab === 'photos'
                  ? 'border-amber-500 text-amber-500'
                  : 'border-transparent hover:text-amber-500'
              }`}
            >
              📸 Galerie Avant / Après
            </button>
            <button
              onClick={() => setActiveSubTab('logs')}
              className={`px-4 py-2.5 text-xs font-bold whitespace-nowrap border-b-2 cursor-pointer transition-colors ${
                activeSubTab === 'logs'
                  ? 'border-amber-500 text-amber-500'
                  : 'border-transparent hover:text-amber-500'
              }`}
            >
              📝 Journal d'Activité
            </button>
          </div>

          {/* Sub Tab Panel Content */}
          
          {/* Sub Tab 1: Progress Phases & Timeline */}
          {activeSubTab === 'progress' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500">Chronologie & Avancement physique</span>
                <span className="text-[10px] text-zinc-400 italic">Modifier les curseurs d'étape recalcule automatiquement l'avancement global</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Milestone Sliders */}
                <div className="space-y-4">
                  {sitePhases.map((phase) => {
                    const hasDelay = new Date(phase.dateExpected) < new Date('2026-06-15') && phase.progress < 100;
                    
                    return (
                      <div key={phase.id} className="p-3 rounded-lg bg-zinc-800/30 border border-zinc-800 flex flex-col justify-between space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-xs font-bold block">{phase.name}</span>
                            <span className={`text-[10px] block ${textMuted}`}>Resp: {phase.managerName}</span>
                          </div>
                          
                          <div className="flex flex-col items-end">
                            <span className={`text-xs p-1 rounded font-bold uppercase ${
                              phase.progress === 100 
                                ? 'bg-emerald-500/10 text-emerald-400' 
                                : phase.progress > 0 ? 'bg-amber-500/10 text-amber-500' : 'bg-zinc-700/20 text-zinc-400'
                            }`}>
                              {phase.progress === 100 ? "Achevé" : phase.progress > 0 ? "En Cours" : "À Faire"}
                            </span>
                            {hasDelay && (
                              <span className="flex items-center gap-1 text-[8px] text-rose-500 mt-1 font-bold">
                                <AlertCircle className="w-2.5 h-2.5" /> Retard détecté
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Interactive Slide Progress Adjustment */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px]">
                            <span className={textMuted}>Pourcentage physique :</span>
                            <span className="font-bold text-amber-500">{phase.progress}%</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="range"
                              min="0"
                              max="100"
                              step="5"
                              disabled={currentUserRole === 'EMPLOYEE'}
                              value={phase.progress}
                              onChange={(e) => {
                                onUpdatePhaseProgress(phase.id, parseInt(e.target.value));
                                if (parseInt(e.target.value) === 100) {
                                  onAddActivityLog(selectedSiteId, `Phase validée à 100% : ${phase.name}`);
                                }
                              }}
                              className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-600"
                            />
                          </div>
                        </div>

                        <div className="flex justify-between text-[9px] text-zinc-400 pt-1 border-t border-zinc-800">
                          <span>Estimé : {phase.dateExpected}</span>
                          {phase.dateReal && <span className="text-emerald-400">Réalisé : {phase.dateReal}</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Vertical Visual Timeline */}
                <div className="p-4 rounded-xl bg-zinc-800/10 border border-zinc-800/50 flex flex-col justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-4 text-zinc-400">Timeline du Projet</h4>
                  
                  <div className="relative border-l-2 border-amber-600/30 ml-4 space-y-6">
                    {sitePhases.map((phase) => (
                      <div key={phase.id} className="relative pl-6">
                        {/* Dot indicator */}
                        <div className={`absolute -left-1.5 top-1 w-3.5 h-3.5 rounded-full border-2 ${
                          phase.progress === 100 
                            ? 'bg-emerald-500 border-emerald-300' 
                            : phase.progress > 0 ? 'bg-amber-500 border-amber-300 animate-pulse' : 'bg-zinc-800 border-zinc-600'
                        }`} />

                        <div className="text-xs">
                          <span className="font-bold block">{phase.name}</span>
                          <span className={`${textMuted} text-[10px]`}>Jalon final : {phase.dateExpected}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-3 rounded-lg bg-amber-500/10 text-amber-400 text-xs flex items-center gap-2 border border-amber-500/10">
                    <Activity className="w-4 h-4" />
                    <span>L'avancement général recalculé du chantier principal est de {siteProgressAvg}%.</span>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Sub Tab 2: Affected Workforce */}
          {activeSubTab === 'labor' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500">Artisans et Sous-Traitants affectés à ce chantier</span>
                <span className="text-[10px] text-zinc-400">Total : {employees.length} artisans qualifiés</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {employees.map((emp) => (
                  <div key={emp.id} className="p-3 rounded-lg bg-zinc-800/30 border border-zinc-800/50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img 
                        src={emp.photo || "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=50&h=50&q=80"} 
                        alt={emp.firstName} 
                        className="w-10 h-10 rounded-full object-cover border border-amber-500/30" 
                      />
                      <div>
                        <span className="text-xs font-bold block">{emp.firstName} {emp.lastName}</span>
                        <span className="text-[10px] px-2 py-0.5 mt-1 inline-block rounded-full bg-zinc-800 text-amber-500 border border-zinc-700 font-bold">
                          👷 {emp.category}
                        </span>
                      </div>
                    </div>
                    <div className="text-right text-xs">
                      <span className="block text-zinc-400 text-[10px]">Taux journalier</span>
                      <span className="font-bold text-amber-500">{formatCurrency(emp.dailyWage)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sub Tab 3: Documentation Checklist */}
          {activeSubTab === 'docs' && (
            <div className="space-y-6">
              
              {/* Televerser form */}
              {currentUserRole !== 'EMPLOYEE' && (
                <div className="p-4 rounded-xl border border-zinc-800/80 bg-zinc-800/10">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5">
                    <UploadCloud className="w-4 h-4" />
                    Centraliser un nouveau document / plan PDF
                  </h4>

                  <form onSubmit={handleSimulateUploadDoc} className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-zinc-400 mb-1">Nom du fichier</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Ex: Plan_Escalier_R2_v2" 
                        value={docName} 
                        onChange={(e) => setDocName(e.target.value)}
                        className={`w-full text-xs p-2 rounded border focus:ring-1 focus:ring-amber-500 outline-none ${inputStyle}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-zinc-400 mb-1">Type de Document</label>
                      <select 
                        value={docType} 
                        onChange={(e) => setDocType(e.target.value as any)}
                        className={`w-full text-xs p-2 rounded border focus:ring-1 focus:ring-amber-500 outline-none ${isDarkMode ? 'bg-zinc-800 text-white border-zinc-700' : 'bg-white border-gray-300'}`}
                      >
                        <option value="PLAN">📐 Plan d'ingénierie / Architectural</option>
                        <option value="CONTRACT">🤝 Contrat Maître d'ouvrage / ST</option>
                        <option value="DEVIS">📋 Devis quantitatif estimatif (DQE)</option>
                        <option value="INVOICE">🧾 Facture fournisseur / Bon de livraison</option>
                        <option value="REPORT">📑 Rapport technique externe</option>
                      </select>
                    </div>
                    <div>
                      <button 
                        type="submit" 
                        disabled={uploadProgress}
                        className="w-full py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-xs cursor-pointer"
                      >
                        {uploadProgress ? "Envoi du PDF..." : "Sauvegarder et Indexer"}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Document Registry List */}
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-500 block">Dossiers et Plans administratifs rattachés</span>
                
                {siteDocs.map((doc) => (
                  <div key={doc.id} className="p-3 rounded-lg border border-zinc-800/50 bg-zinc-800/10 flex justify-between items-center hover:border-amber-500/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="bg-amber-600/10 p-2 rounded border border-amber-500/20">
                        <FileText className="w-5 h-5 text-amber-500" />
                      </div>
                      <div>
                        <span className="text-xs font-bold block hover:underline hover:text-amber-500 cursor-pointer" onClick={() => setPreviewDoc(doc)}>
                          {doc.name}
                        </span>
                        <span className="text-[10px] text-zinc-500 flex items-center gap-2">
                          <span>{doc.type}</span>
                          <span>•</span>
                          <span>{doc.fileSize}</span>
                          <span>•</span>
                          <span>Indexé le : {doc.uploadedAt}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setPreviewDoc(doc)}
                        className="p-1 px-3 text-[10px] font-bold bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-amber-400 rounded cursor-pointer"
                      >
                        Aperçu
                      </button>
                      <a 
                        href="#download" 
                        className="p-1 px-2 text-[10px] font-bold bg-amber-600 text-white rounded hover:bg-amber-700"
                        onClick={(e) => { e.preventDefault(); alert(`Téléchargement simulé de ${doc.name} (${doc.fileSize})`); }}
                      >
                        Télécharger
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Document Previewer Modal */}
              {previewDoc && (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className={`w-full max-w-lg p-6 rounded-2xl border shadow-2xl relative ${isDarkMode ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-white border-zinc-300 text-gray-950'}`}>
                    <div className="flex justify-between items-center mb-4 pb-2 border-b border-zinc-800">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500">Aperçu Intégré : {previewDoc.name}</h4>
                      <button onClick={() => setPreviewDoc(null)} className="text-xs hover:underline">Fermer [X]</button>
                    </div>
                    <div className="h-48 rounded bg-zinc-900 border border-dashed border-zinc-800 flex flex-col justify-center items-center gap-2 text-center p-4">
                      <FileText className="w-10 h-10 text-amber-500 animate-bounce" />
                      <div>
                        <span className="text-xs font-bold block text-zinc-300">Visualisation sécurisée du document {previewDoc.type}</span>
                        <span className="text-[10px] text-zinc-500 block mt-1">Conformité RGPD et BTP Sénégalaise active. Taille : {previewDoc.fileSize}</span>
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end gap-2">
                      <button onClick={() => setPreviewDoc(null)} className="px-3 py-1.5 text-xs bg-zinc-800 rounded font-semibold text-zinc-400">Fermer</button>
                      <button onClick={() => { alert('Impression du PDF lancée'); }} className="px-3 py-1.5 text-xs bg-amber-600 rounded font-semibold text-white">Vers l'imprimante</button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* Sub Tab 4: Photos (Avant / Après class) */}
          {activeSubTab === 'photos' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-500 block">Galerie photo de l'évolution du chantier</span>
                  <span className="text-[10px] text-zinc-400 flex items-center gap-1">Données géolocalisées GPS Dakar pré-formatées</span>
                </div>
                {currentUserRole !== 'EMPLOYEE' && (
                  <button 
                    onClick={handleSimulateUploadPhoto}
                    className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <ImageIcon className="w-4 h-4" />
                    Prendre/Ajouter une photo
                  </button>
                )}
              </div>

              {/* Photos Cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {sitePhotos.map((p) => (
                  <div key={p.id} className="group overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900 flex flex-col justify-between">
                    <div className="relative aspect-video overflow-hidden">
                      <img 
                        src={p.imageUrl} 
                        alt={p.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-2 left-2 p-1 px-2.5 bg-black/70 backdrop-blur-md rounded-full text-[9px] font-extrabold text-amber-400 uppercase tracking-widest">
                        {p.category}
                      </span>
                    </div>
                    <div className="p-3 text-xs">
                      <span className="font-bold block text-zinc-200">{p.title}</span>
                      <span className="block text-[8px] text-zinc-500 mt-1 uppercase font-mono">Date: {p.date}</span>
                      {p.coordinates && (
                        <span className="block text-[8px] text-amber-500/80 font-semibold uppercase mt-0.5">📍 GPS: {p.coordinates}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sub Tab 5: Site Activity logs */}
          {activeSubTab === 'logs' && (
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-500 block">Registre d'audit journalier brut</span>
              
              <div className="space-y-2 max-h-56 overflow-y-auto">
                {siteLogs.map((log) => (
                  <div key={log.id} className="p-2 rounded bg-zinc-800/20 border border-zinc-800/40 text-[11px] flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                      <span className="text-zinc-300"><strong>{log.user}</strong>: {log.action}</span>
                    </div>
                    <span className="text-[10px] text-zinc-500 font-mono">{log.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
