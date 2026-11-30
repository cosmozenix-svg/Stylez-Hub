import React, { useState, useMemo } from 'react';
import { ArrowRight, Layers, RotateCcw } from 'lucide-react';
import { BlogPost, MainNavTab, SortOption } from '../types';
import { BlogCard } from './BlogCard';
import { BRAND } from '../constants/brand';

interface HomeSectionProps {
  blogs: BlogPost[];
  newsCount: number;
  socialsCount: number;
  onSelectBlog: (blog: BlogPost) => void;
  onNavigateTab: (tab: MainNavTab) => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  blogs,
  newsCount,
  socialsCount,
  onSelectBlog,
  onNavigateTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortOption, setSortOption] = useState<SortOption>('newest');

  const totalReviews = useMemo(
    () => blogs.reduce((sum, b) => sum + (Array.isArray(b.reviews) ? b.reviews.length : 0), 0),
    [blogs]
  );

  const categories = useMemo(() => {
    if (!blogs || blogs.length === 0) return ['All'];
    const set = new Set<string>();
    blogs.forEach((b) => {
      if (b.category && b.category.trim()) {
        set.add(b.category.trim());
      }
    });
    return ['All', ...Array.from(set)];
  }, [blogs]);

  const processedBlogs = useMemo(() => {
    if (!blogs || blogs.length === 0) return [];
    let result = [...blogs];

    if (selectedCategory !== 'All') {
      result = result.filter(
        (b) => b.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    result.sort((a, b) => {
      const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;

      if (sortOption === 'newest') return timeB - timeA;
      if (sortOption === 'oldest') return timeA - timeB;
      if (sortOption === 'title') return (a.title || '').localeCompare(b.title || '');
      return 0;
    });

    return result;
  }, [blogs, selectedCategory, sortOption]);

  const isDefaultView =
    selectedCategory === 'All' && sortOption === 'newest' && processedBlogs.length > 0;
  const featuredPost = isDefaultView ? processedBlogs[0] : null;
  const gridPosts = isDefaultView ? processedBlogs.slice(1) : processedBlogs;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-28 md:pb-20 space-y-10 animate-in fade-in duration-150">
      {/* Minimal Black & Orange Masthead Hero */}
      <section className="pb-8 border-b border-zinc-800/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-orange-500/40 bg-[#111114] shrink-0 shadow-lg shadow-black/60">
                <img
                  src={BRAND.iconUrl}
                  alt={`${BRAND.name} Icon`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-orange-400 tracking-wide">
                  Official Publication & Feed
                </p>
                <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                  {BRAND.name}
                </h1>
              </div>
            </div>

            <p className="text-sm sm:text-base font-medium text-zinc-200 max-w-2xl leading-relaxed">
              {BRAND.description} Explore featured posts, community reviews, quick dispatches, and official channels from one place.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigateTab('search')}
                className="px-4 py-2.5 min-h-[44px] rounded-xl bg-orange-500 hover:bg-orange-400 text-zinc-950 text-xs sm:text-sm font-bold transition-colors inline-flex items-center gap-2 cursor-pointer shadow-sm shadow-black/50"
              >
                <span>Search Archive</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('news')}
                className="px-4 py-2.5 min-h-[44px] rounded-xl glass-button text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                Latest News
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('social')}
                className="px-4 py-2.5 min-h-[44px] rounded-xl glass-button text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                Official Socials
              </button>
            </div>
          </div>

          {/* Right: Clean Real-Data Metrics Ledger */}
          <div className="lg:col-span-4 rounded-2xl bg-[#111114] border border-zinc-800/90 p-4 sm:p-5 grid grid-cols-3 lg:grid-cols-1 gap-3 lg:gap-0 lg:divide-y lg:divide-zinc-800/80">
            <div className="lg:pb-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-0.5">
              <span className="text-xs sm:text-sm font-semibold text-zinc-200">Published Posts</span>
              <span className="font-mono text-xl sm:text-2xl font-bold text-white tabular-nums">
                {blogs.length}
              </span>
            </div>
            <div className="lg:py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-0.5 border-l border-zinc-800/80 pl-3 lg:border-l-0 lg:pl-0">
              <span className="text-xs sm:text-sm font-semibold text-zinc-200">Community Reviews</span>
              <span className="font-mono text-xl sm:text-2xl font-bold text-orange-400 tabular-nums">
                {totalReviews}
              </span>
            </div>
            <div className="lg:pt-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-0.5 border-l border-zinc-800/80 pl-3 lg:border-l-0 lg:pl-0">
              <span className="text-xs sm:text-sm font-semibold text-zinc-200">
                News & Channels
              </span>
              <span className="font-mono text-xl sm:text-2xl font-bold text-white tabular-nums">
                {newsCount + socialsCount}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      {!blogs || blogs.length === 0 ? (
        <section className="rounded-2xl border border-zinc-800/90 bg-[#111114] editorial-grid-bg p-10 sm:p-14 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#18181c] border border-orange-500/30 text-orange-400 flex items-center justify-center mx-auto">
            <Layers className="w-5 h-5" />
          </div>
          <h2 className="font-heading text-lg sm:text-xl font-bold text-white">
            No posts published yet
          </h2>
          <p className="text-sm font-medium text-zinc-200 max-w-md mx-auto leading-relaxed">
            {BRAND.description} Featured posts, links, and community reviews will appear here as soon as they are published.
          </p>
        </section>
      ) : (
        <div className="space-y-8">
          {/* Featured Spotlight */}
          {featuredPost && (
            <section className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-heading text-lg sm:text-xl font-extrabold text-white">
                  Featured Post
                </h2>
                <span className="text-xs sm:text-sm font-mono font-semibold text-zinc-300">Latest release</span>
              </div>
              <BlogCard
                post={featuredPost}
                featured={true}
                onClick={() => onSelectBlog(featuredPost)}
              />
            </section>
          )}

          {/* Inline Filter & Sort Toolbar */}
          <section className="space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 pb-4 border-b border-zinc-800/80">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-bold transition-colors shrink-0 cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-orange-500 text-zinc-950 shadow-sm shadow-black/50'
                          : 'glass-button text-zinc-100 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#111114] border border-zinc-800/90 self-start md:self-auto">
                {(
                  [
                    { id: 'newest', label: 'Newest' },
                    { id: 'oldest', label: 'Oldest' },
                    { id: 'title', label: 'Title A–Z' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSortOption(opt.id)}
                    className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      sortOption === opt.id
                        ? 'bg-orange-500 text-zinc-950'
                        : 'text-zinc-200 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {processedBlogs.length === 0 ? (
              <div className="rounded-2xl border border-zinc-800/90 bg-[#111114] p-10 text-center space-y-3">
                <p className="text-base text-white font-bold">No matching posts</p>
                <p className="text-sm font-medium text-zinc-200">
                  No posts match the selected topic filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSortOption('newest');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg bg-orange-500 hover:bg-orange-400 text-xs sm:text-sm font-bold text-zinc-950 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Filter</span>
                </button>
              </div>
            ) : gridPosts.length > 0 ? (
              <div
                className={`grid grid-cols-1 md:grid-cols-2 gap-5 ${
                  gridPosts.length >= 3 ? 'lg:grid-cols-3' : ''
                }`}
              >
                {gridPosts.map((blog) => (
                  <BlogCard
                    key={blog.id}
                    post={blog}
                    onClick={() => onSelectBlog(blog)}
                  />
                ))}
              </div>
            ) : null}
          </section>
        </div>
      )}
    </div>
  );
};
