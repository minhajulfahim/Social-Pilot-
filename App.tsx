
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { User, ScheduledPost } from './types';
import { mockAuth, mockFirestore } from './services/mockFirebase';

// Screens
import SplashScreen from './pages/SplashScreen';
import AuthScreen from './pages/AuthScreen';
import HomeScreen from './pages/HomeScreen';
import AddPostScreen from './pages/AddPostScreen';
import ScheduledPostsScreen from './pages/ScheduledPostsScreen';
import HistoryScreen from './pages/HistoryScreen';

// Contexts
interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  posts: ScheduledPost[];
  refreshPosts: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};

const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(mockAuth.getCurrentUser());
  const [posts, setPosts] = useState<ScheduledPost[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) {
      return JSON.parse(saved);
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const refreshPosts = () => {
    if (user) {
      setPosts(mockFirestore.getPosts(user.id));
    } else {
      setPosts([]);
    }
  };

  useEffect(() => {
    refreshPosts();
  }, [user]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  // Simple Notification System Simulator
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      posts.forEach(post => {
        if (!post.isCompleted) {
          const scheduledTime = new Date(post.scheduledDateTime);
          const diff = scheduledTime.getTime() - now.getTime();
          
          // If time is within 30 seconds of scheduled time and hasn't been notified
          if (diff > -30000 && diff < 30000) {
            // In a real app, this triggers a Push/Local notification
            console.log(`NOTIFICATION: Time to post on ${post.platform}!`);
          }
        }
      });
    }, 60000);
    return () => clearInterval(interval);
  }, [posts]);

  return (
    <AppContext.Provider value={{ user, setUser, posts, refreshPosts, isDarkMode, toggleDarkMode }}>
      {children}
    </AppContext.Provider>
  );
};

// Fixed ProtectedRoute definition to explicitly use React.FC for better children support in JSX
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAppContext();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors">
        <Router>
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/login" element={<AuthScreen />} />
            <Route path="/signup" element={<AuthScreen isSignup />} />
            <Route path="/home" element={<ProtectedRoute><HomeScreen /></ProtectedRoute>} />
            <Route path="/add-post" element={<ProtectedRoute><AddPostScreen /></ProtectedRoute>} />
            <Route path="/edit-post/:id" element={<ProtectedRoute><AddPostScreen /></ProtectedRoute>} />
            <Route path="/scheduled" element={<ProtectedRoute><ScheduledPostsScreen /></ProtectedRoute>} />
            <Route path="/history" element={<ProtectedRoute><HistoryScreen /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </div>
    </AppProvider>
  );
};

export default App;