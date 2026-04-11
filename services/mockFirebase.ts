
import { User, ScheduledPost } from '../types';

// This is a simulation of Firebase services. In a production environment, 
// these would call the real Firebase SDK.
const AUTH_KEY = 'socialpilot_auth';
const POSTS_KEY = 'socialpilot_posts';

export const mockAuth = {
  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(AUTH_KEY);
    return data ? JSON.parse(data) : null;
  },
  login: (email: string): User => {
    const user = { id: Math.random().toString(36).substr(2, 9), email };
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    return user;
  },
  logout: () => {
    localStorage.removeItem(AUTH_KEY);
  }
};

export const mockFirestore = {
  getPosts: (userId: string): ScheduledPost[] => {
    const data = localStorage.getItem(POSTS_KEY);
    const posts: ScheduledPost[] = data ? JSON.parse(data) : [];
    return posts.filter(p => p.userRef === userId);
  },
  savePost: (post: Omit<ScheduledPost, 'id'>): ScheduledPost => {
    const data = localStorage.getItem(POSTS_KEY);
    const posts: ScheduledPost[] = data ? JSON.parse(data) : [];
    const newPost = { ...post, id: Math.random().toString(36).substr(2, 9) };
    posts.push(newPost);
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
    return newPost;
  },
  updatePost: (id: string, updates: Partial<ScheduledPost>) => {
    const data = localStorage.getItem(POSTS_KEY);
    let posts: ScheduledPost[] = data ? JSON.parse(data) : [];
    posts = posts.map(p => p.id === id ? { ...p, ...updates } : p);
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  },
  deletePost: (id: string) => {
    const data = localStorage.getItem(POSTS_KEY);
    let posts: ScheduledPost[] = data ? JSON.parse(data) : [];
    posts = posts.filter(p => p.id !== id);
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  }
};
