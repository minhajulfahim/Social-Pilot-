
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';
import { translations } from '../translations';
import { 
  PlusCircle, 
  Calendar, 
  History, 
  LogOut, 
  Sun, 
  Moon, 
  LayoutDashboard,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { mockAuth } from '../services/mockFirebase';

const HomeScreen: React.FC = () => {
  const { user, setUser, posts, isDarkMode, toggleDarkMode } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    mockAuth.logout();
    setUser(null);
    navigate('/login');
  };

  const scheduledCount = posts.filter(p => !p.isCompleted).length;
  const historyCount = posts.filter(p => p.isCompleted).length;

  return (
    <div className="min-h-screen pb-20 dark:bg-slate-950">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 px-6 py-6 shadow-sm border-b border-slate-100 dark:border-slate-800 sticky top-0 z-10">
        <div className="flex justify-between items-center max-w-2xl mx-auto">
          <div>
            <h1 className="text-2xl font-bold dark:text-white">{translations.appName}</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">হ্যালো, {user?.email.split('@')[0]}</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={toggleDarkMode}
              className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-all"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={handleLogout}
              className="p-3 rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 hover:bg-red-100 transition-all"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 py-8 max-w-2xl mx-auto space-y-8">
        {/* Stats Section */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-5 rounded-3xl text-white shadow-lg">
            <div className="bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
              <Clock size={24} />
            </div>
            <p className="text-blue-100 text-sm font-medium">{translations.scheduled}</p>
            <p className="text-3xl font-bold mt-1">{scheduledCount}</p>
          </div>
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-5 rounded-3xl text-white shadow-lg">
            <div className="bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
              <CheckCircle2 size={24} />
            </div>
            <p className="text-indigo-100 text-sm font-medium">{translations.completed}</p>
            <p className="text-3xl font-bold mt-1">{historyCount}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold dark:text-white px-1">{translations.quickActions}</h3>
          
          <button 
            onClick={() => navigate('/add-post')}
            className="w-full flex items-center justify-between p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl text-blue-600 group-hover:scale-110 transition-transform">
                <PlusCircle size={28} />
              </div>
              <div className="text-left">
                <p className="font-bold dark:text-white">{translations.addPost}</p>
                <p className="text-sm text-slate-500">যেকোনো প্ল্যাটফর্মের জন্য কন্টেন্ট তৈরি করুন</p>
              </div>
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-lg">
              <PlusCircle size={18} className="text-slate-400" />
            </div>
          </button>

          <button 
            onClick={() => navigate('/scheduled')}
            className="w-full flex items-center justify-between p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 dark:bg-indigo-900/30 p-3 rounded-xl text-indigo-600 group-hover:scale-110 transition-transform">
                <Calendar size={28} />
              </div>
              <div className="text-left">
                <p className="font-bold dark:text-white">{translations.scheduled} দেখুন</p>
                <p className="text-sm text-slate-500">আসন্ন পোস্টগুলো পরিচালনা করুন</p>
              </div>
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-lg">
              <Calendar size={18} className="text-slate-400" />
            </div>
          </button>

          <button 
            onClick={() => navigate('/history')}
            className="w-full flex items-center justify-between p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 p-3 rounded-xl text-emerald-600 group-hover:scale-110 transition-transform">
                <History size={28} />
              </div>
              <div className="text-left">
                <p className="font-bold dark:text-white">{translations.history}</p>
                <p className="text-sm text-slate-500">অতীতের পারফরম্যান্স দেখুন</p>
              </div>
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-lg">
              <History size={18} className="text-slate-400" />
            </div>
          </button>
        </div>
      </div>

      {/* Persistent Bottom Nav (Mobile feel) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 px-8 py-4 flex justify-around items-center z-10">
        <button className="text-blue-600 flex flex-col items-center gap-1">
          <LayoutDashboard size={24} />
          <span className="text-[10px] font-bold">{translations.home}</span>
        </button>
        <button onClick={() => navigate('/scheduled')} className="text-slate-400 dark:text-slate-500 flex flex-col items-center gap-1">
          <Calendar size={24} />
          <span className="text-[10px] font-medium">{translations.scheduled}</span>
        </button>
        <button onClick={() => navigate('/add-post')} className="bg-blue-600 text-white p-3 rounded-full -mt-10 shadow-lg shadow-blue-500/50">
          <PlusCircle size={28} />
        </button>
        <button onClick={() => navigate('/history')} className="text-slate-400 dark:text-slate-500 flex flex-col items-center gap-1">
          <History size={24} />
          <span className="text-[10px] font-medium">{translations.history}</span>
        </button>
        <button onClick={() => navigate('/login')} className="text-slate-400 dark:text-slate-500 flex flex-col items-center gap-1">
          <LogOut size={24} />
          <span className="text-[10px] font-medium">{translations.login}</span>
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;
