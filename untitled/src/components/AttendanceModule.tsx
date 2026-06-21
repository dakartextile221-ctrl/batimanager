import React, { useState } from 'react';
import { Employee, Attendance, AttendanceStatus } from '../types';
import { 
  Calendar, 
  Check, 
  X, 
  Clock, 
  CheckCircle2, 
  Award, 
  TrendingUp, 
  Users
} from 'lucide-react';

interface AttendanceModuleProps {
  employees: Employee[];
  attendances: Attendance[];
  selectedSiteId: string;
  onUpdateAttendance: (employeeId: string, date: string, status: AttendanceStatus) => void;
  isDarkMode: boolean;
}

export default function AttendanceModule({
  employees,
  attendances,
  selectedSiteId,
  onUpdateAttendance,
  isDarkMode
}: AttendanceModuleProps) {
  
  const [selectedDate, setSelectedDate] = useState<string>('2026-06-15'); // Current date simulation
  const [successMessage, setSuccessMessage] = useState('');

  const handleStatusClick = (employeeId: string, status: AttendanceStatus) => {
    onUpdateAttendance(employeeId, selectedDate, status);
  };

  const handleSaveBatch = () => {
    setSuccessMessage('Pointage quotidien enregistré et synchronisé avec le service de comptabilité.');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Get attendance state for each employee on the selected day
  const getEmployeeStatus = (employeeId: string): AttendanceStatus | undefined => {
    const match = attendances.find(
      att => att.employeeId === employeeId && att.date === selectedDate && att.siteId === selectedSiteId
    );
    return match ? match.status : undefined;
  };

  // Calculate statistics for the selected day
  const todayAttendances = attendances.filter(a => a.date === selectedDate && a.siteId === selectedSiteId);
  const presentCount = todayAttendances.filter(a => a.status === 'PRESENT' || a.status === 'LATE').length;
  const lateCount = todayAttendances.filter(a => a.status === 'LATE').length;
  const absentCount = todayAttendances.filter(a => a.status === 'ABSENT').length;

  const cardStyle = isDarkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-gray-200 text-gray-900 shadow-sm';
  const textMuted = isDarkMode ? 'text-zinc-400' : 'text-gray-500';
  const inputStyle = isDarkMode 
    ? 'bg-zinc-800 border-zinc-700 text-zinc-100' 
    : 'bg-white border-gray-300 text-gray-900';

  return (
    <div id="attendance-module" className="space-y-6">
      
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-amber-500">Pointage Quotidien</h1>
          <p className={`text-sm ${textMuted}`}>Enregistrez les présences, absences et retards de vos équipes sur chantier.</p>
        </div>

        {/* Date Selector input */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-zinc-400">Date de Pointage :</span>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className={`text-xs p-2 rounded-lg border focus:ring-1 focus:ring-amber-500 outline-none font-semibold ${inputStyle}`}
          />
        </div>
      </div>

      {successMessage && (
        <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Stats Summary for Selected Day */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className={`p-4 rounded-xl border ${cardStyle}`}>
          <span className={`block text-[10px] uppercase font-bold text-zinc-500`}>Total Ciblés</span>
          <span className="text-xl font-bold text-amber-500 flex items-center gap-1">
            <Users className="w-5 h-5 text-amber-500" />
            {employees.length} artisans
          </span>
        </div>
        <div className={`p-4 rounded-xl border ${cardStyle}`}>
          <span className={`block text-[10px] uppercase font-bold text-zinc-500`}>Présents</span>
          <span className="text-xl font-bold text-emerald-500 flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            {presentCount}
          </span>
        </div>
        <div className={`p-4 rounded-xl border ${cardStyle}`}>
          <span className={`block text-[10px] uppercase font-bold text-zinc-500`}>Retards</span>
          <span className="text-xl font-bold text-yellow-500 flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            {lateCount}
          </span>
        </div>
        <div className={`p-4 rounded-xl border ${cardStyle}`}>
          <span className={`block text-[10px] uppercase font-bold text-zinc-500`}>Absents</span>
          <span className="text-xl font-bold text-rose-500 flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            {absentCount}
          </span>
        </div>
      </div>

      {/* Checking Table panel */}
      <div className={`p-6 rounded-xl border overflow-x-auto ${cardStyle}`}>
        <table className="w-full text-left border-collapse" style={{ minWidth: '600px' }}>
          <thead>
            <tr className="border-b border-zinc-800 text-xs text-zinc-400 uppercase font-bold">
              <th className="pb-3">Photo & Artisan</th>
              <th className="pb-3">Corps de Métier</th>
              <th className="pb-3 text-center">Présent (Travail)</th>
              <th className="pb-3 text-center">Retard</th>
              <th className="pb-3 text-center">Absent</th>
              <th className="pb-3 text-right">Statut Actuel</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {employees.map((emp) => {
              const currentStatus = getEmployeeStatus(emp.id);

              return (
                <tr key={emp.id} className="text-xs hover:bg-zinc-800/10 transition-colors">
                  <td className="py-4 font-bold flex items-center gap-3">
                    <img
                      src={emp.photo || 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=40&h=40&q=80'}
                      alt={emp.firstName}
                      className="w-8 h-8 rounded-full object-cover border border-amber-500/20"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="block font-bold whitespace-nowrap">{emp.firstName} {emp.lastName}</span>
                      <span className="text-[10px] text-zinc-500">{emp.phone}</span>
                    </div>
                  </td>

                  <td className="py-4">
                    <span className="font-semibold text-amber-500/90">{emp.category}</span>
                  </td>

                  {/* Present Action */}
                  <td className="py-4 text-center">
                    <button
                      onClick={() => handleStatusClick(emp.id, 'PRESENT')}
                      className={`p-2 rounded-full cursor-pointer transition-all ${
                        currentStatus === 'PRESENT'
                          ? 'bg-emerald-500 text-white shadow-md'
                          : 'bg-zinc-800/40 text-zinc-400 hover:bg-zinc-800 hover:text-emerald-400'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </td>

                  {/* Late Action */}
                  <td className="py-4 text-center">
                    <button
                      onClick={() => handleStatusClick(emp.id, 'LATE')}
                      className={`p-2 rounded-full cursor-pointer transition-all ${
                        currentStatus === 'LATE'
                          ? 'bg-yellow-500 text-zinc-950 shadow-md'
                          : 'bg-zinc-800/40 text-zinc-400 hover:bg-zinc-800 hover:text-yellow-400'
                      }`}
                    >
                      <Clock className="w-4 h-4" />
                    </button>
                  </td>

                  {/* Absent Action */}
                  <td className="py-4 text-center">
                    <button
                      onClick={() => handleStatusClick(emp.id, 'ABSENT')}
                      className={`p-2 rounded-full cursor-pointer transition-all system-touch ${
                        currentStatus === 'ABSENT'
                          ? 'bg-rose-500 text-white shadow-md'
                          : 'bg-zinc-800/40 text-zinc-400 hover:bg-zinc-800 hover:text-rose-400'
                      }`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </td>

                  {/* Current State Text */}
                  <td className="py-4 text-right">
                    {currentStatus ? (
                      <span className={`p-1 px-2 rounded-md font-extrabold uppercase text-[10px] ${
                        currentStatus === 'PRESENT' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15'
                          : currentStatus === 'LATE' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/15' : 'bg-rose-500/10 text-rose-500 border border-rose-500/15'
                      }`}>
                        {currentStatus === 'PRESENT' ? 'Présent' : currentStatus === 'LATE' ? 'En Retard' : 'Absent'}
                      </span>
                    ) : (
                      <span className="text-[10px] text-zinc-500 font-bold uppercase italic">Non Pointé</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Action button */}
        <div className="mt-6 pt-4 border-t border-zinc-800 flex justify-end">
          <button
            onClick={handleSaveBatch}
            className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs cursor-pointer shadow-md transition-all flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            Enregistrer le pointage du jour
          </button>
        </div>
      </div>

    </div>
  );
}
