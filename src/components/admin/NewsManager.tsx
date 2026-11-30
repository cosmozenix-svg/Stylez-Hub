import React, { useState } from 'react';
import { Plus, Trash2, Edit3, X, Check, AlertCircle, Newspaper } from 'lucide-react';
import { NewsItem } from '../../types';
import { ConfirmModal } from '../ConfirmModal';

interface NewsManagerProps {
  news: NewsItem[];
  onSaveNews: (news: NewsItem[]) => void;
}

export const NewsManager: React.FC<NewsManagerProps> = ({ news, onSaveNews }) => {
  const [editingItem, setEditingItem] = useState<NewsItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [content, setContent] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const MAX_CHARS = 1000;

  const resetForm = () => {
    setContent('');
    setErrorMsg('');
    setEditingItem(null);
    setIsModalOpen(false);
  };

  const openCreateModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (item: NewsItem) => {
    setEditingItem(item);
    setContent(item.content);
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleSave = () => {
    setErrorMsg('');
    const trimmed = content.trim();

    if (!trimmed) {
      setErrorMsg('News content cannot be empty.');
      return;
    }

    if (trimmed.length > MAX_CHARS) {
      setErrorMsg(`Content exceeds maximum limit of ${MAX_CHARS} characters.`);
      return;
    }

    if (editingItem) {
      const updated = news.map((n) =>
        n.id === editingItem.id ? { ...n, content: trimmed } : n
      );
      onSaveNews(updated);
    } else {
      const newItem: NewsItem = {
        id: `news-${Date.now()}`,
        content: trimmed,
        createdAt: new Date().toISOString(),
      };
      onSaveNews([newItem, ...news]);
    }

    resetForm();
  };

  const handleDeleteConfirm = () => {
    if (deleteTargetId) {
      onSaveNews(news.filter((n) => n.id !== deleteTargetId));
      setDeleteTargetId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
        <div>
          <h2 className="font-heading text-lg sm:text-xl font-extrabold text-white">Manage News & Bulletins</h2>
          <p className="text-xs sm:text-sm font-semibold text-zinc-200 font-mono">Total {news.length} bulletins (1,000 char max each)</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-xl bg-orange-500 hover:bg-orange-400 text-zinc-950 text-xs sm:text-sm font-bold transition-colors cursor-pointer shadow-sm shadow-black/50 whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>New Dispatch</span>
        </button>
      </div>

      {news.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center space-y-2 border border-zinc-800">
          <p className="text-base text-white font-bold">No bulletins found</p>
          <p className="text-xs sm:text-sm font-medium text-zinc-200">Post quick text updates for your audience.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {news.map((item) => (
            <div
              key={item.id}
              className="glass-card rounded-xl p-4 space-y-2.5 border border-zinc-800"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm sm:text-[15px] font-medium text-white leading-relaxed line-clamp-3 whitespace-pre-wrap">
                  {item.content}
                </p>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    onClick={() => openEditModal(item)}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg glass-button text-zinc-100 hover:text-white cursor-pointer"
                    title="Edit Bulletin"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteTargetId(item.id)}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg glass-button text-rose-400 hover:text-rose-200 cursor-pointer"
                    title="Delete Bulletin"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold font-mono text-zinc-200 pt-2 border-t border-zinc-800">
                <span>{new Date(item.createdAt).toLocaleString()}</span>
                <span className="text-orange-400 font-bold">{item.content.length} / 1000</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start sm:items-center justify-center p-3.5 sm:p-4 overflow-y-auto">
          <div className="glass-panel rounded-2xl w-full max-w-lg p-4 sm:p-5 border border-zinc-700 bg-[#111114] space-y-4 my-4 sm:my-auto max-h-[92dvh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <h3 className="font-heading text-base font-extrabold text-white flex items-center gap-2">
                <Newspaper className="w-4 h-4 text-orange-400" />
                <span>{editingItem ? 'Edit News Bulletin' : 'Add New Bulletin'}</span>
              </h3>
              <button
                onClick={resetForm}
                className="p-2 rounded-lg text-zinc-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs sm:text-sm font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs sm:text-sm font-bold text-zinc-100">
                  Bulletin Text (Max 1,000 characters) *
                </label>
                <span
                  className={`text-xs font-bold font-mono ${
                    content.length > MAX_CHARS ? 'text-rose-400' : 'text-orange-400'
                  }`}
                >
                  {content.length} / {MAX_CHARS}
                </span>
              </div>

              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                maxLength={MAX_CHARS}
                rows={6}
                placeholder="Write your news or bulletin dispatch here (up to 1,000 characters)..."
                className="w-full glass-input rounded-lg px-3.5 py-2.5 text-base sm:text-sm font-medium text-white placeholder-zinc-400 leading-relaxed"
                autoFocus
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-800">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2.5 min-h-[42px] rounded-lg glass-button text-xs sm:text-sm font-bold text-zinc-100 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-4 py-2.5 min-h-[42px] rounded-lg bg-orange-500 hover:bg-orange-400 text-zinc-950 text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>{editingItem ? 'Update Bulletin' : 'Post Bulletin'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(deleteTargetId)}
        title="Delete Bulletin"
        message="Are you sure you want to delete this bulletin? This action cannot be undone."
        confirmLabel="Delete"
        isDestructive={true}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
