
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send } from 'lucide-react';
import { translations } from '../translations';

const SplashScreen: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-indigo-800 animate-pulse">
      <div className="bg-white p-6 rounded-3xl shadow-2xl mb-6">
        <Send size={64} className="text-blue-600" />
      </div>
      <h1 className="text-4xl font-bold text-white tracking-tight">{translations.appName}</h1>
      <p className="text-blue-100 mt-2 font-medium">স্মার্টলি পোস্ট করুন, আরও ভালো শিডিউল করুন</p>
    </div>
  );
};

export default SplashScreen;
