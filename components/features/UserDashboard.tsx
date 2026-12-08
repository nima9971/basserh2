
import React from 'react';
import { 
  Trophy, 
  Gamepad2, 
  BookOpen, 
  ShoppingBag, 
  Star, 
  Clock, 
  ArrowRight,
  GraduationCap,
  LogOut
} from 'lucide-react';
import { Zaki } from '../ui/Characters';
import { Button } from '../ui/Button';

interface UserDashboardProps {
  onLogout: () => void;
  onNavigate: (view: string) => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({ onLogout, onNavigate }) => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 px-4 md:px-6 py-10 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white rounded-[3rem] p-8 shadow-xl border-4 border-emerald-50">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-emerald-100 rounded-full border-4 border-emerald-200 overflow-hidden relative">
             <Zaki className="w-full h-full object-cover scale-125 translate-y-2" action="waving" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-1">Salam, Ali!</h1>
            <div className="flex items-center gap-2">
               <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">Level 3 Explorer</span>
               <span className="text-gray-400 text-sm font-bold">• 350 Stars</span>
            </div>
          </div>
        </div>
        <Button variant="outline" onClick={onLogout} className="border-red-100 text-red-400 hover:bg-red-50 hover:text-red-500">
           <LogOut size={18} />
           Logout
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard 
          title="My Stars" 
          value="350" 
          icon={<Star className="text-white" size={24} fill="currentColor" />}
          color="bg-amber-400"
          shadow="shadow-amber-200"
        />
        <StatCard 
          title="Active Courses" 
          value="2" 
          icon={<GraduationCap className="text-white" size={24} />}
          color="bg-emerald-500"
          shadow="shadow-emerald-200"
        />
        <StatCard 
          title="Stories Read" 
          value="5" 
          icon={<BookOpen className="text-white" size={24} />}
          color="bg-violet-500"
          shadow="shadow-violet-200"
        />
        <StatCard 
          title="Inventory" 
          value="3" 
          icon={<ShoppingBag className="text-white" size={24} />}
          color="bg-pink-500"
          shadow="shadow-pink-200"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Learning & Games */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Courses */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-black text-gray-800 flex items-center gap-2">
                <GraduationCap className="text-emerald-500" />
                My Courses
              </h3>
              <button onClick={() => onNavigate('courses')} className="text-sm font-bold text-emerald-600 hover:underline">View All</button>
            </div>
            
            <div className="space-y-4">
              <CourseProgressCard 
                title="Learn Reading Quran"
                progress={45}
                color="bg-emerald-500"
                lesson="Lesson 3: The Magic Letters"
              />
              <CourseProgressCard 
                title="Wisdom of the Gate"
                progress={10}
                color="bg-violet-500"
                lesson="Lesson 1: Leadership in Action"
              />
            </div>
          </div>

          {/* Recent Game Scores */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100">
             <h3 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-2">
                <Trophy className="text-amber-500" />
                Recent Achievements
             </h3>
             <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-violet-50 transition-colors cursor-pointer group">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-violet-100 text-violet-600 rounded-xl flex items-center justify-center">
                         <Gamepad2 size={24} />
                      </div>
                      <div>
                         <h4 className="font-bold text-gray-800 group-hover:text-violet-600 transition-colors">Prophets Quiz</h4>
                         <p className="text-xs text-gray-400 font-bold">Level 2 Completed</p>
                      </div>
                   </div>
                   <div className="text-emerald-500 font-black text-xl">+90 pts</div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-pink-50 transition-colors cursor-pointer group">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center">
                         <Gamepad2 size={24} />
                      </div>
                      <div>
                         <h4 className="font-bold text-gray-800 group-hover:text-pink-600 transition-colors">Memory Match</h4>
                         <p className="text-xs text-gray-400 font-bold">Solved in 12 moves</p>
                      </div>
                   </div>
                   <div className="text-emerald-500 font-black text-xl">+50 pts</div>
                </div>
             </div>
             <Button variant="outline" className="w-full mt-6" onClick={() => onNavigate('games')}>
                Play More Games
             </Button>
          </div>

        </div>

        {/* Right Column: Reading & Inventory */}
        <div className="space-y-8">
           
           {/* Last Read Story */}
           <div className="bg-gradient-to-br from-violet-500 to-violet-700 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-violet-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                 <BookOpen size={120} />
              </div>
              <div className="relative z-10">
                 <div className="flex items-center gap-2 text-violet-200 font-black text-xs uppercase tracking-widest mb-4">
                    <Clock size={14} />
                    Continue Reading
                 </div>
                 <h3 className="text-2xl font-black mb-2 leading-tight">The Event of the Cloak</h3>
                 <p className="text-violet-100 text-sm mb-6 font-medium line-clamp-2">One day, Prophet Muhammad (PBUH) was at home...</p>
                 <Button variant="glass" className="w-full justify-between group" onClick={() => onNavigate('stories')}>
                    Open Book
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1" />
                 </Button>
              </div>
           </div>

           {/* Inventory Preview */}
           <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100">
              <h3 className="text-xl font-black text-gray-800 mb-6 flex items-center gap-2">
                 <ShoppingBag className="text-pink-500" />
                 My Backpack
              </h3>
              <div className="grid grid-cols-3 gap-3">
                 <div className="aspect-square bg-pink-50 rounded-2xl flex flex-col items-center justify-center p-2 text-center">
                    <div className="text-2xl mb-1">🏰</div>
                    <span className="text-[10px] font-bold text-pink-400 leading-tight">Prayer Mat</span>
                 </div>
                 <div className="aspect-square bg-amber-50 rounded-2xl flex flex-col items-center justify-center p-2 text-center">
                    <div className="text-2xl mb-1">🦸‍♂️</div>
                    <span className="text-[10px] font-bold text-amber-400 leading-tight">Hero Cape</span>
                 </div>
                 <div className="aspect-square bg-gray-50 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-200 text-gray-300 cursor-pointer hover:bg-gray-100 hover:border-gray-300 hover:text-gray-400 transition-all" onClick={() => onNavigate('shop')}>
                    <ShoppingBag size={20} />
                 </div>
              </div>
           </div>

        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color, shadow }: any) => (
  <div className="bg-white p-5 rounded-[2rem] shadow-lg border border-gray-100 hover:-translate-y-1 transition-transform cursor-default">
    <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center shadow-lg ${shadow} mb-3`}>
      {icon}
    </div>
    <p className="text-3xl font-black text-gray-900 mb-1">{value}</p>
    <h3 className="text-gray-400 font-bold text-xs uppercase tracking-wider">{title}</h3>
  </div>
);

const CourseProgressCard = ({ title, progress, color, lesson }: any) => (
  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
     <div className="flex justify-between items-end mb-2">
        <div>
           <h4 className="font-bold text-gray-800 text-lg">{title}</h4>
           <p className="text-xs text-gray-500 font-medium">{lesson}</p>
        </div>
        <span className="font-black text-gray-400 text-sm">{progress}%</span>
     </div>
     <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${progress}%` }} />
     </div>
  </div>
);
