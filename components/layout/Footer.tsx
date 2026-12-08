'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Youtube, Mail, Globe, Sparkles, Shield, HelpCircle, BookHeart, Gavel } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { localizePath } from '../../lib/i18n-routing';

interface FooterProps {
  onNavigate?: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const { t, lang } = useLanguage();
  
  return (
    <footer className="relative mt-32 bg-gray-900 text-white overflow-hidden rounded-t-[5rem]">
      <div className="max-w-7xl mx-auto px-10 py-24 grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-2">
          <Link href={localizePath('/', lang)} className="flex items-center gap-3 mb-8 cursor-pointer">
            <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-xl">
              <Sparkles size={24} fill="currentColor" />
            </div>
            <h3 className="text-4xl font-black tracking-tighter">{t.footer.brandName}</h3>
          </Link>
          <p className="text-gray-400 text-xl font-medium max-w-md leading-relaxed mb-10">
            {t.footer.slogan}
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all text-gray-400">
              <Facebook size={24} />
            </a>
            <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-pink-500 hover:text-white transition-all text-gray-400">
              <Instagram size={24} />
            </a>
            <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all text-gray-400">
              <Youtube size={24} />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-emerald-500 mb-8">{t.footer.explore}</h4>
          <ul className="space-y-6">
            <li><Link href={localizePath('/academy', lang)} className="text-lg font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-3"><Globe size={18} /> {t.nav.courses}</Link></li>
            <li><Link href={localizePath('/play', lang)} className="text-lg font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-3"><Sparkles size={18} /> {t.nav.games}</Link></li>
            <li><Link href={localizePath('/bazaar', lang)} className="text-lg font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-3"><Mail size={18} /> {t.nav.shop}</Link></li>
            <li><Link href={localizePath('/about', lang)} className="text-lg font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-3">{t.footer.about}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-emerald-500 mb-8">{t.footer.support}</h4>
          <ul className="space-y-6">
            <li><Link href={localizePath('/support/help-center', lang)} className="text-lg font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-3"><HelpCircle size={18} /> {t.footer.helpCenter}</Link></li>
            <li><Link href={localizePath('/support/parents-guide', lang)} className="text-lg font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-3"><BookHeart size={18} /> {t.footer.parentsGuide}</Link></li>
            <li><Link href={localizePath('/support/safety-rules', lang)} className="text-lg font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-3"><Shield size={18} /> {t.footer.safetyRules}</Link></li>
            <li><Link href={localizePath('/support/terms-of-magic', lang)} className="text-lg font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-3"><Gavel size={18} /> {t.footer.terms}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-gray-500 font-bold">
          {t.footer.rights}
        </p>
        <div className="flex gap-8 text-gray-500 font-bold text-sm">
          <Link href={localizePath('/support/terms-of-magic', lang)} className="hover:text-white transition-colors">{t.footer.privacy}</Link>
          <Link href={localizePath('/support/terms-of-magic', lang)} className="hover:text-white transition-colors">{t.footer.cookies}</Link>
          <Link href={localizePath('/support/terms-of-magic', lang)} className="hover:text-white transition-colors">{t.footer.security}</Link>
        </div>
      </div>
    </footer>
  );
};
