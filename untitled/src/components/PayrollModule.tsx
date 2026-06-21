import React, { useState } from 'react';
import { 
  Employee, 
  SalaryPayment, 
  AdvancePayment, 
  Attendance 
} from '../types';
import { 
  Coins, 
  FileText, 
  TrendingUp, 
  CoinsIcon, 
  Plus, 
  Check, 
  X, 
  Printer, 
  AlertCircle, 
  User, 
  Calendar,
  DollarSign
} from 'lucide-react';

interface PayrollProps {
  employees: Employee[];
  salaries: SalaryPayment[];
  advances: AdvancePayment[];
  attendances: Attendance[];
  onApproveAdvance: (advId: string) => void;
  onRejectAdvance: (advId: string) => void;
  onAddAdvance: (adv: AdvancePayment) => void;
  onPaySalary: (salId: string) => void;
  isDarkMode: boolean;
}

export default function PayrollModule({
  employees,
  salaries,
  advances,
  attendances,
  onApproveAdvance,
  onRejectAdvance,
  onAddAdvance,
  onPaySalary,
  isDarkMode
}: PayrollProps) {
  
  const [activeSubTab, setActiveSubTab] = useState<'salaries' | 'advances'>('salaries');
  const [selectedPayslip, setSelectedPayslip] = useState<SalaryPayment | null>(null);
  const [showAddAdvanceForm, setShowAddAdvanceForm] = useState(false);

  // New advance form states
  const [advEmployeeId, setAdvEmployeeId] = useState(employees[0]?.id || '');
  const [advAmount, setAdvAmount] = useState('15000');
  const [advDesc, setAdvDesc] = useState('');

  const handleCreateAdvanceReq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!advEmployeeId || !advAmount) return;

    const matchedEmp = employees.find(emp => emp.id === advEmployeeId);
    if (!matchedEmp) return;

    const newAdv: AdvancePayment = {
      id: `adv-${Date.now()}`,
      employeeId: advEmployeeId,
      employeeName: `${matchedEmp.firstName} ${matchedEmp.lastName}`,
      siteId: 'site-1',
      amount: parseFloat(advAmount) || 15000,
      date: new Date().toISOString().split('T')[0],
      status: 'PENDING',
      description: advDesc
    };

    onAddAdvance(newAdv);
    setAdvDesc('');
    setShowAddAdvanceForm(false);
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
    <div id="payroll-module" className="space-y-6">
      
      {/* Header and Sub Tabs */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-amber-500">Comptabilité & Paie</h1>
          <p className={`text-sm ${textMuted}`}>Calculez la rémunération brute ou nette, soumettez des avances et éditez des reçus de fiches de paie certifiés.</p>
        </div>

        {/* Sub Navigation */}
        <div className="flex bg-zinc-800/50 p-1 rounded-xl border border-zinc-850">
          <button
            onClick={() => setActiveSubTab('salaries')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'salaries'
                ? 'bg-amber-600 text-white'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            💰 Grille de Paie
          </button>
          <button
            onClick={() => setActiveSubTab('advances')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'advances'
                ? 'bg-amber-600 text-white'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            💸 Avances & Acomptes
          </button>
        </div>
      </div>

      {/* SUB TAB 1: SALARIES MATRIX */}
      {activeSubTab === 'salaries' && (
        <div className="space-y-6">
          <div className={`p-6 rounded-xl border overflow-x-auto ${cardStyle}`}>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-amber-500">États généraux des salaires (Mai / Juin 2026)</h3>

            <table className="w-full text-left border-collapse" style={{ minWidth: '700px' }}>
              <thead>
                <tr className="border-b border-zinc-800 text-xs text-zinc-400 uppercase font-bold">
                  <th className="pb-3">Artisan</th>
                  <th className="pb-3 text-center">Jours Travaillés</th>
                  <th className="pb-3 text-right">Salaire Brut</th>
                  <th className="pb-3 text-right text-rose-400">Avances Déduites</th>
                  <th className="pb-3 text-right text-emerald-400">Net À Payer</th>
                  <th className="pb-3 text-center">Statut Paie</th>
                  <th className="pb-3 text-right">Actions comptables</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/40">
                {salaries.map((sal) => {
                  const emp = employees.find(e => e.id === sal.employeeId);
                  
                  return (
                    <tr key={sal.id} className="text-xs hover:bg-zinc-800/10 transition-colors">
                      <td className="py-4">
                        <span className="font-bold block">{sal.employeeName}</span>
                        <span className="text-[10px] text-zinc-500">Division: {emp?.category || "Artisan"}</span>
                      </td>
                      <td className="py-4 text-center">
                        <span className="font-semibold bg-zinc-800 px-2 py-1 rounded">{sal.daysWorked} jours</span>
                      </td>
                      <td className="py-4 text-right">
                        <span className="font-bold">{formatCurrency(sal.grossPay)}</span>
                      </td>
                      <td className="py-4 text-right text-rose-400 font-bold">
                        -{formatCurrency(sal.advancesDeducted)}
                      </td>
                      <td className="py-4 text-right text-emerald-400 font-bold text-sm">
                        {formatCurrency(sal.netPay)}
                      </td>
                      <td className="py-4 text-center">
                        <span className={`p-1 px-2 text-[10px] font-bold rounded uppercase ${
                          sal.status === 'PAID' 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15'
                            : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/15'
                        }`}>
                          {sal.status === 'PAID' ? 'Décaissé' : 'En calcul / Retard'}
                        </span>
                      </td>
                      <td className="py-4 text-right flex gap-2 justify-end">
                        {sal.status !== 'PAID' && (
                          <button
                            onClick={() => onPaySalary(sal.id)}
                            className="p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-[10px]"
                          >
                            Payer
                          </button>
                        )}
                        <button
                          onClick={() => setSelectedPayslip(sal)}
                          className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-amber-500 border border-zinc-700 rounded text-[10px] flex items-center gap-1"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          Reçu Paye
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Payslip Render Modal Component */}
          {selectedPayslip && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
              <div id="payslip-modal" className={`w-full max-w-2xl p-8 rounded-2xl shadow-2xl relative border ${isDarkMode ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-white border-zinc-300 text-gray-950'}`}>
                
                {/* Close Button */}
                <button 
                  onClick={() => setSelectedPayslip(null)} 
                  className="absolute top-4 right-4 text-xs font-bold text-zinc-400 hover:text-white bg-zinc-800 border border-zinc-700 px-2.5 py-1 rounded"
                >
                  Fermer [X]
                </button>

                {/* Printable Slip layout */}
                <div className="space-y-6 pt-2 font-sans">
                  
                  {/* Slip Header */}
                  <div className="flex justify-between items-start border-b border-zinc-800/80 pb-4">
                    <div>
                      <h2 className="text-xl font-extrabold text-amber-500">🏗️ BatiManager Sénégal</h2>
                      <span className="text-[10px] text-zinc-500 block">Avenue Cheikh Anta Diop, Immeuble Horizon, Dakar</span>
                    </div>
                    <div className="text-right">
                      <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Bulletin Individuel de Paiement</h3>
                      <span className="text-[10px] font-semibold text-zinc-400 block mt-1">N° REF-2026-PAY-{selectedPayslip.id}</span>
                    </div>
                  </div>

                  {/* Payee Info grid */}
                  <div className="grid grid-cols-2 gap-6 text-xs bg-zinc-900/40 p-3 rounded-lg border border-zinc-800">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-zinc-500 block mb-1">Employeur</span>
                      <strong className="block text-zinc-100">BatiManager Sénégal S.A.R.L.</strong>
                      <span className="text-zinc-500 text-[10px]">TVA sénégalaise active (18%)</span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-zinc-500 block mb-1">Bénéficiaire</span>
                      <strong className="block text-amber-500">{selectedPayslip.employeeName}</strong>
                      <span className="text-zinc-500 text-[10px]">Salarié Ouvrier BTP</span>
                    </div>
                  </div>

                  {/* Calculations Sheet table */}
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 block">Détails des gains et retenues</span>
                    <div className="border border-zinc-800 rounded-lg overflow-hidden">
                      <table className="w-full text-xs text-left">
                        <thead>
                          <tr className="bg-zinc-900 text-zinc-400 font-bold border-b border-zinc-800 text-[9px] uppercase">
                            <th className="p-2.5">Rubrique Description</th>
                            <th className="p-2.5 text-center">Nombre</th>
                            <th className="p-2.5 text-right">Part Ouvrière</th>
                            <th className="p-2.5 text-right">Retenues</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800">
                          <tr>
                            <td className="p-2.5">Salaire de Base de Référence</td>
                            <td className="p-2.5 text-center">{selectedPayslip.daysWorked} Jours</td>
                            <td className="p-2.5 text-right">{formatCurrency(selectedPayslip.grossPay)}</td>
                            <td className="p-2.5 text-right">-</td>
                          </tr>
                          <tr>
                            <td className="p-2.5">Avances sur salaires octroyées (Acomptes)</td>
                            <td className="p-2.5 text-center">Déduit</td>
                            <td className="p-2.5 text-right">-</td>
                            <td className="p-2.5 text-right text-rose-400">-{formatCurrency(selectedPayslip.advancesDeducted)}</td>
                          </tr>
                          {selectedPayslip.extraDeductions > 0 && (
                            <tr>
                              <td className="p-2.5 text-rose-400">Retenues d'absence / Dommages outillage</td>
                              <td className="p-2.5 text-center">Sanction</td>
                              <td className="p-2.5 text-right">-</td>
                              <td className="p-2.5 text-right text-rose-400">-{formatCurrency(selectedPayslip.extraDeductions)}</td>
                            </tr>
                          )}
                        </tbody>
                        <tfoot>
                          <tr className="bg-zinc-900 border-t border-zinc-800 text-sm font-black">
                            <td className="p-2.5" colSpan={2}>Net Décaissé sur Compte Teranga</td>
                            <td className="p-2.5 text-right text-emerald-400" colSpan={2}>
                              {formatCurrency(selectedPayslip.netPay)}
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>

                  {/* Guarantee label and Signature panel */}
                  <div className="flex justify-between items-end pt-6 border-t border-zinc-800/80">
                    <div className="text-[10px] text-zinc-500 max-w-sm">
                      Ce bulletin atteste du paiement intégral du solde représenté ci-dessus par virement bancaire ou écolé en liquide, en conformité avec les conventions de Dakar.
                    </div>
                    <div className="border border-zinc-800 rounded p-3 text-center w-40 h-20 flex flex-col justify-between">
                      <span className="text-[9px] uppercase font-extrabold text-zinc-500 block border-b border-zinc-800 pb-1">Visa Comptabilité</span>
                      <span className="text-[10px] font-bold text-amber-500/80 italic">BATIMANAGER OK</span>
                    </div>
                  </div>

                </div>

                {/* Print button integrations */}
                <div className="mt-6 flex justify-end gap-3 border-t border-dashed border-zinc-800 pt-4">
                  <button 
                    onClick={() => { setSelectedPayslip(null); }} 
                    className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded font-semibold text-xs cursor-pointer hover:bg-zinc-700"
                  >
                    Fermer l'aperçu
                  </button>
                  <button 
                    onClick={() => { alert('Impression du reçu en PDF...'); }} 
                    className="px-4 py-2 bg-amber-600 text-white rounded font-bold text-xs flex items-center gap-1 cursor-pointer hover:bg-amber-700 shadow-md"
                  >
                    <Printer className="w-4 h-4" />
                    Télécharger Reçu PDF / Imprimer
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>
      )}

      {/* SUB TAB 2: ADVANCES DEMANDS LEDGER */}
      {activeSubTab === 'advances' && (
        <div className="space-y-6">
          
          {/* Create Demande form widget */}
          <div className="flex justify-between items-center bg-zinc-800/10 p-4 rounded-xl border border-zinc-800/50">
            <div>
              <span className="text-xs font-bold block text-amber-500 uppercase tracking-wider">Demander une Avance Ouvrier</span>
              <span className={`text-[10px] block ${textMuted}`}>Entrez un montant qui se verra imputé de la paie du mois</span>
            </div>
            <button
              onClick={() => setShowAddAdvanceForm(!showAddAdvanceForm)}
              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-xs flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Rédiger Demande
            </button>
          </div>

          {showAddAdvanceForm && (
            <div className={`p-5 rounded-xl border animate-fadeIn ${cardStyle}`}>
              <form onSubmit={handleCreateAdvanceReq} className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Artisan requérant</label>
                  <select
                    value={advEmployeeId}
                    onChange={(e) => setAdvEmployeeId(e.target.value)}
                    className={`w-full text-xs p-2.5 rounded-lg border focus:ring-1 focus:ring-amber-500 outline-none ${isDarkMode ? 'bg-zinc-800 text-white border-zinc-700' : 'bg-white border-gray-300'}`}
                  >
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>{emp.firstName} {emp.lastName} [{emp.category}]</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Montant requis (FCFA)</label>
                  <input
                    type="number"
                    required
                    value={advAmount}
                    onChange={(e) => setAdvAmount(e.target.value)}
                    className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Motif / Justificatif brièvement décrit</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Ordonnance pharmacie"
                    value={advDesc}
                    onChange={(e) => setAdvDesc(e.target.value)}
                    className={`w-full text-xs p-2.5 rounded-lg border outline-none ${inputStyle}`}
                  />
                </div>
                <div className="md:col-span-3 pt-2">
                  <button type="submit" className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded text-xs">
                    Soumettre Demande d'Avance
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Registry Ledger list */}
          <div className="space-y-3">
            {advances.map((adv) => (
              <div key={adv.id} className="p-4 rounded-xl border border-zinc-850 bg-zinc-850/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-amber-500/10 transition-colors">
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-bold">{adv.employeeName}</span>
                    <span className={`text-[10px] p-0.5 px-2 font-bold uppercase rounded ${
                      adv.status === 'APPROVED' 
                        ? 'bg-emerald-500/15 text-emerald-400' 
                        : adv.status === 'REJECTED' ? 'bg-rose-500/15 text-rose-400' : 'bg-yellow-500/15 text-yellow-500'
                    }`}>
                      {adv.status === 'APPROVED' ? 'Validé' : adv.status === 'REJECTED' ? 'Réfuté' : 'En Attente'}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-300 font-medium italic">"{adv.description || "Aucune description"}"</p>
                  <span className="text-[10px] text-zinc-500 block">Date de dépôt : {adv.date}</span>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                  <div className="text-right">
                    <span className="block text-[9px] uppercase font-bold text-zinc-400 font-mono">Montant</span>
                    <strong className="text-xs text-amber-500">{formatCurrency(adv.amount)}</strong>
                  </div>

                  {/* Actions to approve or Reject */}
                  {adv.status === 'PENDING' && (
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => onApproveAdvance(adv.id)}
                        className="p-1 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-[10px] cursor-pointer flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" /> Approuver
                      </button>
                      <button
                        onClick={() => onRejectAdvance(adv.id)}
                        className="p-1 px-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 border border-zinc-750 rounded font-semibold text-[10px] cursor-pointer flex items-center gap-1"
                      >
                        <X className="w-3.5 h-3.5" /> Refuser
                      </button>
                    </div>
                  )}
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
