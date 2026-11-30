import React, { useState } from 'react';
import {
  ArrowLeft,
  LogOut,
  FileText,
  Newspaper,
  Globe,
  Settings as SettingsIcon,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { AdminCredentials, AdminTab, BlogPost, NewsItem, SocialAccount } from '../../types';
import { BRAND } from '../../constants/brand';
import { BlogManager } from './BlogManager';
import { NewsManager } from './NewsManager';
import { SocialManager } from './SocialManager';
import { SettingsManager } from './SettingsManager';

interface AdminPanelProps {
  credentials: AdminCredentials;
  blogs: BlogPost[];
  news: NewsItem[];
  socials: SocialAccount[];
  onSaveBlogs: (blogs: BlogPost[]) => void;
  onSaveNews: (news: NewsItem[]) => void;
  onSaveSocials: (socials: SocialAccount[]) => Promise<void> | void;
  onUpdateCredentials: (newCreds: AdminCredentials) => void;
  onResetData: () => void;
  onExitAdmin: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  credentials,
  blogs,
  news,
  socials,
  onSaveBlogs,
  onSaveNews,
  onSaveSocials,
  onUpdateCredentials,
  onResetData,
  onExitAdmin,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('posts');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (
      usernameInput.trim() === credentials.username &&
      passwordInput === credentials.password
    ) {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid credentials. Please verify username and password.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsernameInput('');
    setPasswordInput('');
  };

  // 1. Login View
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 stylez-backdrop">
        <div className="w-full max-w-sm glass-panel rounded-2xl p-6 border border-zinc-700 bg-[#111114] shadow-2xl space-y-5 animate-in fade-in duration-150">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl overflow-hidden border border-orange-500/50 bg-[#09090b] flex items-center justify-center mx-auto shadow-lg shadow-black/70">
              <img
                src={BRAND.iconUrl}
                alt={BRAND.adminTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="font-heading text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              {BRAND.adminTitle}
            </h1>
            <p className="text-xs sm:text-sm text-orange-400 font-semibold">
              {BRAND.description}
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs sm:text-sm font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-3.5">
            <div className="space-y-1.5">
              <label className="text-xs sm:text-sm font-bold text-zinc-100">Username</label>
              <input
                type="text"
                required
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="Enter username"
                className="w-full glass-input rounded-lg px-3.5 py-2.5 text-base sm:text-sm font-medium text-white placeholder-zinc-400"
                autoFocus
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs sm:text-sm font-bold text-zinc-100">Password</label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter password"
                className="w-full glass-input rounded-lg px-3.5 py-2.5 text-base sm:text-sm font-medium text-white placeholder-zinc-400"
              />
            </div>

            <div className="pt-1">
              <button
                type="submit"
                className="w-full py-3 px-4 min-h-[44px] rounded-xl bg-orange-500 hover:bg-orange-400 text-zinc-950 text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm shadow-black/60"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Enter {BRAND.adminTitle}</span>
              </button>
            </div>
          </form>

          <div className="pt-3 text-center border-t border-zinc-800 space-y-2.5">
            <p className="text-xs font-semibold text-zinc-200">
              Default access: <span className="text-orange-400 font-mono font-bold">admin</span> / <span className="text-orange-400 font-mono font-bold">admin123</span>
            </p>
            <button
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-bold text-zinc-200 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-orange-400" />
              <span>Return to {BRAND.name}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. Authenticated Dashboard
  const navTabs: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'posts', label: 'Posts', icon: FileText },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'social', label: 'Social', icon: Globe },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen stylez-backdrop pb-20 text-white">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-[#09090b]/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-orange-500/50 bg-[#111114] flex-shrink-0">
              <img
                src={BRAND.iconUrl}
                alt={BRAND.adminTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <span className="font-heading text-base sm:text-lg font-extrabold text-white tracking-tight block truncate">
                {BRAND.adminTitle}
              </span>
              <span className="block text-xs font-semibold text-orange-400 -mt-0.5 truncate">
                {BRAND.description}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onExitAdmin}
              className="px-3.5 py-2 min-h-[42px] rounded-xl glass-button text-xs sm:text-sm font-bold text-white hover:text-orange-300 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              title="Return to Public Site"
            >
              <ArrowLeft className="w-4 h-4 text-orange-400" />
              <span className="hidden sm:inline">Public Site</span>
              <span className="sm:hidden">Site</span>
            </button>
            <button
              onClick={handleLogout}
              className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl glass-button text-zinc-200 hover:text-rose-300 cursor-pointer"
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Admin Tabs */}
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 pt-4 sm:pt-5">
        <div className="grid grid-cols-4 p-1.5 rounded-2xl glass-panel border border-zinc-800 bg-[#111114] gap-1 sm:gap-1.5">
          {navTabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 px-1 sm:px-3 min-h-[46px] rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-orange-500 text-zinc-950 shadow-sm shadow-black/50'
                    : 'text-zinc-200 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Tab Content */}
      <main className="max-w-6xl mx-auto px-3.5 sm:px-6 pt-5 sm:pt-6">
        {activeTab === 'posts' && (
          <BlogManager blogs={blogs} onSaveBlogs={onSaveBlogs} />
        )}
        {activeTab === 'news' && (
          <NewsManager news={news} onSaveNews={onSaveNews} />
        )}
        {activeTab === 'social' && (
          <SocialManager socials={socials} onSaveSocials={onSaveSocials} />
        )}
        {activeTab === 'settings' && (
          <SettingsManager
            credentials={credentials}
            onUpdateCredentials={onUpdateCredentials}
            onResetData={onResetData}
            onLogout={handleLogout}
          />
        )}
      </main>
    </div>
  );
};
