import React, { useState } from 'react';
import { Employee, EmployeeCategory } from '../types';
import { 
  Users, 
  Plus, 
  Phone, 
  MapPin, 
  Coins, 
  Activity, 
  PlusCircle, 
  SlidersHorizontal,
  FolderHeart
} from 'lucide-react';

interface EmployeesModuleProps {
  employees: Employee[];
  onAddEmployee: (emp: Employee) => void;
  isDarkMode: boolean;
}

const CATEGORIES_LABELS: Record<EmployeeCategory, string> = {
  MACON: '🔨 Maçon',
  ELECTRICIEN: '⚡ Électricien',
  PLOMBIER: '🚰 Plombier',
  CARRELEUR: '📐 Carreleur',
  PEINTRE: '🎨 Peintre',
  SOUDEUR: '🔥 Soudeur',
  MANOEUVRE: '🧱 Manœuvre',
  CHAUFFEUR: '🚛 Chauffeur',
  GARDIEN: '🛡️ Gardien'
};

export default function EmployeesModule({ employees, onAddEmployee, isDarkMode }: EmployeesModuleProps) {
  const [filterCategory, setFilterCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // New employee states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [category, setCategory] = useState<EmployeeCategory>('MACON');
  const [dailyWage, setDailyWage] = useState('12000');

  const handleCreateEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !phone) return;

    const wageNum = parseFloat(dailyWage) || 10000;
    const newEmp: Employee = {
      id: `emp-${Date.now()}`,
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      firstName,
      lastName,
      phone,
      address,
      category,
      dailyWage: wageNum,
      weeklyWage: wageNum * 6,
      monthlyWage: wageNum * 24
    };

    onAddEmployee(newEmp);
    
    // Clear states
    setFirstName('');
    setLastName('');
    setPhone('');
    setAddress('');
    setDailyWage('12000');
    setShowAddForm(false);
  };

  // Filter & Search Logic
  const filteredEmployees = employees.filter(emp => {
    const matchesCategory = filterCategory === 'ALL' || emp.category === filterCategory;
    const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase();
    const matchesSearch = fullName.includes(searchQuery.toLowerCase()) || emp.phone.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 }).format(amount).replace('XOF', 'FCFA');
  };

  const cardStyle = isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-gray-200 text-gray-900 shadow-sm';
  const textMuted = isDarkMode ? 'text-zinc-400' : 'text-gray-500';
  const inputStyle = isDarkMode 
    ? 'bg-zinc-800 border-zinc-700 text-zinc-100 placeholder-zinc-500' 
    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400';

  return (
    <div id="employees-module" className="space-y-6">
      
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-amber-500">Registre du Personnel</h1>
          <p className={`text-sm ${textMuted}`}>Gérez les fiches des ouvriers, les catégories professionnelles et les taux salariaux de référence.</p>
        </div>
        
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-md transition-all duration-200"
        >
          <Plus className="w-4 h-4" />
          Enregistrer un Artisan
        </button>
      </div>

      {/* Register New Artisan Form */}
      {showAddForm && (
        <div className={`p-6 rounded-xl border animate-fadeIn ${cardStyle}`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-amber-500 uppercase tracking-wider">Formulaire d'enregistrement Artisan</h3>
            <button onClick={() => setShowAddForm(false)} className={`text-xs hover:underline ${textMuted}`}>Fermer</button>
          </div>

          <form onSubmit={handleCreateEmployee} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Prénom *</label>
              <input
                type="text"
                required
                placeholder="Exemple: Pathé"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
              />
            </div>
            
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Nom de famille *</label>
              <input
                type="text"
                required
                placeholder="Exemple: Diop"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Numéro de Téléphone *</label>
              <input
                type="text"
                required
                placeholder="Exemple: +221 77 567 89 01"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Corps de Métier *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as EmployeeCategory)}
                className={`w-full text-xs p-2.5 rounded-lg border focus:ring-1 focus:ring-amber-500 outline-none ${isDarkMode ? 'bg-zinc-800 text-white border-zinc-700' : 'bg-white border-gray-300'}`}
              >
                {Object.entries(CATEGORIES_LABELS).map(([key, value]) => (
                  <option key={key} value={key}>{value}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Rémunération Journalière (FCFA) *</label>
              <input
                type="number"
                required
                value={dailyWage}
                onChange={(e) => setDailyWage(e.target.value)}
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">Adresse de Résidence</label>
              <input
                type="text"
                placeholder="Ex: Parcelles Assainies, Dakar"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
              />
            </div>

            <div className="md:col-span-3 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg text-xs cursor-pointer shadow-md"
              >
                Valider l'inscription
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and Filters Bar */}
      <div className={`p-4 rounded-xl border flex flex-col md:flex-row gap-3 justify-between items-center ${cardStyle}`}>
        <div className="relative w-full md:max-w-md">
          <input
            type="text"
            placeholder="Rechercher par nom ou numéro..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full text-xs p-2.5 pl-8 rounded-lg border outline-none ${inputStyle}`}
          />
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">🔍</span>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1">
          <SlidersHorizontal className="w-4 h-4 text-zinc-400 flex-shrink-0" />
          <button
            onClick={() => setFilterCategory('ALL')}
            className={`px-3 py-1.5 text-[10px] font-extrabold uppercase rounded-lg border transition-all whitespace-nowrap cursor-pointer ${
              filterCategory === 'ALL'
                ? 'bg-amber-600 border-amber-500 text-white'
                : isDarkMode ? 'border-zinc-800 hover:bg-zinc-800 text-zinc-400' : 'border-gray-200 hover:bg-gray-100 text-gray-600'
            }`}
          >
            Tous
          </button>
          {Object.entries(CATEGORIES_LABELS).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setFilterCategory(key)}
              className={`px-3 py-1.5 text-[10px] font-extrabold uppercase rounded-lg border transition-all whitespace-nowrap cursor-pointer ${
                filterCategory === key
                  ? 'bg-amber-600 border-amber-500 text-white'
                  : isDarkMode ? 'border-zinc-800 hover:bg-zinc-800 text-zinc-400' : 'border-gray-200 hover:bg-gray-100 text-gray-600'
              }`}
            >
              {value.split(' ')[1] || key}
            </button>
          ))}
        </div>
      </div>

      {/* Employees Grid list */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredEmployees.map((emp) => (
          <div key={emp.id} className={`p-5 rounded-2xl border transition-all hover:border-amber-500/20 group flex flex-col justify-between ${cardStyle}`}>
            
            <div className="flex items-start gap-4 mb-4">
              <img
                src={emp.photo || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'}
                alt={`${emp.firstName} ${emp.lastName}`}
                className="w-14 h-14 rounded-full object-cover border-2 border-amber-500/10 group-hover:border-amber-500/40 transition-colors"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-1 flex-1 min-w-0">
                <span className="font-extrabold text-sm block truncate">{emp.firstName} {emp.lastName}</span>
                <span className="text-[10px] font-black uppercase text-amber-500 bg-amber-500/10 p-0.5 px-2 rounded-full border border-amber-500/15 inline-block">
                  {CATEGORIES_LABELS[emp.category]}
                </span>
                
                <div className="space-y-0.5 pt-1.5">
                  <span className={`text-[10px] flex items-center gap-1.5 ${textMuted}`}>
                    <Phone className="w-3 h-3 text-amber-500" />
                    {emp.phone}
                  </span>
                  <span className={`text-[10px] flex items-center gap-1.5 ${textMuted} truncate`}>
                    <MapPin className="w-3 h-3 text-amber-500" />
                    {emp.address || "Dakar, Sénégal"}
                  </span>
                </div>
              </div>
            </div>

            {/* Financial Grid */}
            <div className="border-t border-dashed border-zinc-800/80 pt-4 flex justify-between items-center text-xs">
              <div>
                <span className={`block text-[8px] uppercase font-bold text-zinc-500`}>Salaire Journalier</span>
                <span className="font-bold text-amber-500 flex items-center gap-0.5">
                  <Coins className="w-3.5 h-3.5" />
                  {formatCurrency(emp.dailyWage)}
                </span>
              </div>
              <div className="text-right">
                <span className={`block text-[8px] uppercase font-bold text-zinc-500`}>Mensuel Estimé</span>
                <span className="font-bold text-zinc-100">{formatCurrency(emp.monthlyWage)}</span>
              </div>
            </div>

            {/* Simulated stats bar */}
            <div className="mt-4 p-2 rounded bg-zinc-800/30 border border-zinc-800/40 flex justify-between text-[9px] text-zinc-400">
              <span className="flex items-center gap-1"><Activity className="w-3 h-3 text-emerald-400" /> Présence : 96%</span>
              <span className="flex items-center gap-1"><FolderHeart className="w-3 h-3 text-indigo-400" /> 0 Retard fustigé</span>
            </div>

          </div>
        ))}

        {filteredEmployees.length === 0 && (
          <div className="md:col-span-3 p-12 text-center rounded-xl bg-zinc-800/10 border border-zinc-800/40">
            <Users className="w-12 h-12 text-zinc-600 mx-auto mb-2" />
            <h3 className="text-xs font-bold uppercase text-zinc-400">Aucun Artisan Correspondant</h3>
            <p className="text-xs text-zinc-500 mt-1">Modifiez vos critères de recherche ou ajoutez un nouvel artisan.</p>
          </div>
        )}
      </div>

    </div>
  );
}
