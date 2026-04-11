
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';
import { translations } from '../translations';
import { mockFirestore } from '../services/mockFirebase';
import { PlatformIcon, TypeIcon, PLATFORMS, PLATFORM_LABELS, TYPE_LABELS } from '../constants';
import { 
  ChevronLeft, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  CheckCircle,
  Clock,
  ExternalLink,
  Calendar as CalendarIcon
} from 'lucide-react';

const ScheduledPostsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { posts, refreshPosts } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [platformFilter, setPlatformFilter] = useState<string>('All');

  const activePosts = posts
    .filter(p => !p.isCompleted)
    .filter(p => platformFilter === 'All' || p.platform === platformFilter)
    .filter(p => p.caption.toLowerCase().includes(searchTerm.toLowerCase()) || p.platform.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => new Date(a.scheduledDateTime).getTime() - new Date(b.scheduledDateTime).getTime());

  const handleDelete = (id: string) => {
    if (confirm('আপনি কি নিশ্চিত যে আপনি এই শিডিউল করা পোস্টটি ডিলিট করতে চান?')) {
      mockFirestore.deletePost(id);
      refreshPosts();
    }
  };

  const handleComplete = (id: string) => {
    mockFirestore.updatePost(id, { isCompleted: true });
    refreshPosts();
  };

  const getTimeRemaining = (dateString: string) => {
    const diff = new Date(dateString).getTime() - Date.now();
    if (diff < 0) return 'সময় পার হয়ে গেছে';
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    if (hours > 24) return `${Math.floor(hours / 24)} দিন ${hours % 24} ঘণ্টা বাকি`;
    return `${hours} ঘণ্টা ${mins} মিনিট বাকি`;
  };

  return (
    <div className="min-h-screen pb-10 bg-slate-50 dark:bg-slate-950">
      <div className="bg-white dark:bg-slate-900 px-6 py-6 shadow-sm border-b border-slate-100 dark:border-slate-800 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center mb-6">
            <button onClick={() => navigate('/home')} className="p-2 -ml-2 text-slate-500 hover:text-blue-600 transition-colors">
              <ChevronLeft size={24} />
            </button>
            <h1 className="text-xl font-bold dark:text-white ml-2">{translations.scheduled} পোস্টগুলো</h1>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="ক্যাপশন খুঁজুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
              <Filter size={16} className="text-slate-400 flex-shrink-0" />
              <button 
                onClick={() => setPlatformFilter('All')}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold flex-shrink-0 transition-all ${platformFilter === 'All' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
              >
                সব
              </button>
              {PLATFORMS.map(p => (
                <button 
                  key={p}
                  onClick={() => setPlatformFilter(p)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold flex-shrink-0 transition-all ${platformFilter === p ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
                >
                  {PLATFORM_LABELS[p]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {activePosts.length > 0 ? (
          <div className="space-y-4">
            {activePosts.map(post => {
              const date = new Date(post.scheduledDateTime);
              const isPast = date.getTime() < Date.now();

              return (
                <div key={post.id} className="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-2.5 rounded-xl text-blue-600">
                        <PlatformIcon platform={post.platform} size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold dark:text-white">{PLATFORM_LABELS[post.platform]}</h4>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                          <TypeIcon type={post.postType} size={14} />
                          {TYPE_LABELS[post.postType]}
                        </div>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${isPast ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                      {isPast ? 'পোস্ট করার জন্য প্রস্তুত' : 'আসন্ন'}
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl mb-4">
                    <p className="text-sm dark:text-slate-300 line-clamp-2 leading-relaxed italic">
                      "{post.caption}"
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6">
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-blue-500" />
                      {date.toLocaleDateString()} at {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    {!isPast && (
                      <div className="text-blue-600 font-bold">
                        {getTimeRemaining(post.scheduledDateTime)}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button 
                      onClick={() => navigate(`/edit-post/${post.id}`)}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 transition-all"
                    >
                      <Edit2 size={14} /> {translations.editPost}
                    </button>
                    <button 
                      onClick={() => handleDelete(post.id)}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/10 text-red-600 font-bold text-xs hover:bg-red-100 transition-all"
                    >
                      <Trash2 size={14} /> {translations.delete}
                    </button>
                    <button 
                      onClick={() => handleComplete(post.id)}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-sm hover:shadow-md transition-all"
                    >
                      <CheckCircle size={14} /> {translations.completed}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="bg-slate-100 dark:bg-slate-900 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CalendarIcon size={32} className="text-slate-400" />
            </div>
            <h3 className="text-lg font-bold dark:text-white">কোন শিডিউল করা পোস্ট নেই</h3>
            <p className="text-slate-500 text-sm mt-1 mb-6">আপনার প্রথম পোস্ট শিডিউল করার মাধ্যমে আপনার সাফল্য পরিকল্পনা করুন।</p>
            <button 
              onClick={() => navigate('/add-post')}
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/30"
            >
              {translations.addPost}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScheduledPostsScreen;