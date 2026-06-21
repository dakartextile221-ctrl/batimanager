import { 
  AppUser, 
  ConstructionSite, 
  SitePhase, 
  Employee, 
  Attendance, 
  AdvancePayment, 
  SalaryPayment, 
  InventoryMaterial, 
  MaterialTransaction,
  SiteExpense, 
  ConstructionReport, 
  SitePhoto, 
  SiteDocument, 
  SiteActivityLog, 
  AppNotification,
  CompanySettings
} from '../types';

export const MOCK_USERS: AppUser[] = [
  { id: 'usr-1', name: 'Jean-Marc Faye', email: 'admin@batimanager.com', role: 'ADMIN', phone: '+221 77 123 45 67', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80' },
  { id: 'usr-2', name: 'Amadou Diallo', email: 'directeur@batimanager.com', role: 'DIRECTOR', phone: '+221 77 234 56 78', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80' },
  { id: 'usr-3', name: 'Cheikh Tidiane Sarr', email: 'cheikh@batimanager.com', role: 'MANAGER', phone: '+221 77 345 67 89', siteId: 'site-1', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80' },
  { id: 'usr-4', name: 'Fatou Bensouda', email: 'comptable@batimanager.com', role: 'ACCOUNTANT', phone: '+221 77 456 78 90', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80' },
  { id: 'usr-5', name: 'Pathé Diop', email: 'pathe@batimanager.com', role: 'EMPLOYEE', phone: '+221 77 567 89 01', siteId: 'site-1', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80' },
];

export const MOCK_SITES: ConstructionSite[] = [
  {
    id: 'site-1',
    name: 'Cité Keur Gorgui - Immeuble R+5',
    client: 'Sénégal Holding S.A.',
    address: 'Cité Keur Gorgui, Dakar',
    startDate: '2026-02-10',
    endDateExpected: '2026-11-20',
    budget: 350000000, // 350 Millions FCFA
    managerName: 'Cheikh Tidiane Sarr',
    description: 'Construction d\'un immeuble résidentiel de standing R+5 avec parking souterrain, finitions haut de gamme et conformité environnementale.',
    status: 'IN_PROGRESS',
  },
  {
    id: 'site-2',
    name: 'Villa Fann Résidence',
    client: 'Fonds de Promotion Immobilière',
    address: 'Fann Résidence, Rue F, Dakar',
    startDate: '2026-04-01',
    endDateExpected: '2026-09-15',
    budget: 120000000,
    managerName: 'Babacar Ndiaye',
    description: 'Villa contemporaine d\'architecte avec piscine suspendue, éco-matériaux et domotique intégrée.',
    status: 'IN_PROGRESS',
  },
  {
    id: 'site-3',
    name: 'Showroom Diamniadio',
    client: 'E-Commerce Hub Sénégal',
    address: 'Pôle Urbain de Diamniadio',
    startDate: '2026-07-01',
    endDateExpected: '2026-12-30',
    budget: 240000000,
    managerName: 'Moustapha Diallo',
    description: 'Bâtiment à usage commercial comprenant un showroom de 800m², bureaux administratifs et espace logistique.',
    status: 'PREPARATION',
  },
];

export const MOCK_PHASES: SitePhase[] = [
  // Site 1 (Cité Keur Gorgui)
  { id: 'ph-1', siteId: 'site-1', name: 'Terrassement & Fouilles', progress: 100, dateExpected: '2026-02-28', dateReal: '2026-02-26', status: 'DONE', managerName: 'Cheikh Tidiane Sarr', photoBeforeUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=400&q=80', photoAfterUrl: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=400&q=80' },
  { id: 'ph-2', siteId: 'site-1', name: 'Fondations & Longrines', progress: 100, dateExpected: '2026-04-15', dateReal: '2026-04-20', status: 'DONE', managerName: 'Cheikh Tidiane Sarr', photoBeforeUrl: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=400&q=80', photoAfterUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=400&q=80' },
  { id: 'ph-3', siteId: 'site-1', name: 'Gros Œuvre - Elévation Béton', progress: 80, dateExpected: '2026-07-30', status: 'IN_PROGRESS', managerName: 'Cheikh Tidiane Sarr', photoBeforeUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=400&q=80' },
  { id: 'ph-4', siteId: 'site-1', name: 'Plomberie & Réseaux', progress: 30, dateExpected: '2026-08-15', status: 'IN_PROGRESS', managerName: 'Ibrahima Baldé' },
  { id: 'ph-5', siteId: 'site-1', name: 'Electricité & Câblage', progress: 20, dateExpected: '2026-08-30', status: 'IN_PROGRESS', managerName: 'Ousmane Sow' },
  { id: 'ph-6', siteId: 'site-1', name: 'Maçonnerie - Enduits', progress: 10, dateExpected: '2026-09-15', status: 'IN_PROGRESS', managerName: 'Pathé Diop' },
  { id: 'ph-7', siteId: 'site-1', name: 'Carrelage & Revêtements', progress: 0, dateExpected: '2026-10-15', status: 'TODO', managerName: 'Moussa Ndiaye' },
  { id: 'ph-8', siteId: 'site-1', name: 'Finitions & Peinture', progress: 0, dateExpected: '2026-11-15', status: 'TODO', managerName: 'Cheikh Tidiane Sarr' },

  // Site 2 (Villa Fann)
  { id: 'ph-9', siteId: 'site-2', name: 'Terrassement de la piscine', progress: 100, dateExpected: '2026-04-15', dateReal: '2026-04-12', status: 'DONE', managerName: 'Babacar Ndiaye' },
  { id: 'ph-10', siteId: 'site-2', name: 'Structures & Gros Œuvre', progress: 95, dateExpected: '2026-06-30', status: 'IN_PROGRESS', managerName: 'Babacar Ndiaye' },
  { id: 'ph-11', siteId: 'site-2', name: 'Finitions extérieures', progress: 40, dateExpected: '2026-08-31', status: 'IN_PROGRESS', managerName: 'Moussa Sall' },
];

export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 'emp-1',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80',
    firstName: 'Pathé',
    lastName: 'Diop',
    phone: '+221 77 567 89 01',
    address: 'Gédiawaye, Dakar',
    category: 'MACON',
    dailyWage: 12000,
    weeklyWage: 72000,
    monthlyWage: 288000
  },
  {
    id: 'emp-2',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80',
    firstName: 'Ousmane',
    lastName: 'Sow',
    phone: '+221 77 678 90 12',
    address: 'Parcelles Assainies, Dakar',
    category: 'ELECTRICIEN',
    dailyWage: 15000,
    weeklyWage: 90000,
    monthlyWage: 360000
  },
  {
    id: 'emp-3',
    photo: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=150&h=150&q=80',
    firstName: 'Ibrahima',
    lastName: 'Baldé',
    phone: '+221 77 789 01 23',
    address: 'Rufisque, Dakar',
    category: 'PLOMBIER',
    dailyWage: 14000,
    weeklyWage: 84000,
    monthlyWage: 336000
  },
  {
    id: 'emp-4',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
    firstName: 'Moussa',
    lastName: 'Ndiaye',
    phone: '+221 77 890 12 34',
    address: 'Yoff, Dakar',
    category: 'CARRELEUR',
    dailyWage: 13000,
    weeklyWage: 78000,
    monthlyWage: 312000
  },
  {
    id: 'emp-5',
    photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=150&h=150&q=80',
    firstName: 'Abdoulaye',
    lastName: 'Cissé',
    phone: '+221 77 901 23 45',
    address: 'Pikine, Dakar',
    category: 'MANOEUVRE',
    dailyWage: 8000,
    weeklyWage: 48000,
    monthlyWage: 192000
  },
  {
    id: 'emp-6',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80',
    firstName: 'Khadim',
    lastName: 'Faye',
    phone: '+221 77 012 34 56',
    address: 'Mbao, Dakar',
    category: 'CHAUFFEUR',
    dailyWage: 11000,
    weeklyWage: 66000,
    monthlyWage: 264000
  },
];

// Seed Pointage for the current week: 2026-06-11 to 2026-06-15
export const MOCK_ATTENDANCES: Attendance[] = [
  // 11 June 2026
  { id: 'att-1', employeeId: 'emp-1', siteId: 'site-1', date: '2026-06-11', status: 'PRESENT' },
  { id: 'att-2', employeeId: 'emp-2', siteId: 'site-1', date: '2026-06-11', status: 'PRESENT' },
  { id: 'att-3', employeeId: 'emp-3', siteId: 'site-1', date: '2026-06-11', status: 'PRESENT' },
  { id: 'att-4', employeeId: 'emp-4', siteId: 'site-1', date: '2026-06-11', status: 'ABSENT' },
  { id: 'att-5', employeeId: 'emp-5', siteId: 'site-1', date: '2026-06-11', status: 'PRESENT' },
  { id: 'att-6', employeeId: 'emp-6', siteId: 'site-1', date: '2026-06-11', status: 'PRESENT' },

  // 12 June 2026
  { id: 'att-7', employeeId: 'emp-1', siteId: 'site-1', date: '2026-06-12', status: 'PRESENT' },
  { id: 'att-8', employeeId: 'emp-2', siteId: 'site-1', date: '2026-06-12', status: 'LATE' },
  { id: 'att-9', employeeId: 'emp-3', siteId: 'site-1', date: '2026-06-12', status: 'PRESENT' },
  { id: 'att-10', employeeId: 'emp-4', siteId: 'site-1', date: '2026-06-12', status: 'PRESENT' },
  { id: 'att-11', employeeId: 'emp-5', siteId: 'site-1', date: '2026-06-12', status: 'PRESENT' },
  { id: 'att-12', employeeId: 'emp-6', siteId: 'site-1', date: '2026-06-12', status: 'PRESENT' },

  // 13 June 2026
  { id: 'att-13', employeeId: 'emp-1', siteId: 'site-1', date: '2026-06-13', status: 'PRESENT' },
  { id: 'att-14', employeeId: 'emp-2', siteId: 'site-1', date: '2026-06-13', status: 'PRESENT' },
  { id: 'att-15', employeeId: 'emp-3', siteId: 'site-1', date: '2026-06-13', status: 'PRESENT' },
  { id: 'att-16', employeeId: 'emp-4', siteId: 'site-1', date: '2026-06-13', status: 'PRESENT' },
  { id: 'att-17', employeeId: 'emp-5', siteId: 'site-1', date: '2026-06-13', status: 'PRESENT' },
  { id: 'att-18', employeeId: 'emp-6', siteId: 'site-1', date: '2026-06-13', status: 'ABSENT' },

  // 14 June 2026 (Absences and Lates)
  { id: 'att-19', employeeId: 'emp-1', siteId: 'site-1', date: '2026-06-14', status: 'PRESENT' },
  { id: 'att-20', employeeId: 'emp-2', siteId: 'site-1', date: '2026-06-14', status: 'PRESENT' },
  { id: 'att-21', employeeId: 'emp-3', siteId: 'site-1', date: '2026-06-14', status: 'ABSENT' },
  { id: 'att-22', employeeId: 'emp-4', siteId: 'site-1', date: '2026-06-14', status: 'PRESENT' },
  { id: 'att-23', employeeId: 'emp-5', siteId: 'site-1', date: '2026-06-14', status: 'LATE' },
  { id: 'att-24', employeeId: 'emp-6', siteId: 'site-1', date: '2026-06-14', status: 'PRESENT' },

  // 15 June 2026 (Today)
  { id: 'att-25', employeeId: 'emp-1', siteId: 'site-1', date: '2026-06-15', status: 'PRESENT' },
  { id: 'att-26', employeeId: 'emp-2', siteId: 'site-1', date: '2026-06-15', status: 'PRESENT' },
  { id: 'att-27', employeeId: 'emp-3', siteId: 'site-1', date: '2026-06-15', status: 'PRESENT' },
  { id: 'att-28', employeeId: 'emp-4', siteId: 'site-1', date: '2026-06-15', status: 'PRESENT' },
  { id: 'att-29', employeeId: 'emp-5', siteId: 'site-1', date: '2026-06-15', status: 'PRESENT' },
  { id: 'att-30', employeeId: 'emp-6', siteId: 'site-1', date: '2026-06-15', status: 'PRESENT' },
];

export const MOCK_ADVANCES: AdvancePayment[] = [
  {
    id: 'adv-1',
    employeeId: 'emp-2',
    employeeName: 'Ousmane Sow',
    siteId: 'site-1',
    amount: 15000,
    date: '2026-06-12',
    status: 'APPROVED',
    description: 'Avance médicale pour ordonnance pharmacie enfant.'
  },
  {
    id: 'adv-2',
    employeeId: 'emp-1',
    employeeName: 'Pathé Diop',
    siteId: 'site-1',
    amount: 30000,
    date: '2026-06-14',
    status: 'PENDING',
    description: 'Achat de petit outillage personnel et transport.'
  },
  {
    id: 'adv-3',
    employeeId: 'emp-5',
    employeeName: 'Abdoulaye Cissé',
    siteId: 'site-1',
    amount: 10000,
    date: '2026-06-10',
    status: 'REJECTED',
    description: 'Demande injustifiée pour un nouvel équipement non agréé.'
  }
];

export const MOCK_SALARIES: SalaryPayment[] = [
  {
    id: 'sal-1',
    employeeId: 'emp-1',
    employeeName: 'Pathé Diop',
    siteId: 'site-1',
    date: 'Mai 2026',
    daysWorked: 26,
    grossPay: 312000,
    advancesDeducted: 10000,
    extraDeductions: 0,
    netPay: 302000,
    status: 'PAID'
  },
  {
    id: 'sal-2',
    employeeId: 'emp-2',
    employeeName: 'Ousmane Sow',
    siteId: 'site-1',
    date: 'Mai 2026',
    daysWorked: 24,
    grossPay: 360000,
    advancesDeducted: 20000,
    extraDeductions: 5000,
    netPay: 335000,
    status: 'PAID'
  },
  {
    id: 'sal-3',
    employeeId: 'emp-3',
    employeeName: 'Ibrahima Baldé',
    siteId: 'site-1',
    date: 'Mai 2026',
    daysWorked: 25,
    grossPay: 350000,
    advancesDeducted: 0,
    extraDeductions: 0,
    netPay: 350000,
    status: 'PENDING'
  }
];

export const MOCK_MATERIALS: InventoryMaterial[] = [
  { id: 'mat-1', siteId: 'site-1', category: 'CIMENT', name: 'Sococim CPJ 42.5 (Sacs)', stockRemaining: 155, minStockAlert: 50, unit: 'Sacs' },
  { id: 'mat-2', siteId: 'site-1', category: 'FER', name: 'Fer de 12 à béton (HA)', stockRemaining: 12, minStockAlert: 20, unit: 'Barres' }, // Alert trigger!
  { id: 'mat-3', siteId: 'site-1', category: 'SABLE', name: 'Sable fin de mer', stockRemaining: 45, minStockAlert: 15, unit: 'Tonnes' },
  { id: 'mat-4', siteId: 'site-1', category: 'GRAVIER', name: 'Gravier concassé 15/25', stockRemaining: 30, minStockAlert: 10, unit: 'Tonnes' },
  { id: 'mat-5', siteId: 'site-1', category: 'BOIS', name: 'Bois de coffrage (Madriers)', stockRemaining: 80, minStockAlert: 30, unit: 'Pièces' },
  { id: 'mat-6', siteId: 'site-2', category: 'PEINTURE', name: 'Peinture glycéro mate blanche', stockRemaining: 25, minStockAlert: 5, unit: 'Seaux' },
];

export const MOCK_MATERIAL_TRANSACTIONS: MaterialTransaction[] = [
  { id: 'mtr-1', materialId: 'mat-1', siteId: 'site-1', type: 'ENTRY', quantity: 200, date: '2026-06-10 08:30', user: 'Cheikh Sarr' },
  { id: 'mtr-2', materialId: 'mat-1', siteId: 'site-1', type: 'EXIT', quantity: 45, date: '2026-06-12 14:00', user: 'Pathé Diop' },
  { id: 'mtr-3', materialId: 'mat-2', siteId: 'site-1', type: 'EXIT', quantity: 15, date: '2026-06-15 11:15', user: 'Moussa Ndiaye' }
];

export const MOCK_EXPENSES: SiteExpense[] = [
  { id: 'exp-1', siteId: 'site-1', category: 'MATERIAUX', amount: 1250000, description: 'Livraison de 100 barres de fer HA 12 par Comptoir BTP', date: '2026-06-08' },
  { id: 'exp-2', siteId: 'site-1', category: 'CARBURANT', amount: 75000, description: 'Plein Gazole pour excavatrice et camion grue', date: '2026-06-11' },
  { id: 'exp-3', siteId: 'site-1', category: 'LOCATION_MATERIEL', amount: 450000, description: 'Location bétonnière et échafaudage de façade (1 semaine)', date: '2026-06-12' },
  { id: 'exp-4', siteId: 'site-1', category: 'MAIN_DOEUVRE', amount: 980000, description: 'Paie journalière et avances de la semaine précédente', date: '2026-06-13' },
  { id: 'exp-5', siteId: 'site-1', category: 'TRANSPORT', amount: 150000, description: 'Livraison sables et graviers par camions bennes', date: '2026-06-14' },
];

export const MOCK_REPORTS: ConstructionReport[] = [
  {
    id: 'rep-1',
    siteId: 'site-1',
    type: 'DAILY',
    authorName: 'Cheikh Tidiane Sarr',
    date: '2026-06-14',
    progressPercentage: 67,
    expensesTotal: 2905000,
    issuesEncountered: 'Retard de livraison sur les poutrelles métalliques et tension sur le stockage du fer HA.',
    proposedSolutions: 'Lancer une consultation d\'urgence auprès d\'un fournisseur secondaire à Dakar.',
    activeWorkersCount: 18,
    forecastNextWeek: 'Coulage de la dalle du 3ème étage prévu pour mercredi; démarrage enduits extérieurs.',
    approvedByDirector: true
  }
];

export const MOCK_PHOTOS: SitePhoto[] = [
  { id: 'pic-1', siteId: 'site-1', title: 'Fondations creusées', category: 'AVANT', imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80', date: '2026-02-15', coordinates: '14.7111° N, 17.4725° W' },
  { id: 'pic-2', siteId: 'site-1', title: 'Pose de la dalle premier niveau', category: 'PROGRESS', imageUrl: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80', date: '2026-04-22', coordinates: '14.7112° N, 17.4726° W' },
  { id: 'pic-3', siteId: 'site-1', title: 'Coffrage du troisième étage', category: 'PROGRESS', imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80', date: '2026-06-12', coordinates: '14.7111° N, 17.4724° W' }
];

export const MOCK_DOCUMENTS: SiteDocument[] = [
  { id: 'doc-1', siteId: 'site-1', name: 'Plan_Coffrage_R+5.pdf', type: 'PLAN', fileSize: '14.2 MB', uploadedAt: '2026-02-12', url: '#' },
  { id: 'doc-2', siteId: 'site-1', name: 'Devis_Initial_Lafarge_Signe.pdf', type: 'DEVIS', fileSize: '3.4 MB', uploadedAt: '2026-02-15', url: '#' },
  { id: 'doc-3', siteId: 'site-1', name: 'Contrat_Sénégal_Holding_Final.pdf', type: 'CONTRACT', fileSize: '8.1 MB', uploadedAt: '2026-02-20', url: '#' },
  { id: 'doc-4', siteId: 'site-1', name: 'Facture_Fer_ComptoirBTP_0806.pdf', type: 'INVOICE', fileSize: '1.1 MB', uploadedAt: '2026-06-08', url: '#' },
];

export const MOCK_ACTIVITY_LOGS: SiteActivityLog[] = [
  { id: 'log-1', siteId: 'site-1', user: 'Cheikh Sarr', action: 'Pointage réalisé pour 6 ouvriers', date: '2026-06-15 08:15' },
  { id: 'log-2', siteId: 'site-1', user: 'Cheikh Sarr', action: 'Création d\'une demande d\'avance pour Pathé Diop (30 000 FCFA)', date: '2026-06-14 17:30' },
  { id: 'log-3', siteId: 'site-1', user: 'Fatou Bensouda', action: 'Validation de l\'avance de Ousmane Sow (15 000 FCFA)', date: '2026-06-13 11:20' },
  { id: 'log-4', siteId: 'site-1', user: 'Amadou Diallo', action: 'Approbation du rapport hebdomadaire du 14 Juin', date: '2026-06-14 20:00' },
];

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  { id: 'not-1', content: 'Demande d\'avance de 30,000 FCFA soumise par Pathé Diop', type: 'INFO', date: 'Il y a 10 minutes', read: false },
  { id: 'not-2', content: 'Niveau critique de Fer HA 12 : Stock restant (12 barres) inférieur au seuil d\'alerte', type: 'CRITICAL', date: 'Il y a 2 heures', read: false },
  { id: 'not-3', content: 'Clôture de la paie de Mai réalisée par Fatou Bensouda', type: 'SUCCESS', date: 'Hier', read: true },
  { id: 'not-4', content: 'Alerte budgétaire : Dépenses de Cité Keur Gorgui approchent 75% du budget d\'étape', type: 'WARNING', date: 'Il y a 2 jours', read: true },
];

export const DEFAULT_SETTINGS: CompanySettings = {
  name: 'BatiManager Sénégal S.A.R.L.',
  logo: '🏗️',
  currency: 'FCFA',
  taxRate: 18, // 18% TVA au Sénégal
  address: 'Avenue Cheikh Anta Diop, Immeuble Horizon, Dakar',
};
