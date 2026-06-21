import React, { useState } from 'react';
import { AppUser, UserRole } from '../types';
import { MOCK_USERS } from '../data/mockData';
import { Shield, Eye, EyeOff, LayoutTemplate, Construction } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (user: AppUser) => void;
  isDarkMode: boolean;
}

export default function Login({ onLoginSuccess, isDarkMode }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Quick select roles to facilitate easy demonstration of each feature
  const handleQuickLogin = (role: UserRole) => {
    setIsLoading(true);
    setTimeout(() => {
      const user = MOCK_USERS.find(u => u.role === role) || MOCK_USERS[0];
      onLoginSuccess(user);
      setIsLoading(false);
    }, 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const matchedUser = MOCK_USERS.find(
        u => u.email.toLowerCase() === email.toLowerCase().trim()
      );

      if (matchedUser) {
        onLoginSuccess(matchedUser);
      } else {
        setError('Adresse email ou mot de passe incorrect. Vous pouvez également utiliser les raccourcis de rôle ci-dessous.');
      }
      setIsLoading(false);
    }, 800);
  };

  const bgStyle = isDarkMode ? 'bg-zinc-950 text-zinc-100' : 'bg-gray-50 text-gray-900';
  const cardStyle = isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-gray-200';
  const inputStyle = isDarkMode 
    ? 'bg-zinc-800 border-zinc-700 text-white focus:ring-amber-500 focus:border-amber-500' 
    : 'bg-white border-gray-300 text-gray-900 focus:ring-amber-600 focus:border-amber-600';

  return (
    <div id="login-container" className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${bgStyle}`}>
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none overflow-hidden flex items-center justify-center">
        <div className="w-[120%] h-[120%] rotate-12 border-spacing-8 border border-amber-600/30 flex items-center justify-around flex-wrap gap-8">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="w-96 h-40 border border-amber-500/20 rounded-xl" />
          ))}
        </div>
      </div>

      <div className="w-full max-w-5xl grid md:grid-cols-12 gap-0 rounded-2xl overflow-hidden shadow-2xl border relative z-10 transition-all duration-300" style={{ minHeight: '600px' }}>
        
        {/* Banner Column */}
        <div className="md:col-span-5 bg-gradient-to-br from-amber-600 to-amber-800 p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80')] mix-blend-multiply opacity-25 bg-cover bg-center" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/20">
                <Construction className="w-8 h-8 text-amber-300" />
              </div>
              <span className="text-2xl font-black tracking-tight font-sans">BatiManager</span>
            </div>
          </div>

          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl font-extrabold leading-tight">
              La plateforme de pilotage de vos chantiers de BTP.
            </h2>
            <p className="text-amber-100 font-light text-sm leading-relaxed">
              Suivi de l'avancement physique, pointage de présence des ouvriers, gestion financière des avances et salaires, et audit analytique automatique piloté par IA.
            </p>
          </div>

          <div className="relative z-10 text-xs text-amber-200 border-t border-white/20 pt-4 flex items-center justify-between">
            <span>Développement & Suivi BTP</span>
            <span>Vite + React 19 + Gemini</span>
          </div>
        </div>

        {/* Form Column */}
        <div className={`md:col-span-7 p-8 md:p-12 flex flex-col justify-between border-t md:border-t-0 md:border-l ${cardStyle}`}>
          <div>
            <div className="mb-8">
              <h1 className="text-2xl font-bold tracking-tight">Espace de Connexion</h1>
              <p className="text-sm text-zinc-400 mt-1">Connectez-vous à votre espace projet ou simulez un rôle ci-dessous.</p>
            </div>

            {error && (
              <div className="mb-6 p-4 rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-500 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">Adresse Email Professionnelle</label>
                <input
                  id="email-input"
                  type="email"
                  required
                  placeholder="exemple: cheikh@batimanager.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all duration-200 ${inputStyle}`}
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">Mot de Passe</label>
                  <a href="#forgot" className="text-xs text-amber-500 hover:text-amber-600 transition-colors">Mot de passe oublié ?</a>
                </div>
                <div className="relative">
                  <input
                    id="password-input"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Saisissez votre mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all duration-200 pr-10 ${inputStyle}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="remember"
                  defaultChecked
                  className="rounded border-gray-300 text-amber-600 focus:ring-amber-500 h-4 w-4 bg-transparent"
                />
                <label htmlFor="remember" className="text-xs text-zinc-400 select-none">Rester connecté sur cet appareil durant la session</label>
              </div>

              <button
                id="login-submit-button"
                type="submit"
                disabled={isLoading}
                className="w-full mt-6 py-3 bg-amber-600 hover:bg-amber-700 active:transform active:scale-95 text-white font-semibold rounded-xl transition-all duration-200 flex justify-center items-center shadow-md cursor-pointer text-sm"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Connexion en cours...
                  </span>
                ) : (
                  "Se connecter"
                )}
              </button>
            </form>
          </div>

          <div className="mt-8 border-t border-dashed border-zinc-700/50 pt-6">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">Accès Rapide Démo (Simuler un rôle)</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('ADMIN')}
                className="px-2 py-2 bg-zinc-800 hover:bg-zinc-700 text-amber-400 text-[11px] font-medium rounded-lg text-center transition-colors border border-zinc-700/40"
              >
                🛠️ Admin
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('DIRECTOR')}
                className="px-2 py-2 bg-zinc-800 hover:bg-zinc-700 text-amber-400 text-[11px] font-medium rounded-lg text-center transition-colors border border-zinc-700/40"
              >
                📈 Directeur
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('MANAGER')}
                className="px-2 py-2 bg-zinc-800 hover:bg-zinc-700 text-amber-400 text-[11px] font-medium rounded-lg text-center transition-colors border border-zinc-700/40"
              >
                👷 Chef Chantier
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('ACCOUNTANT')}
                className="px-2 py-2 bg-zinc-800 hover:bg-zinc-700 text-amber-400 text-[11px] font-medium rounded-lg text-center transition-colors border border-zinc-700/40"
              >
                💼 Comptable
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('EMPLOYEE')}
                className="px-2 py-2 bg-zinc-800 hover:bg-zinc-700 text-amber-400 text-[11px] font-medium rounded-lg text-center transition-colors border border-zinc-700/40 col-span-2 sm:col-span-1"
              >
                👷‍♂️ Ouvrier
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
