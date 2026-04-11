
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppContext } from '../App';
import { translations } from '../translations';
import { mockFirestore } from '../services/mockFirebase';
import { Platform, PostType } from '../types';
import { PLATFORMS, POST_TYPES, PlatformIcon, TypeIcon, PLATFORM_LABELS, TYPE_LABELS } from '../constants';
import { 
  ChevronLeft, 
  Copy, 
  Save, 
  Calendar as CalendarIcon, 
  Clock as ClockIcon,
  Check,
  Eye
} from 'lucide-react';

const AddPostScreen: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { user, refreshPosts, posts } = useAppContext();

  const [platform, setPlatform] = useState<Platform>('Facebook');
  const [postType, setPostType] = useState<PostType>('Image');
  const [caption, setCaption] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(true);

  useEffect(() => {
    if (id) {
      const post = posts.find(p => p.id === id);
      if (post) {
        setPlatform(post.platform);
        setPostType(post.postType);
        setCaption(post.caption);
        setDescription(post.description);
        const dt = new Date(post.scheduledDateTime);
        setDate(dt.toISOString().split('T')[0]);
        setTime(dt.toTimeString().split(' ')[0].substring(0, 5));
      }
    }
  }, [id, posts]);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleSave = () => {
    if (!caption || !date || !time) return alert(translations.fillRequired);
    if (!user) return;

    const scheduledDateTime = new Date(`${date}T${time}`).toISOString();
    
    if (id) {
      mockFirestore.updatePost(id, {
        platform,
        postType,
        caption,
        description,
        scheduledDateTime
      });
    } else {
      mockFirestore.savePost({
        userRef: user.id,
        platform,
        postType,
        caption,
        description,
        scheduledDateTime,
        isCompleted: false,
        createdTime: Date.now()
      });
    }

    refreshPosts();
    alert(translations.scheduledSuccessfully);
    navigate('/scheduled');
  };

  return (
    <div className="min-h-screen pb-10 bg-slate-50 dark:bg-slate-950">
      <div className="bg-white dark:bg-slate-900 px-6 py-6 shadow-sm border-b border-slate-100 dark:border-slate-800 sticky top-0 z-10">
        <div className="flex items-center max-w-2xl mx-auto">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-500 hover:text-blue-600 transition-colors">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-bold dark:text-white ml-2">{id ? translations.editPost : translations.newPost}</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        {/* Preview Section */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
            <div className="flex items-center gap-2">
              <Eye size={16} className="text-blue-600" />
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{translations.preview}</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{translations.mockup}</span>
          </div>
          
          <div className="p-6 bg-slate-100/30 dark:bg-slate-950/30">
            <div className={`max-w-sm mx-auto bg-white dark:bg-slate-900 rounded-xl shadow-md overflow-hidden border border-slate-100 dark:border-slate-800 transition-all duration-300`}>
              {/* Platform Header */}
              <div className={`px-4 py-3 flex items-center gap-3 border-b border-slate-50 dark:border-slate-800 ${
                platform === 'Facebook' ? 'bg-blue-50 dark:bg-blue-900/10' : 
                platform === 'YouTube' ? 'bg-red-50 dark:bg-red-900/10' : 
                platform === 'Instagram' ? 'bg-pink-50 dark:bg-pink-900/10' : 
                'bg-slate-50 dark:bg-slate-800/50'
              }`}>
                <div className={`p-2 rounded-full ${
                  platform === 'Facebook' ? 'bg-blue-600 text-white' : 
                  platform === 'YouTube' ? 'bg-red-600 text-white' : 
                  platform === 'Instagram' ? 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 text-white' : 
                  'bg-black text-white'
                }`}>
                  <PlatformIcon platform={platform} size={14} />
                </div>
                <div>
                  <div className="text-xs font-bold dark:text-white">{user?.name || translations.yourBrand}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    {PLATFORM_LABELS[platform]} • {translations.justNow}
                  </div>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-4 space-y-3">
                {caption && (
                  <p className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed font-medium">
                    {caption}
                  </p>
                )}
                
                {/* Media Placeholder */}
                <div className={`aspect-video rounded-lg flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-400`}>
                  <TypeIcon type={postType} size={32} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">{TYPE_LABELS[postType]} {translations.contentPlaceholder}</span>
                </div>

                {description && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 whitespace-pre-wrap italic">
                    {description}
                  </p>
                )}
              </div>

              {/* Platform Footer (Mock Interaction) */}
              <div className="px-4 py-3 border-t border-slate-50 dark:border-slate-800 flex justify-between items-center bg-slate-50/30 dark:bg-slate-800/20">
                <div className="flex gap-4">
                  <div className="w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700" />
                  <div className="w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700" />
                  <div className="w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700" />
                </div>
                <div className="w-12 h-2 rounded-full bg-slate-200 dark:bg-slate-700" />
              </div>
            </div>
          </div>
        </div>

        {/* Platform & Type Selection */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">{translations.platform}</label>
            <select 
              value={platform}
              onChange={(e) => setPlatform(e.target.value as Platform)}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              {PLATFORMS.map(p => <option key={p} value={p}>{PLATFORM_LABELS[p]}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">{translations.contentType}</label>
            <select 
              value={postType}
              onChange={(e) => setPostType(e.target.value as PostType)}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
            >
              {POST_TYPES.map(t => <option key={t} value={t}>{TYPE_LABELS[t]}</option>)}
            </select>
          </div>
        </div>

        {/* Caption */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">{translations.caption} ({translations.required})</label>
            <button 
              onClick={() => handleCopy(caption, 'caption')}
              className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:bg-blue-50 dark:hover:bg-blue-900/30 px-2 py-1 rounded transition-all"
            >
              {copiedType === 'caption' ? <Check size={14} /> : <Copy size={14} />}
              {copiedType === 'caption' ? translations.copied : translations.copy}
            </button>
          </div>
          <textarea 
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="আপনার ক্যাপশন লিখুন..."
            className="w-full p-4 h-32 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">{translations.description}</label>
            <button 
              onClick={() => handleCopy(description, 'desc')}
              className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:bg-blue-50 dark:hover:bg-blue-900/30 px-2 py-1 rounded transition-all"
            >
              {copiedType === 'desc' ? <Check size={14} /> : <Copy size={14} />}
              {copiedType === 'desc' ? translations.copied : translations.copy}
            </button>
          </div>
          <textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="বিস্তারিত বর্ণনা বা হ্যাশট্যাগ যোগ করুন..."
            className="w-full p-4 h-40 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        {/* Scheduling */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
              <CalendarIcon size={16} /> {translations.date}
            </label>
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
              <ClockIcon size={16} /> {translations.time}
            </label>
            <input 
              type="time" 
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Combined Action */}
        <div className="pt-4 flex flex-col gap-3">
          <button 
            onClick={() => handleCopy(`${caption}\n\n${description}`, 'both')}
            className="w-full py-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 hover:bg-slate-200 transition-all"
          >
            {copiedType === 'both' ? <Check size={20} /> : <Copy size={20} />}
            {copiedType === 'both' ? translations.allCopied : translations.copyAll}
          </button>

          <button 
            onClick={handleSave}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2"
          >
            <Save size={20} />
            {id ? translations.update : translations.save}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddPostScreen;
