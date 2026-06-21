import React, { useState, useEffect } from 'react';
import { AppUser, ConstructionSite, SitePhase, Employee, Attendance, AdvancePayment, SalaryPayment, InventoryMaterial, MaterialTransaction, SiteExpense, SitePhoto, SiteDocument, SiteActivityLog, AttendanceStatus } from './types';
import { 
  MOCK_USERS, 
  MOCK_SITES, 
  MOCK_PHASES, 
  MOCK_EMPLOYEES, 
  MOCK_ATTENDANCES, 
  MOCK_ADVANCES, 
  MOCK_SALARIES, 
  MOCK_MATERIALS, 
  MOCK_MATERIAL_TRANSACTIONS, 
  MOCK_EXPENSES, 
  MOCK_DOCUMENTS, 
  MOCK_PHOTOS, 
  MOCK_ACTIVITY_LOGS 
} from './data/mockData';

// Modular Frontend components
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import SitesModule from './components/SitesModule';
import EmployeesModule from './components/EmployeesModule';
import AttendanceModule from './components/AttendanceModule';
import PayrollModule from './components/PayrollModule';
import InventoryModule from './components/InventoryModule';
import FinancialsModule from './components/FinancialsModule';
import AiFeedbackModule from './components/AiFeedbackModule';
import SettingsModule from './components/SettingsModule';

import { 
  Building2, 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  DollarSign, 
  Layers, 
  Receipt, 
  Sparkles, 
  Settings, 
  LogOut, 
  Sun, 
  Moon, 
  Bell, 
  ShieldAlert,
  Construction
} from 'lucide-react';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  
  // Navigation
  const [activeTab, setActiveTab] = useState('chantiers');

  // Unified Reactive states
  const [sites, setSites] = useState<ConstructionSite[]>(MOCK_SITES);
  const [phases, setPhases] = useState<SitePhase[]>(MOCK_PHASES);
  const [employees, setEmployees] = useState<Employee[]>(MOCK_EMPLOYEES);
  const [attendances, setAttendances] = useState<Attendance[]>(MOCK_ATTENDANCES);
  const [advances, setAdvances] = useState<AdvancePayment[]>(MOCK_ADVANCES);
  const [salaries, setSalaries] = useState<SalaryPayment[]>(MOCK_SALARIES);
  const [materials, setMaterials] = useState<InventoryMaterial[]>(MOCK_MATERIALS);
  const [transactions, setTransactions] = useState<MaterialTransaction[]>(MOCK_MATERIAL_TRANSACTIONS);
  const [expenses, setExpenses] = useState<SiteExpense[]>(MOCK_EXPENSES);
  const [documents, setDocuments] = useState<SiteDocument[]>(MOCK_DOCUMENTS);
  const [photos, setPhotos] = useState<SitePhoto[]>(MOCK_PHOTOS);
  const [activityLogs, setActivityLogs] = useState<SiteActivityLog[]>(MOCK_ACTIVITY_LOGS);

  // Sync / Auto calculate dynamic properties (e.g. gross pay or advances deducted from salaries on change)
  const syncSalariesPaychecks = (updatedAdvances: AdvancePayment[]) => {
    const recalculated = salaries.map(sal => {
      // Find approved advances for this worker
      const approvedSum = updatedAdvances
        .filter(adv => adv.employeeId === sal.employeeId && adv.status === 'APPROVED')
        .reduce((sum, curr) => sum + curr.amount, 0);

      const netPay = Math.max(sal.grossPay - approvedSum - sal.extraDeductions, 0);

      return {
        ...sal,
        advancesDeducted: approvedSum,
        netPay
      };
    });
    setSalaries(recalculated);
  };

  // State Updates Handlers
  const handleAddSite = (site: ConstructionSite) => {
    setSites([site, ...sites]);
    
    // Add default phases for this brand new site to make it complete immediately
    const defaultSitePhases: SitePhase[] = [
      { id: `ph-${Date.now()}-1`, siteId: site.id, name: 'Préparation Technique du Terrain', progress: 0, dateExpected: '2026-07-15', status: 'TODO', managerName: site.managerName },
      { id: `ph-${Date.now()}-2`, siteId: site.id, name: 'Gros Œuvre & Dalle R+1', progress: 0, dateExpected: '2026-09-30', status: 'TODO', managerName: site.managerName },
      { id: `ph-${Date.now()}-3`, siteId: site.id, name: 'Second Œuvre & Plomberie', progress: 0, dateExpected: '2026-11-15', status: 'TODO', managerName: site.managerName },
    ];
    setPhases([...phases, ...defaultSitePhases]);
  };

  const handleUpdateSiteStatus = (siteId: string, status: any) => {
    setSites(sites.map(s => s.id === siteId ? { ...s, status } : s));
  };

  const handleUpdatePhaseProgress = (phaseId: string, progress: number) => {
    setPhases(phases.map(p => p.id === phaseId ? { ...p, progress, status: progress === 100 ? 'DONE' : progress > 0 ? 'IN_PROGRESS' : 'TODO' } : p));
  };

  const handleAddPhoto = (photo: SitePhoto) => {
    setPhotos([photo, ...photos]);
  };

  const handleAddDocument = (doc: SiteDocument) => {
    setDocuments([doc, ...documents]);
  };

  const handleAddActivityLog = (siteId: string, action: string) => {
    const newLog: SiteActivityLog = {
      id: `log-${Date.now()}`,
      siteId,
      user: currentUser?.name || 'Visiteur BatiManager',
      action,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    setActivityLogs([newLog, ...activityLogs]);
  };

  const handleAddEmployee = (emp: Employee) => {
    setEmployees([emp, ...employees]);
    
    // Add default blank salary payroll fiche for this worker
    const newPaycheck: SalaryPayment = {
      id: `sal-${Date.now()}`,
      employeeId: emp.id,
      employeeName: `${emp.firstName} ${emp.lastName}`,
      siteId: 'site-1',
      date: 'Juin 2026',
      daysWorked: 24,
      grossPay: emp.monthlyWage,
      advancesDeducted: 0,
      extraDeductions: 0,
      netPay: emp.monthlyWage,
      status: 'PENDING'
    };
    setSalaries([newPaycheck, ...salaries]);
  };

  const handleUpdateAttendance = (employeeId: string, date: string, status: AttendanceStatus) => {
    const existingIndex = attendances.findIndex(a => a.employeeId === employeeId && a.date === date);
    let updated = [...attendances];

    if (existingIndex !== -1) {
      updated[existingIndex].status = status;
    } else {
      updated.push({
        id: `att-${Date.now()}`,
        employeeId,
        siteId: 'site-1',
        date,
        status
      });
    }

    setAttendances(updated);

    // Calculate days worked in current June month, update gross paycheck
    const presentDays = updated.filter(a => a.employeeId === employeeId && (a.status === 'PRESENT' || a.status === 'LATE')).length;
    const empRef = employees.find(e => e.id === employeeId);
    
    if (empRef) {
      setSalaries(prev => prev.map(sal => {
        if (sal.employeeId === employeeId) {
          const grossPay = presentDays * empRef.dailyWage;
          return {
            ...sal,
            daysWorked: presentDays,
            grossPay,
            netPay: grossPay - sal.advancesDeducted - sal.extraDeductions
          };
        }
        return sal;
      }));
    }
  };

  const handleApproveAdvance = (advId: string) => {
    const updated = advances.map(adv => adv.id === advId ? { ...adv, status: 'APPROVED' as const } : adv);
    setAdvances(updated);
    syncSalariesPaychecks(updated);
    handleAddActivityLog('site-1', `Approbation d'avances N° ${advId}`);
  };

  const handleRejectAdvance = (advId: string) => {
    const updated = advances.map(adv => adv.id === advId ? { ...adv, status: 'REJECTED' as const } : adv);
    setAdvances(updated);
    syncSalariesPaychecks(updated);
  };

  const handleAddAdvance = (adv: AdvancePayment) => {
    const updated = [adv, ...advances];
    setAdvances(updated);
    syncSalariesPaychecks(updated);
    handleAddActivityLog('site-1', `Création d'une demande d'avance pour ${adv.employeeName}`);
  };

  const handlePaySalary = (salId: string) => {
    setSalaries(salaries.map(sal => sal.id === salId ? { ...sal, status: 'PAID' } : sal));
    handleAddActivityLog('site-1', `Décaissment de salaire validé para comptable.`);
  };

  const handleAddMaterial = (mat: InventoryMaterial) => {
    setMaterials([mat, ...materials]);
  };

  const handleAddTransaction = (trans: MaterialTransaction) => {
    setTransactions([trans, ...transactions]);
    
    // update current quantitative stock remainings in inventory
    setMaterials(materials.map(m => {
      if (m.id === trans.materialId) {
        const delta = trans.type === 'ENTRY' ? trans.quantity : -trans.quantity;
        return {
          ...m,
          stockRemaining: Math.max(m.stockRemaining + delta, 0)
        };
      }
      return m;
    }));

    const matName = materials.find(m => m.id === trans.materialId)?.name || 'Matériau';
    handleAddActivityLog('site-1', `Flux de stock enregistré : ${matName} (${trans.type === 'ENTRY' ? '+' : '-'}${trans.quantity})`);
  };

  const handleAddExpense = (expense: SiteExpense) => {
    setExpenses([expense, ...expenses]);
    handleAddActivityLog('site-1', `Frais opérationnel de BTP archivé : ${expense.description}`);
  };

  // Switch tab trigger helper
  const handleNavigateToTab = (tab: string) => {
    setActiveTab(tab);
  };

  // Determine current active role label
  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'ADMIN': return '🛠️ Administrateur Général';
      case 'DIRECTOR': return '📈 Directeur Associé';
      case 'MANAGER': return '👷 Conducteur (Chef)';
      case 'ACCOUNTANT': return '💼 Directeur Financier';
      case 'EMPLOYEE': return '👷‍♂️ Artisan Ouvrier';
      default: return 'Visiteur';
    }
  };

  // Filter sidebars options according to Role Permissions (e.g. Employee only sees certain tabs)
  const isAccessible = (tabId: string): boolean => {
    if (!currentUser) return false;
    if (currentUser.role === 'EMPLOYEE') {
      return ['chantiers', 'comptabilite', 'settings'].includes(tabId);
    }
    return true;
  };

  // Theme Styles
  const appBg = isDarkMode ? 'bg-zinc-950 text-zinc-100' : 'bg-gray-50 text-gray-900 border-gray-100';
  const sidebarBg = isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200';
  const headerBg = isDarkMode ? 'bg-zinc-900/80 border-zinc-800' : 'bg-white/80 border-gray-100';

  if (!currentUser) {
    return <Login onLoginSuccess={(user) => setCurrentUser(user)} isDarkMode={isDarkMode} />;
  }

  return (
    <div id="batimanager-root" className={`min-h-screen flex text-sans transition-colors duration-300 ${appBg}`}>
      
      {/* 1. Sidebar Control Deck */}
      <aside className={`w-64 border-r hidden md:flex flex-col justify-between fixed h-screen z-30 transition-colors ${sidebarBg}`}>
        
        <div className="p-5 flex flex-col space-y-6">
          {/* Logo brand */}
          <div className="flex items-center gap-3">
            <div className="bg-amber-600 p-2 rounded-xl text-white shadow-md">
              <Construction className="w-6 h-6" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight block">BatiManager</span>
              <span className="text-[10px] text-zinc-400 block tracking-wider font-semibold uppercase">Sénégal Hub v1.0</span>
            </div>
          </div>

          {/* User Profile Info card */}
          <div className={`p-3 rounded-xl border flex items-center gap-2.5 ${isDarkMode ? 'bg-zinc-800/40 border-zinc-800' : 'bg-gray-50 border-gray-100'}`}>
            <img 
              src={currentUser.avatar || 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=50&h=50&q=80'} 
              alt={currentUser.name} 
              className="w-8 h-8 rounded-full border border-amber-500/30 object-cover" 
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0 flex-1">
              <span className="text-xs font-extrabold block truncate leading-tight">{currentUser.name}</span>
              <span className="text-[9px] font-black uppercase text-amber-500 block mt-0.5">{getRoleLabel(currentUser.role)}</span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex flex-col space-y-1">
            
            {/* Tab 1: Dashboard overview */}
            {isAccessible('dashboard') && (
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'dashboard'
                    ? 'bg-amber-600 text-white shadow-md'
                    : isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-600 hover:text-amber-600 hover:bg-gray-100'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Tableau de bord
              </button>
            )}

            {/* Tab 2: Chantiers List */}
            {isAccessible('chantiers') && (
              <button
                onClick={() => setActiveTab('chantiers')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'chantiers'
                    ? 'bg-amber-600 text-white shadow-md'
                    : isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-600 hover:text-amber-600 hover:bg-gray-100'
                }`}
              >
                <Building2 className="w-4 h-4" />
                Chantiers ({sites.length})
              </button>
            )}

            {/* Tab 3: Workforce Artisans */}
            {isAccessible('artisans') && (
              <button
                onClick={() => setActiveTab('artisans')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'artisans'
                    ? 'bg-amber-600 text-white shadow-md'
                    : isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-600 hover:text-amber-600 hover:bg-gray-100'
                }`}
              >
                <Users className="w-4 h-4" />
                Fiches Artisans ({employees.length})
              </button>
            )}

            {/* Tab 4: Day Pointage checklist */}
            {isAccessible('pointage') && (
              <button
                onClick={() => setActiveTab('pointage')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'pointage'
                    ? 'bg-amber-600 text-white shadow-md'
                    : isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-600 hover:text-amber-600 hover:bg-gray-100'
                }`}
              >
                <CalendarCheck className="w-4 h-4" />
                Pointage Présences
              </button>
            )}

            {/* Tab 5: Payroll accounting */}
            {isAccessible('comptabilite') && (
              <button
                onClick={() => setActiveTab('comptabilite')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'comptabilite'
                    ? 'bg-amber-600 text-white shadow-md'
                    : isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-600 hover:text-amber-600 hover:bg-gray-100'
                }`}
              >
                <DollarSign className="w-4 h-4" />
                Gestion Paie & Avances
              </button>
            )}

            {/* Tab 6: Stock inventory */}
            {isAccessible('stocks') && (
              <button
                onClick={() => setActiveTab('stocks')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'stocks'
                    ? 'bg-amber-600 text-white shadow-md'
                    : isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-600 hover:text-amber-600 hover:bg-gray-100'
                }`}
              >
                <Layers className="w-4 h-4" />
                Inventaire Stocks
              </button>
            )}

            {/* Tab 7: Expenses ledger */}
            {isAccessible('depenses') && (
              <button
                onClick={() => setActiveTab('depenses')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'depenses'
                    ? 'bg-amber-600 text-white shadow-md'
                    : isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-600 hover:text-amber-600 hover:bg-gray-100'
                }`}
              >
                <Receipt className="w-4 h-4" />
                Grand Journal Frais
              </button>
            )}

            {/* Tab 8: Co-pilote intelligent AI */}
            {isAccessible('ai-audits') && (
              <button
                onClick={() => setActiveTab('ai-audits')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'ai-audits'
                    ? 'bg-amber-655 bg-gradient-to-r from-amber-600 to-amber-800 text-white shadow-md'
                    : isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-600 hover:text-amber-600 hover:bg-gray-100'
                }`}
              >
                <Sparkles className="w-4 h-4 animate-pulse text-amber-300" />
                Co-pilote IA Gemini
              </button>
            )}

            {/* Tab 9: General parameters */}
            {isAccessible('settings') && (
              <button
                onClick={() => setActiveTab('settings')}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'settings'
                    ? 'bg-amber-600 text-white shadow-md'
                    : isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-gray-600 hover:text-amber-600 hover:bg-gray-100'
                }`}
              >
                <Settings className="w-4 h-4" />
                Paramètres Système
              </button>
            )}

          </nav>
        </div>

        {/* Sidebar Actions bottom (Theme & logout buttons) */}
        <div className="p-5 border-t border-zinc-850/55 space-y-2">
          
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`w-full py-2 px-4 rounded-xl text-xs font-semibold border flex items-center justify-between cursor-pointer transition-all ${
              isDarkMode ? 'border-zinc-800 bg-zinc-850 text-zinc-300 hover:bg-zinc-800' : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span>{isDarkMode ? 'Mode Sombre' : 'Mode Clair'}</span>
            {isDarkMode ? <Moon className="w-4 h-4 text-amber-500" /> : <Sun className="w-4 h-4 text-amber-500" />}
          </button>

          <button
            onClick={() => setCurrentUser(null)}
            className="w-full py-2 px-4 text-xs font-bold text-rose-500 hover:bg-rose-500/10 rounded-xl flex items-center justify-between transition-colors border border-transparent cursor-pointer"
          >
            <span>Se déconnecter</span>
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* 2. Top Header and main stage area */}
      <div className="flex-1 md:pl-64 flex flex-col min-h-screen">
        
        {/* Top Header navbar */}
        <header className={`h-16 border-b flex items-center justify-between px-6 sticky top-0 z-20 backdrop-blur-md transition-colors ${headerBg}`}>
          
          {/* Mobile brand display */}
          <div className="flex items-center gap-2 md:hidden">
            <div className="bg-amber-600 p-1.5 rounded-lg text-white">
              <Construction className="w-5 h-5" />
            </div>
            <span className="text-sm font-black tracking-tight">BatiManager</span>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <span className="text-xs text-zinc-500 font-extrabold uppercase tracking-wide">Espace Actuel :</span>
            <span className="text-xs text-amber-500 font-bold">{selectedTabLabelDesc(activeTab)}</span>
          </div>

          <div className="flex items-center gap-3">
            
            {/* Quick alert indicator block (eg: stock depleted of iron alert) */}
            <div className="relative group cursor-pointer hidden sm:flex items-center gap-1.5">
              <span className="p-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/15 text-yellow-500 text-[10px] font-bold flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5" /> Alerte réapprovisionnement fer
              </span>
            </div>

            {/* Logout panel for mobile */}
            <button
               onClick={() => setCurrentUser(null)}
               className="md:hidden p-2 text-rose-500 hover:bg-rose-500/5 rounded-lg"
               title="Déconnexion"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Mobile Navigation bar at top (For screens holding touch targets) */}
        <div className="md:hidden flex bg-zinc-900 overflow-x-auto border-b border-zinc-800 text-[10px] font-bold uppercase py-2 px-4 gap-2 scrollbar-none">
          <button onClick={() => setActiveTab('chantiers')} className={`p-1 px-3 rounded-full ${activeTab === 'chantiers' ? 'bg-amber-600 text-white' : 'text-zinc-400'}`}>Chantiers</button>
          <button onClick={() => setActiveTab('dashboard')} className={`p-1 px-3 rounded-full ${activeTab === 'dashboard' ? 'bg-amber-600 text-white' : 'text-zinc-400'}`}>Dashboard</button>
          <button onClick={() => setActiveTab('artisans')} className={`p-1 px-3 rounded-full ${activeTab === 'artisans' ? 'bg-amber-600 text-white' : 'text-zinc-400'}`}>Artisans</button>
          <button onClick={() => setActiveTab('pointage')} className={`p-1 px-3 rounded-full ${activeTab === 'pointage' ? 'bg-amber-600 text-white' : 'text-zinc-400'}`}>Pointage</button>
          <button onClick={() => setActiveTab('comptabilite')} className={`p-1 px-3 rounded-full ${activeTab === 'comptabilite' ? 'bg-amber-600 text-white' : 'text-zinc-400'}`}>Finances</button>
          <button onClick={() => setActiveTab('stocks')} className={`p-1 px-3 rounded-full ${activeTab === 'stocks' ? 'bg-amber-600 text-white' : 'text-zinc-400'}`}>Stocks</button>
          <button onClick={() => setActiveTab('ai-audits')} className={`p-1 px-3 rounded-full ${activeTab === 'ai-audits' ? 'bg-amber-600 text-white animate-pulse' : 'text-zinc-400'}`}>Copilote IA</button>
        </div>

        {/* Main Content Area Container stage */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto pb-16">
          
          {/* TAB 1: DASHBOARD ANALYTICS */}
          {activeTab === 'dashboard' && (
            <Dashboard 
              sites={sites} 
              employees={employees} 
              expenses={expenses} 
              salaries={salaries} 
              onNavigateToTab={handleNavigateToTab}
              isDarkMode={isDarkMode}
            />
          )}

          {/* TAB 2: CONSTRUCTION SITES PORTFOLIO */}
          {activeTab === 'chantiers' && (
            <SitesModule
              sites={sites}
              phases={phases}
              employees={employees}
              documents={documents}
              photos={photos}
              activityLogs={activityLogs}
              currentUserRole={currentUser.role}
              onAddSite={handleAddSite}
              onUpdateSiteStatus={handleUpdateSiteStatus}
              onUpdatePhaseProgress={handleUpdatePhaseProgress}
              onAddPhoto={handleAddPhoto}
              onAddDocument={handleAddDocument}
              onAddActivityLog={handleAddActivityLog}
              isDarkMode={isDarkMode}
            />
          )}

          {/* TAB 3: ARTISANS DIRECTORY */}
          {activeTab === 'artisans' && (
            <EmployeesModule
              employees={employees}
              onAddEmployee={handleAddEmployee}
              isDarkMode={isDarkMode}
            />
          )}

          {/* TAB 4: WORKFORCE PUNCH CARD DATE CHECK-INS */}
          {activeTab === 'pointage' && (
            <AttendanceModule
              employees={employees}
              attendances={attendances}
              selectedSiteId="site-1"
              onUpdateAttendance={handleUpdateAttendance}
              isDarkMode={isDarkMode}
            />
          )}

          {/* TAB 5: COMPTABILITE SALARIES ET AVANCES LEDGER */}
          {activeTab === 'comptabilite' && (
            <PayrollModule
              employees={employees}
              salaries={salaries}
              advances={advances}
              attendances={attendances}
              onApproveAdvance={handleApproveAdvance}
              onRejectAdvance={handleRejectAdvance}
              onAddAdvance={handleAddAdvance}
              onPaySalary={handlePaySalary}
              isDarkMode={isDarkMode}
            />
          )}

          {/* TAB 6: INVENTAIRE STOCKS */}
          {activeTab === 'stocks' && (
            <InventoryModule
              materials={materials}
              transactions={transactions}
              onAddMaterial={handleAddMaterial}
              onAddTransaction={handleAddTransaction}
              isDarkMode={isDarkMode}
            />
          )}

          {/* TAB 7: GRAND JOURNAL EXPENSES */}
          {activeTab === 'depenses' && (
            <FinancialsModule
              expenses={expenses}
              onAddExpense={handleAddExpense}
              isDarkMode={isDarkMode}
            />
          )}

          {/* TAB 8: SMART GEMINI CO-PILOTE FEEDBACK PREDICTOR */}
          {activeTab === 'ai-audits' && (
            <AiFeedbackModule
              sites={sites}
              phases={phases}
              materials={materials}
              expenses={expenses}
              isDarkMode={isDarkMode}
            />
          )}

          {/* TAB 9: GENERAL SYSTEM PARAMETERS */}
          {activeTab === 'settings' && (
            <SettingsModule
              isDarkMode={isDarkMode}
            />
          )}

        </main>
      </div>

    </div>
  );
}

// Simple label mapper for the header
function selectedTabLabelDesc(tabId: string): string {
  switch (tabId) {
    case 'dashboard': return '📈 Tableau de Bord & Statistiques consolidées';
    case 'chantiers': return '🏗️ Gestion de Portefeuille Chantiers - Dakar';
    case 'artisans': return '👷 Registre National des Artisans Qualifiés';
    case 'pointage': return '📅 Pointage Présence & Feuille d\'activité locale';
    case 'comptabilite': return '💰 Paie automatique, Retenues & Avances Ouvrières';
    case 'stocks': return '🧱 Mouvements d\'approvisionnements & Alerte Seuil';
    case 'depenses': return '🧾 Grand livre de facturation opérationnelle';
    case 'ai-audits': return '🤖 Co-pilote d\'Intelligence Artificielle Google Gemini';
    case 'settings': return '⚙️ Configuration de l\'Organisme & Taxes Sénégal (18%)';
    default: return 'BatiManager BTP';
  }
}
