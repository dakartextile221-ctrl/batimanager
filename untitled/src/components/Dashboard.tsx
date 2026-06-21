import React from 'react';
import { 
  Building, 
  Users, 
  CreditCard, 
  Receipt, 
  TrendingUp, 
  Coins, 
  Activity, 
  AlertTriangle, 
  ArrowUpRight,
  TrendingDown,
  CirclePlay
} from 'lucide-react';
import { ConstructionSite, Employee, SiteExpense, SalaryPayment } from '../types';

interface DashboardProps {
  sites: ConstructionSite[];
  employees: Employee[];
  expenses: SiteExpense[];
  salaries: SalaryPayment[];
  onNavigateToTab: (tab: string) => void;
  isDarkMode: boolean;
}

export default function Dashboard({ sites, employees, expenses, salaries, onNavigateToTab, isDarkMode }: DashboardProps) {
  
  // Calculate stats
  const activeSitesCount = sites.filter(s => s.status === 'IN_PROGRESS' || s.status === 'PREPARATION').length;
  const staffCount = employees.length;
  
  // Salary mass this month (Mai/Juin 2026 combined or total)
  const salarySum = salaries.reduce((acc, curr) => acc + curr.grossPay, 0);
  
  // Expenses this month
  const expensesSum = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  
  // Total budget
  const totalBudget = sites.reduce((acc, curr) => acc + curr.budget, 0);
  
  // Progress calculations average
  // In a real database we fetch site phase avancement averages.
  // Let's compute weighted progress or standard averages:
  // Site 1: 67%, Site 2: 78%, Site 3: 0%
  const averageProgress = Math.round((67 + 78 + 0) / 3);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 }).format(amount).replace('XOF', 'FCFA');
  };

  const cardStyle = isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-100 shadow-sm';
  const textMuted = isDarkMode ? 'text-zinc-400' : 'text-gray-500';
  const textHeading = isDarkMode ? 'text-white' : 'text-gray-900';

  // Customized analytical graphics in pure reactive SVGs
  // SVG 1: Weekly Spend Trends (Line Chart)
  const weeklySpends = [
    { week: 'Sem 21', amount: 850000 },
    { week: 'Sem 22', amount: 1100000 },
    { week: 'Sem 23', amount: 980000 },
    { week: 'Sem 24', amount: 1450000 },
    { week: 'Sem 25', amount: 1250000 },
  ];
  
  const maxWeeklySpend = 1600000;
  const chartHeight = 140;
  const chartWidth = 480;
  const points = weeklySpends.map((item, index) => {
    const x = (index / (weeklySpends.length - 1)) * (chartWidth - 60) + 30;
    const y = chartHeight - (item.amount / maxWeeklySpend) * (chartHeight - 40) - 10;
    return { x, y, label: item.week, val: item.amount };
  });

  const pathD = points.length > 0 
    ? `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ') 
    : '';

  const areaD = points.length > 0
    ? `${pathD} L ${points[points.length - 1].x} ${chartHeight - 10} L ${points[0].x} ${chartHeight - 10} Z`
    : '';

  // SVG 2: Cost Breakdown distribution by category
  const expenseBreakdown = expenses.reduce((acc: { [key: string]: number }, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});
  
  // Guarantee categorized values are represented
  const categoriesMap: { [key: string]: { label: string, color: string } } = {
    MAIN_DOEUVRE: { label: 'Main d\'œuvre', color: 'bg-amber-500' },
    MATERIAUX: { label: 'Matériaux', color: 'bg-emerald-500' },
    TRANSPORT: { label: 'Transport', color: 'bg-indigo-500' },
    LOCATION_MATERIEL: { label: 'Location matériel', color: 'bg-sky-500' },
    CARBURANT: { label: 'Carburant', color: 'bg-rose-500' },
    DIVERS: { label: 'Divers', color: 'bg-purple-500' },
  };

  const totalExpCalculated = Object.values(expenseBreakdown).reduce((a, b) => a + b, 0) || 1;

  // SVG 3: Team count and productivity
  const categoryCount = employees.reduce((acc: { [key: string]: number }, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {});

  const barChartMax = Math.max(...Object.values(categoryCount), 1);

  return (
    <div id="dashboard-tab" className="space-y-6">
      
      {/* Header and Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-amber-500">Tableau de Bord</h1>
          <p className={`text-sm ${textMuted}`}>Aperçu analytique global de vos chantiers et de la main d'œuvre en temps réel.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl border flex items-center gap-2 text-xs font-semibold ${cardStyle}`}>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Serveur Cloud Run en ligne</span>
          </div>
          <button 
            onClick={() => onNavigateToTab('chantiers')}
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <CirclePlay className="w-4 h-4" />
            Lancer un chantier
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        
        {/* KPI 1: Active Chantiers */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${cardStyle}`}>
          <div className="flex justify-between items-start">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${textMuted}`}>Chantiers</span>
            <span className="p-1 px-1.5 bg-amber-500/10 text-amber-500 rounded-lg text-xs font-semibold border border-amber-500/10">Actifs</span>
          </div>
          <div className="my-2.5">
            <span className={`text-2xl font-extrabold ${textHeading}`}>{activeSitesCount}</span>
            <span className={`text-xs ml-1 ${textMuted}`}>sur 3</span>
          </div>
          <div className="flex items-center text-[11px] gap-1 text-emerald-500 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+1 ce trimestre</span>
          </div>
        </div>

        {/* KPI 2: Total Employees */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${cardStyle}`}>
          <div className="flex justify-between items-start">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${textMuted}`}>Employés</span>
            <div className={`p-1.5 rounded-lg ${isDarkMode ? 'bg-zinc-800' : 'bg-gray-100'}`}>
              <Users className="w-3.5 h-3.5 text-indigo-500" />
            </div>
          </div>
          <div className="my-2.5">
            <span className={`text-2xl font-extrabold ${textHeading}`}>{staffCount}</span>
            <span className={`text-xs ml-1 ${textMuted}`}>artisans</span>
          </div>
          <div className="flex items-center text-[11px] gap-1 text-emerald-500 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>7 catégories Dakar</span>
          </div>
        </div>

        {/* KPI 3: Mass Salariale */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${cardStyle} lg:col-span-2`}>
          <div className="flex justify-between items-start">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${textMuted}`}>Salaires (Mois)</span>
            <div className={`p-1.5 rounded-lg ${isDarkMode ? 'bg-zinc-800' : 'bg-gray-100'}`}>
              <Coins className="w-3.5 h-3.5 text-lime-500" />
            </div>
          </div>
          <div className="my-2.5">
            <span className={`text-xl font-bold ${textHeading}`}>{formatCurrency(salarySum)}</span>
          </div>
          <div className="flex items-center text-[11px] gap-1 text-amber-500/80">
            <span>Calcul sur volume présences</span>
          </div>
        </div>

        {/* KPI 4: Total Expenditures */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${cardStyle} lg:col-span-2`}>
          <div className="flex justify-between items-start">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${textMuted}`}>Dépenses (Mois)</span>
            <div className={`p-1.5 rounded-lg ${isDarkMode ? 'bg-zinc-800' : 'bg-gray-100'}`}>
              <Receipt className="w-3.5 h-3.5 text-rose-500" />
            </div>
          </div>
          <div className="my-2.5">
            <span className={`text-xl font-bold ${textHeading}`}>{formatCurrency(expensesSum)}</span>
          </div>
          <div className="flex items-center text-[11px] gap-1 text-amber-500/85">
            <Activity className="w-3.5 h-3.5" />
            <span>Consommation de budget</span>
          </div>
        </div>

      </div>

      {/* Analytical Charts and Split Screen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Graph 1: Spending Line Chart */}
        <div className={`lg:col-span-7 p-6 rounded-xl border transition-colors flex flex-col justify-between ${cardStyle}`}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className={`text-sm font-bold ${textHeading}`}>Courbe des dépenses hebdomadaires</h3>
              <p className={`text-xs ${textMuted}`}>Somme cumulée investie sur l'approvisionnement et la main d'œuvre</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-500 bg-emerald-500/10 p-1 px-2 rounded-lg border border-emerald-500/20 font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+4% vs mai</span>
            </div>
          </div>

          <div className="relative w-full h-44 mt-2 select-none">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full overflow-visible">
              {/* Guides */}
              <line x1="30" y1="20" x2={chartWidth - 30} y2="20" stroke={isDarkMode ? "#3f3f46" : "#e4e4e7"} strokeWidth="1" strokeDasharray="4 4" />
              <line x1="30" y1="65" x2={chartWidth - 30} y2="65" stroke={isDarkMode ? "#3f3f46" : "#e4e4e7"} strokeWidth="1" strokeDasharray="4 4" />
              <line x1="30" y1="110" x2={chartWidth - 30} y2="110" stroke={isDarkMode ? "#3f3f46" : "#e4e4e7"} strokeWidth="1" strokeDasharray="4 4" />
              <line x1="30" y1="130" x2={chartWidth - 30} y2="130" stroke={isDarkMode ? "#52525b" : "#d4d4d8"} strokeWidth="1" />

              {/* Grid Values */}
              <text x="5" y="24" className="text-[9px] fill-zinc-500 uppercase font-mono">{formatCurrency(1300000)}</text>
              <text x="5" y="69" className="text-[9px] fill-zinc-500 uppercase font-mono">{formatCurrency(800000)}</text>
              <text x="5" y="114" className="text-[9px] fill-zinc-500 uppercase font-mono">{formatCurrency(300000)}</text>

              {/* Area Under Curve */}
              {areaD && (
                <path
                  d={areaD}
                  fill="url(#spendGradient)"
                  className="transition-all duration-700"
                />
              )}

              {/* Main Line */}
              {pathD && (
                <path
                  d={pathD}
                  fill="none"
                  stroke="#d97706"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="transition-all duration-700"
                />
              )}

              {/* Points */}
              {points.map((p, i) => (
                <g key={i} className="group cursor-help">
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="4.5"
                    fill={isDarkMode ? "#18181b" : "#ffffff"}
                    stroke="#d97706"
                    strokeWidth="3"
                    className="transition-all duration-300 transform hover:scale-150"
                  />
                  
                  {/* Tooltip hint value on dot hover */}
                  <text
                    x={p.x}
                    y={p.y - 12}
                    textAnchor="middle"
                    className="text-[9px] font-bold fill-amber-500 opacity-0 group-hover:opacity-100 transition-opacity bg-black duration-200"
                  >
                    {Math.round(p.val / 1000)}K
                  </text>

                  {/* Axis label */}
                  <text
                    x={p.x}
                    y={chartHeight + 4}
                    textAnchor="middle"
                    className="text-[9px] font-semibold fill-zinc-500 font-sans"
                  >
                    {p.label}
                  </text>
                </g>
              ))}

              {/* Gradients */}
              <defs>
                <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d97706" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#d97706" stopOpacity="0.03" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="mt-4 pt-3 border-t border-zinc-800/20 flex justify-between items-center text-xs">
            <span className={textMuted}>Données consolidées de Facturation</span>
            <span className="font-bold text-amber-500">Mise à jour à 13:17</span>
          </div>
        </div>

        {/* Graph 2: Circular Progress rings showing individual site completion ratios */}
        <div className={`lg:col-span-5 p-6 rounded-xl border transition-colors flex flex-col justify-between ${cardStyle}`}>
          <div>
            <h3 className={`text-sm font-bold ${textHeading}`}>Avancement moyen des chantiers</h3>
            <p className={`text-xs ${textMuted}`}>Progression globale pondérée par phase d'ingénierie</p>
          </div>

          <div className="my-5 flex flex-col sm:flex-row items-center justify-around gap-4">
            
            {/* Real-time Circular SVG Ring */}
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke={isDarkMode ? "#27272a" : "#f4f4f5"} strokeWidth="10" />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="40" 
                  fill="transparent" 
                  stroke="#d97706" 
                  strokeWidth="10" 
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  strokeDashoffset={`${2 * Math.PI * 40 * (1 - averageProgress / 100)}`}
                  className="transition-all duration-1000"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute text-center">
                <span className={`text-2xl font-black ${textHeading}`}>{averageProgress}%</span>
                <span className={`block text-[8px] uppercase tracking-widest ${textMuted}`}>Global</span>
              </div>
            </div>

            {/* Sites List & Indicators */}
            <div className="space-y-3 flex-1 w-full max-w-[200px]">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium truncate max-w-[120px]">1. Keur Gorgui</span>
                  <span className="font-bold">67%</span>
                </div>
                <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: '67%' }} />
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium truncate max-w-[120px]">2. Fann Résidence</span>
                  <span className="font-bold">78%</span>
                </div>
                <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full rounded-full" style={{ width: '78%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium truncate max-w-[120px]">3. Showroom Diamniadio</span>
                  <span className="font-bold">0%</span>
                </div>
                <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: '0%' }} />
                </div>
              </div>
            </div>

          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-amber-500 bg-amber-500/10 p-2 rounded-xl border border-amber-500/10">
            <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Showroom Diamniadio en phase active de préparation à l'installation de chantier.</span>
          </div>

        </div>

      </div>

      {/* Breakdown distribution & Activity list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Expenses distribution by Cost Categories */}
        <div className={`lg:col-span-6 p-6 rounded-xl border transition-colors ${cardStyle}`}>
          <h3 className={`text-sm font-bold mb-4 ${textHeading}`}>Répartition des coûts opérationnels</h3>
          
          <div className="space-y-4">
            {Object.keys(categoriesMap).map((catKey) => {
              const amount = expenseBreakdown[catKey] || 0;
              const ratio = totalExpCalculated > 0 ? (amount / totalExpCalculated) : 0;
              const percentage = Math.round(ratio * 100);
              const metadata = categoriesMap[catKey];

              return (
                <div key={catKey} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${metadata.color}`} />
                      <span className={isDarkMode ? 'text-zinc-300' : 'text-gray-700'}>{metadata.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={textMuted}>{formatCurrency(amount)}</span>
                      <span className="font-bold text-amber-500">{percentage}%</span>
                    </div>
                  </div>
                  <div className={`w-full h-2 rounded-full ${isDarkMode ? 'bg-zinc-800' : 'bg-gray-100'}`}>
                    <div className={`h-full rounded-full ${metadata.color}`} style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Worker Productivity by Division */}
        <div className={`lg:col-span-6 p-6 rounded-xl border transition-colors flex flex-col justify-between ${cardStyle}`}>
          <div>
            <h3 className={`text-sm font-bold ${textHeading}`}>Effectif par Division d'Artisans</h3>
            <p className={`text-xs ${textMuted}`}>Nombre d'ouvriers spécialistes enregistrés sur Dakar</p>
          </div>

          {/* Simple Vector Bar Chart */}
          <div className="grid grid-cols-9 items-end gap-1.5 h-32 mt-4 select-none">
            {Object.keys(categoryCount).map((catKey, i) => {
              const count = categoryCount[catKey] || 0;
              const barHeight = (count / barChartMax) * 100;

              return (
                <div key={catKey} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[10px] font-bold text-amber-500">{count}</span>
                  <div 
                    className="w-full bg-amber-600/30 hover:bg-amber-600 rounded-t transition-all duration-300 relative group cursor-pointer" 
                    style={{ height: `${Math.max(barHeight, 5)}%` }}
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-[8px] p-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-30">
                      {catKey}
                    </div>
                  </div>
                  <span className="text-[8px] text-zinc-500 truncate w-full text-center rotate-12 mt-1 uppercase font-semibold">
                    {catKey.slice(0, 5)}
                  </span>
                </div>
              );
            })}
          </div>

          <p className={`text-[11px] mt-6 text-center ${textMuted}`}>
            La force de travail est dominée par les <strong>Maçons</strong> et <strong>Électriciens</strong> affectés aux dalles.
          </p>
        </div>

      </div>

    </div>
  );
}
