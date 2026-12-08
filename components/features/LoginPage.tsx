import React, { useState } from 'react';
import { Language, Translations } from '../../types';
import { Button } from '../ui/Button';
import { Zaki } from '../ui/Characters';
import {
  Sparkles,
  ShieldAlert,
  ArrowLeft,
  Loader2,
  KeyRound,
  User,
} from 'lucide-react';

interface LoginPageProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
  onBack: () => void;
  onLogin?: (role: 'admin' | 'user') => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  lang,
  t,
  onBack,
  onLogin,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isRtl = lang === 'ar' || lang === 'fa';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate network delay for effect
    setTimeout(() => {
      if (username === 'alireza' && password === '1233456') {
        if (onLogin) onLogin('admin');
      } else if (username === 'ali' && password === '123456') {
        if (onLogin) onLogin('user');
      } else {
        setError('Invalid magical credentials. The gates remain closed.');
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-8 animate-in fade-in zoom-in duration-500">
      <div className="bg-white rounded-[3rem] p-10 md:p-14 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50/50 rounded-bl-[8rem] pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-col items-center mb-10">
            <div className="w-24 h-24 mb-6 relative">
              <Zaki className="w-full h-full" action="waving" />
              <div className="absolute -top-2 -right-2 text-amber-400 animate-glow-pulse">
                <Sparkles size={24} fill="currentColor" />
              </div>
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-2">
              {t.login.welcome}
            </h2>
            <p className="text-gray-500 font-medium text-center">
              {t.login.subtitle}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6 mb-10">
            <div className="space-y-2">
              <label
                className={`block text-xs font-black uppercase tracking-widest text-gray-400 ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              >
                {t.login.emailLabel}
              </label>
              <div className="relative">
                <div
                  className={`absolute inset-y-0 flex items-center pointer-events-none ${
                    isRtl ? 'right-4' : 'left-4'
                  }`}
                >
                  <User size={18} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. ali"
                  className={`w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold text-gray-700 ${
                    isRtl
                      ? 'pr-12 pl-4 text-right'
                      : 'pl-12 pr-4 text-left'
                  }`}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                className={`block text-xs font-black uppercase tracking-widest text-gray-400 ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              >
                {t.login.passwordLabel}
              </label>
              <div className="relative">
                <div
                  className={`absolute inset-y-0 flex items-center pointer-events-none ${
                    isRtl ? 'right-4' : 'left-4'
                  }`}
                >
                  <KeyRound size={18} className="text-gray-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold text-gray-700 ${
                    isRtl
                      ? 'pr-12 pl-4 text-right'
                      : 'pl-12 pr-4 text-left'
                  }`}
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 text-red-500 text-sm font-bold text-center border border-red-100">
                {error}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full shadow-xl shadow-emerald-200 py-5"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : (
                t.login.button
              )}
            </Button>
          </form>

          <div className="bg-amber-50 rounded-2xl p-6 border-2 border-amber-100 flex flex-col items-center text-center gap-3">
            <div className="w-10 h-10 bg-amber-400/20 text-amber-700 rounded-full flex items-center justify-center">
              <ShieldAlert size={20} />
            </div>
            <div>
              <h4 className="font-black text-amber-900 uppercase text-xs tracking-wider mb-1">
                {t.login.comingSoonTitle}
              </h4>
              <p className="text-amber-800 text-sm font-medium leading-relaxed">
                Try logging in with <strong>ali</strong> /{' '}
                <strong>123456</strong> to see the student portal!
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-gray-400 font-bold hover:text-emerald-600 transition-colors"
        >
          <ArrowLeft size={18} className="rtl:rotate-180" />
          {t.common.back}
        </button>
      </div>
    </div>
  );
};
