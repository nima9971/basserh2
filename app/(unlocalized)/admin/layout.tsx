
'use client';

import React, { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Sparkles, 
  GraduationCap, 
  ShoppingBag, 
  BookOpen, 
  LogOut, 
  Menu,
  X,
  Settings
} from 'lucide-react';
import { Zaki } from '../../../components/ui/Characters';

export default function AdminLayout({ children }: { children?: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname() || '';
  const router = useRouter();

  const menuItems = [
    { label: 'Dashboard', id: 'admin', path: '/admin', icon: LayoutDashboard },
    { label: 'Products', id: 'admin-products', path: '/admin/products', icon: ShoppingBag },
    { label: 'Courses', id: 'admin-courses', path: '/admin/courses', icon: GraduationCap },
    { label: 'Stars', id: 'admin-stars', path: '/admin/stars', icon: Sparkles },
    { label: 'Stories', id: 'admin-stories', path: '/admin/stories', icon: BookOpen },
  ];

  const handleLogout = () => {
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-800 text-left">
      
      {/* Mobile Sidebar Toggle */}
      <button 
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 right-4 z-50 bg-white p-3 rounded-xl shadow-lg md:hidden text-emerald-600"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-72 bg-gray-900 text-white transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
        flex flex-col
      `}>
        <div className="p-8 flex items-center gap-4 border-b border-gray-800">
          <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Sparkles className="text-white" size={24} />
          </div>
          <div>
            <h1 className="font-black text-xl tracking-tight">Basserh</h1>
            <p className="text-xs text-emerald-400 font-bold uppercase tracking-widest">Admin Portal</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2">
          {menuItems.map((item) => {
            // Check if active based on pathname
            const isActive = item.id === 'admin' 
              ? pathname === '/admin' 
              : pathname.startsWith(item.path);
            return (
              <button 
                key={item.id} 
                onClick={() => {
                  router.push(item.path);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-200 group text-left
                  ${isActive 
                    ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-900/20 font-bold' 
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white font-medium'}
                `}
              >
                <item.icon size={20} className={isActive ? 'animate-pulse' : 'group-hover:scale-110 transition-transform'} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-6 border-t border-gray-800">
          <div className="bg-gray-800 rounded-2xl p-4 flex items-center gap-4 mb-4">
             <div className="w-10 h-10 rounded-full bg-amber-100 overflow-hidden border-2 border-amber-400">
                <Zaki className="w-full h-full" />
             </div>
             <div>
               <p className="text-sm font-bold text-white">Alireza</p>
               <p className="text-xs text-gray-400">Head Scholar</p>
             </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 text-red-400 hover:bg-red-400/10 py-3 rounded-xl transition-colors font-bold text-sm"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-72 p-6 md:p-10 lg:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
