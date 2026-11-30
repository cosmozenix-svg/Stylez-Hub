import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Link2,
  Search,
  Share2,
  X,
} from 'lucide-react';
import { SocialAccount } from '../types';
import { BRAND } from '../constants/brand';

interface SocialSectionProps {
  socials: SocialAccount[];
}

type PlatformGroup = 'all' | 'social' | 'video' | 'community';

interface ParsedSocialMeta {
  href: string;
  searchTokens: string;
  explicitHandle: string | null;
  tagline: string;
  group: Exclude<PlatformGroup, 'all'>;
  groupLabel: string;
}

const safeHref = (urlStr: string): string => {
  const trimmed = (urlStr || '').trim();
  if (!trimmed || /^(javascript|data|vbscript):/i.test(trimmed)) return '#';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

const parseSocialMeta = (platform: string, urlStr: string): ParsedSocialMeta => {
  const href = safeHref(urlStr);
  const p = (platform || '').toLowerCase();
  let domain = '';
  let explicitHandle: string | null = null;

  try {
    const parsed = new URL(href);
    domain = parsed.hostname.replace(/^www\./i, '');
    const firstSegment = parsed.pathname.replace(/^\/+|\/+$/g, '').split('/')[0] || '';
    if (firstSegment.startsWith('@') && firstSegment.length > 1 && firstSegment.length <= 32) {
      explicitHandle = firstSegment;
    }
  } catch {
    domain = '';
  }

  const combined = `${p} ${domain}`;
  let group: Exclude<PlatformGroup, 'all'> = 'social';
  let groupLabel = 'Official Profile';
  let tagline = `Connect directly on ${platform || 'this platform'}`;

  if (combined.includes('youtube') || combined.includes('youtu.be')) {
    group = 'video';
    groupLabel = 'Video & Media';
    tagline = 'Videos, premieres & channel updates';
  } else if (combined.includes('twitch') || combined.includes('kick')) {
    group = 'video';
    groupLabel = 'Live Streams';
    tagline = 'Live broadcasts, streams & VODs';
  } else if (combined.includes('tiktok')) {
    group = 'video';
    groupLabel = 'Short Video';
    tagline = 'Clips, edits & short-form drops';
  } else if (combined.includes('spotify')) {
    group = 'video';
    groupLabel = 'Audio & Playlists';
    tagline = 'Curated playlists & audio drops';
  } else if (combined.includes('discord')) {
    group = 'community';
    groupLabel = 'Community Server';
    tagline = 'Join members, chat & announcements';
  } else if (combined.includes('telegram') || combined.includes('t.me')) {
    group = 'community';
    groupLabel = 'Broadcast Channel';
    tagline = 'Instant alerts & community feed';
  } else if (combined.includes('whatsapp')) {
    group = 'community';
    groupLabel = 'Community Channel';
    tagline = 'Direct updates & community broadcasts';
  } else if (combined.includes('github')) {
    group = 'community';
    groupLabel = 'Code & Releases';
    tagline = 'Repositories, tools & source releases';
  } else if (combined.includes('reddit')) {
    group = 'community';
    groupLabel = 'Community Forum';
    tagline = 'Discussions, threads & feedback';
  } else if (combined.includes('instagram')) {
    group = 'social';
    groupLabel = 'Photos & Reels';
    tagline = 'Visual highlights, stories & reels';
  } else if (/\bx\b/.test(p) || domain.includes('x.com') || combined.includes('twitter')) {
    group = 'social';
    groupLabel = 'Live Updates';
    tagline = 'Quick posts, threads & news';
  } else if (combined.includes('facebook')) {
    group = 'social';
    groupLabel = 'Official Page';
    tagline = 'Posts, community & updates';
  } else if (combined.includes('linkedin')) {
    group = 'social';
    groupLabel = 'Professional Profile';
    tagline = 'Updates, milestones & network';
  }

  return {
    href,
    searchTokens: `${platform} ${groupLabel} ${explicitHandle || ''}`.toLowerCase(),
    explicitHandle,
    tagline,
    group,
    groupLabel,
  };
};

const renderPlatformGlyph = (platform: string, url: string, className = 'w-6 h-6') => {
  const p = `${platform || ''} ${url || ''}`.toLowerCase();

  // X / Twitter
  if (/\bx\b/.test(p) || p.includes('x.com') || p.includes('twitter')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  // YouTube
  if (p.includes('youtube') || p.includes('youtu.be')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }

  // Instagram
  if (p.includes('instagram')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }

  // Discord
  if (p.includes('discord')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    );
  }

  // Telegram
  if (p.includes('telegram') || p.includes('t.me')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    );
  }

  // TikTok
  if (p.includes('tiktok')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    );
  }

  // GitHub
  if (p.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    );
  }

  // Twitch
  if (p.includes('twitch')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />
      </svg>
    );
  }

  // Facebook
  if (p.includes('facebook')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }

  // LinkedIn
  if (p.includes('linkedin')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }

  return <Globe className={className} />;
};

export const SocialSection: React.FC<SocialSectionProps> = ({ socials }) => {
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [hubCopied, setHubCopied] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState<PlatformGroup>('all');

  const enrichedSocials = useMemo(() => {
    return (socials || []).map((item) => ({
      item,
      meta: parseSocialMeta(item.platform, item.url),
    }));
  }, [socials]);

  const availableGroups = useMemo(() => {
    const set = new Set<Exclude<PlatformGroup, 'all'>>();
    enrichedSocials.forEach(({ meta }) => set.add(meta.group));
    return set;
  }, [enrichedSocials]);

  const filteredSocials = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    return enrichedSocials.filter(({ meta }) => {
      if (activeGroup !== 'all' && meta.group !== activeGroup) return false;
      if (!q) return true;
      return meta.searchTokens.includes(q);
    });
  }, [enrichedSocials, filterQuery, activeGroup]);

  const handleCopyChannelUrl = async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleShareHub = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${BRAND.name} Socials`,
          text: `${BRAND.description} Official channels & links`,
          url: shareUrl,
        });
        return;
      } catch {
        // fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setHubCopied(true);
      setTimeout(() => setHubCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const showSpotlight =
    !filterQuery.trim() && activeGroup === 'all' && filteredSocials.length > 0;
  const leadEntry = showSpotlight ? filteredSocials[0] : null;
  const gridEntries = showSpotlight ? filteredSocials.slice(1) : filteredSocials;

  const renderChannelLogo = (item: SocialAccount, sizeClass: string, glyphClass: string) => {
    const hasCustomLogo =
      Boolean(item.logoUrl && item.logoUrl.trim().length > 0) && !failedLogos[item.id];
    const brandColor = item.color || BRAND.primaryAccent;

    return (
      <div
        className={`${sizeClass} rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0 bg-[#09090b] border border-zinc-700/90 group-hover:border-orange-500/50 transition-colors`}
        style={{
          color: brandColor,
          boxShadow: `inset 0 0 0 1px ${brandColor}22`,
        }}
      >
        {hasCustomLogo ? (
          <img
            src={item.logoUrl}
            alt={`${item.platform} logo`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
            onError={() => {
              setFailedLogos((prev) => ({ ...prev, [item.id]: true }));
            }}
          />
        ) : (
          renderPlatformGlyph(item.platform, item.url, glyphClass)
        )}
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-28 md:pb-20 space-y-8 animate-in fade-in duration-150">
      {/* Creator Hub Masthead */}
      <header className="pb-6 border-b border-zinc-800/90">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border border-orange-500/50 bg-[#111114] shrink-0 shadow-lg shadow-black/70">
              <img
                src={BRAND.iconUrl}
                alt={`${BRAND.name} Icon`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-1 min-w-0">
              <p className="text-xs sm:text-sm font-bold text-orange-400 tracking-wide">
                Verified Directory
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {BRAND.name} Socials
              </h1>
              <p className="text-sm sm:text-base font-medium text-zinc-200 max-w-xl break-words">
                {BRAND.description} Follow, subscribe, and connect across all official platforms.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 shrink-0">
            <div className="text-left lg:text-right">
              <span className="block text-xs font-semibold text-zinc-300">Active Channels</span>
              <span className="font-mono text-2xl font-extrabold text-white tabular-nums">
                {socials.length}
              </span>
            </div>

            <button
              type="button"
              onClick={handleShareHub}
              className="px-4 py-2.5 min-h-[44px] rounded-xl glass-button text-xs sm:text-sm font-bold text-white hover:text-orange-300 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              {hubCopied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">Hub Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-orange-400" />
                  <span>Share Page</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Filter & Search Bar */}
      {socials.length >= 3 && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {availableGroups.size > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              {(
                [
                  { id: 'all', label: 'All Channels' },
                  { id: 'social', label: 'Social Profiles' },
                  { id: 'video', label: 'Video & Media' },
                  { id: 'community', label: 'Community & Chat' },
                ] as const
              )
                .filter((tab) => tab.id === 'all' || availableGroups.has(tab.id))
                .map((tab) => {
                  const isActive = activeGroup === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveGroup(tab.id)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-bold transition-colors shrink-0 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-orange-500 text-zinc-950 shadow-sm shadow-black/50'
                          : 'glass-button text-zinc-100 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
            </div>
          )}

          {socials.length >= 4 && (
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-orange-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Filter by platform..."
                className="w-full glass-input rounded-xl pl-10 pr-10 py-2.5 min-h-[42px] text-base sm:text-sm font-medium text-white placeholder-zinc-400"
              />
              {filterQuery && (
                <button
                  type="button"
                  onClick={() => setFilterQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-zinc-300 hover:text-white cursor-pointer"
                  aria-label="Clear filter"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Empty States */}
      {!socials || socials.length === 0 ? (
        <div className="rounded-2xl border border-zinc-800 bg-[#111114] editorial-grid-bg p-10 sm:p-14 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#18181c] border border-orange-500/40 text-orange-400 flex items-center justify-center mx-auto">
            <Link2 className="w-5 h-5" />
          </div>
          <h2 className="font-heading text-lg sm:text-xl font-bold text-white">
            No social links added yet
          </h2>
          <p className="text-sm font-medium text-zinc-200 max-w-md mx-auto leading-relaxed">
            Official {BRAND.name} social channels can be added anytime from the admin panel.
          </p>
        </div>
      ) : filteredSocials.length === 0 ? (
        <div className="rounded-2xl border border-zinc-800 bg-[#111114] p-10 text-center space-y-3">
          <p className="text-base font-bold text-white">No matching channels</p>
          <p className="text-sm font-medium text-zinc-200">
            Try clearing your search or switching back to all channels.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterQuery('');
              setActiveGroup('all');
            }}
            className="px-4 py-2.5 min-h-[42px] rounded-xl bg-orange-500 hover:bg-orange-400 text-zinc-950 text-xs sm:text-sm font-bold cursor-pointer"
          >
            Show All Channels
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Primary Channel Spotlight Banner */}
          {leadEntry && (
            <section aria-label="Primary Social Channel">
              <div className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 group">
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  {renderChannelLogo(leadEntry.item, 'w-14 h-14 sm:w-16 sm:h-16', 'w-7 h-7')}

                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-300 flex-wrap">
                      <span className="font-bold text-orange-400">Primary Channel</span>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <span>{leadEntry.meta.groupLabel}</span>
                      {leadEntry.meta.explicitHandle && (
                        <>
                          <span aria-hidden="true" className="text-zinc-600">·</span>
                          <span className="font-mono font-bold text-zinc-100">
                            {leadEntry.meta.explicitHandle}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-white truncate">
                      {leadEntry.item.platform}
                    </h2>

                    <p className="text-sm sm:text-[15px] font-medium text-zinc-200 leading-relaxed">
                      {leadEntry.meta.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 w-full md:w-auto">
                  <a
                    href={leadEntry.meta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-0 md:flex-initial px-5 py-3 min-h-[46px] rounded-xl bg-orange-500 hover:bg-orange-400 text-zinc-950 text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-sm shadow-black/50 whitespace-nowrap"
                  >
                    <span className="truncate">Open {leadEntry.item.platform}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyChannelUrl(leadEntry.item.id, leadEntry.meta.href)}
                    className="px-4 py-3 min-h-[46px] min-w-[46px] rounded-xl glass-button text-xs sm:text-sm font-bold text-white hover:text-orange-300 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                    title={`Copy ${leadEntry.item.platform} link`}
                    aria-label={`Copy ${leadEntry.item.platform} link`}
                  >
                    {copiedId === leadEntry.item.id ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-orange-400" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Secondary / Filtered Channels Grid */}
          {gridEntries.length > 0 && (
            <section aria-label="Official Channels Directory">
              <div
                className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${
                  gridEntries.length >= 3 ? 'lg:grid-cols-3' : ''
                }`}
              >
                {gridEntries.map(({ item, meta }) => {
                  const isCopied = copiedId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-5 group min-w-0"
                    >
                      <div className="space-y-4 min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          {renderChannelLogo(item, 'w-12 h-12', 'w-6 h-6')}
                          <span className="text-xs font-semibold text-zinc-300 text-right">
                            {meta.groupLabel}
                          </span>
                        </div>

                        <div className="space-y-1 min-w-0">
                          <h3 className="font-heading text-lg sm:text-xl font-extrabold text-white group-hover:text-orange-300 transition-colors truncate">
                            {item.platform}
                          </h3>
                          {meta.explicitHandle && (
                            <p className="text-xs sm:text-sm font-bold font-mono text-orange-400 truncate">
                              {meta.explicitHandle}
                            </p>
                          )}
                          <p className="text-sm font-medium text-zinc-200 leading-snug">
                            {meta.tagline}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3.5 border-t border-zinc-800/80 flex items-center gap-2.5">
                        <a
                          href={meta.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 min-w-0 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#18181d] hover:bg-orange-500 text-white hover:text-zinc-950 border border-zinc-700 hover:border-orange-500 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          <span className="truncate">Open {item.platform}</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" />
                        </a>

                        <button
                          type="button"
                          onClick={() => handleCopyChannelUrl(item.id, meta.href)}
                          className="min-h-[44px] min-w-[44px] px-3.5 rounded-xl glass-button text-xs font-bold text-white hover:text-orange-300 inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                          title={`Copy ${item.platform} link`}
                          aria-label={`Copy ${item.platform} link`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-4 h-4 text-emerald-400" />
                              <span className="text-emerald-300">Copied</span>
                            </>
                          ) : (
                            <Copy className="w-4 h-4 text-orange-400" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
