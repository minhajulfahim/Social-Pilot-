
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';
import { translations } from '../translations';
import { mockFirestore } from '../services/mockFirebase';
import { PlatformIcon, TypeIcon, PLATFORM_LABELS, TYPE_LABELS } from '../constants';
import { ChevronLeft, Trash2, CheckCircle2, RotateCcw } from 'lucide-react';

const HistoryScreen: React.FC = () => {
  const navigate = useNavigate();
  const { posts, refreshPosts } = useAppContext();

  const completedPosts = posts
    .filter(p => p.isCompleted)
    .sort((a, b) => b.createdTime - a.createdTime);

  const handleDelete = (id: string) => {
    if (confirm('ইতিহাস থেকে এটি স্থায়ীভাবে ডিলিট করবেন?')) {
      mockFirestore.deletePost(id);
      refreshPosts();
    }
  };

  const handleReactivate = (id: string) => {
    mockFirestore.updatePost(id, { isCompleted: false });
    refreshPosts();
    alert('পোস্টটি পুনরায় সক্রিয় করা হয়েছে এবং শিডিউল করা তালিকায় ফিরে গেছে।');
  };

  return (
    <div className="min-h-screen pb-10 bg-slate-50 dark:bg-slate-950">
      <div className="bg-white dark:bg-slate-900 px-6 py-6 shadow-sm border-b border-slate-100 dark:border-slate-800 sticky top-0 z-10">
        <div className="flex items-center max-w-2xl mx-auto">
          <button onClick={() => navigate('/home')} className="p-2 -ml-2 text-slate-500 hover:text-blue-600 transition-colors">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-bold dark:text-white ml-2">পোস্টের {translations.history}</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {completedPosts.length > 0 ? (
          <div className="space-y-4">
            {completedPosts.map(post => {
              const date = new Date(post.scheduledDateTime);
              return (
                <div key={post.id} className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-800">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className="bg-emerald-50 dark:bg-emerald-900/20 p-2 rounded-lg text-emerald-600">
                        <PlatformIcon platform={post.platform} size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm dark:text-white">{PLATFORM_LABELS[post.platform]}</h4>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                          <TypeIcon type={post.postType} size={12} />
                          {TYPE_LABELS[post.postType]}
                        </div>
                      </div>
                    </div>
                    <CheckCircle2 size={20} className="text-emerald-500" />
                  </div>

                  <p className="text-xs dark:text-slate-400 line-clamp-1 mb-3 font-medium">
                    {post.caption}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-50 dark:border-slate-800">
                    <span className="text-[10px] text-slate-400 font-medium">
                      পোস্ট করা হয়েছে: {date.toLocaleDateString()}
                    </span>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleReactivate(post.id)}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors"
                        title="পুনরায় শিডিউল করুন"
                      >
                        <RotateCcw size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(post.id)}
                        className="p-2 rounded-lg bg-red-50 dark:bg-red-900/10 text-red-600 hover:bg-red-100 transition-colors"
                        title="স্থায়ীভাবে ডিলিট করুন"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="bg-slate-100 dark:bg-slate-900 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={32} className="text-slate-400" />
            </div>
            <h3 className="text-lg font-bold dark:text-white">ইতিহাস খালি</h3>
            <p className="text-slate-500 text-sm mt-1">সম্পন্ন পোস্টগুলো এখানে দেখা যাবে।</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryScreen;
