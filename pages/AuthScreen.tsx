
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../App';
import { translations } from '../translations';
import { mockAuth } from '../services/mockFirebase';
import { Mail, Lock, LogIn, UserPlus } from 'lucide-react';

interface AuthScreenProps {
  isSignup?: boolean;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ isSignup = false }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useAppContext();
  const navigate = useNavigate();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return alert(translations.fillRequired);
    
    // Simulate auth
    const user = mockAuth.login(email);
    setUser(user);
    navigate('/home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-slate-50 dark:bg-slate-950">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-8 border border-slate-100 dark:border-slate-800">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            {isSignup ? translations.createAccount : translations.welcomeBack}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            {isSignup ? 'আজই আপনার সাফল্য শিডিউল করা শুরু করুন' : 'আপনার শিডিউল করা পোস্টগুলো পরিচালনা করতে লগইন করুন'}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">{translations.email}</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">{translations.password}</label>
              {!isSignup && (
                <button type="button" className="text-sm font-medium text-blue-600 hover:text-blue-500">
                  ভুলে গেছেন?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2"
          >
            {isSignup ? <><UserPlus size={20}/> {translations.signup}</> : <><LogIn size={20}/> {translations.login}</>}
          </button>
        </form>

        <div className="mt-8 text-center text-slate-600 dark:text-slate-400">
          {isSignup ? (
            <p>ইতিমধ্যেই অ্যাকাউন্ট আছে? <Link to="/login" className="text-blue-600 font-semibold hover:underline">লগইন করুন</Link></p>
          ) : (
            <p>অ্যাকাউন্ট নেই? <Link to="/signup" className="text-blue-600 font-semibold hover:underline">সাইন আপ করুন</Link></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;
