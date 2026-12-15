import { useState } from 'react';
import {
  ArrowUpRight,
  ClipboardCheck,
  Home,
  Plus,
  TrendingUp,
} from 'lucide-react';
import {
  IdeaCard,
  NavTab,
  Platform,
  ScheduledPost,
} from '../types';
import { PlatformIcon } from './PlatformIcons';

/* ---------------- HOME TAB ---------------- */
export function HomeView({
  ideas,
  scheduledPosts,
  onNavigate,
  onOpenQuickIdea,
}: {
  ideas: IdeaCard[];
  scheduledPosts: ScheduledPost[];
  onNavigate: (tab: NavTab) => void;
  onOpenQuickIdea: () => void;
}) {
  const upcomingCount = scheduledPosts.filter((p) => p.status === 'scheduled').length;

  return (
    <div className="flex-1 min-h-0 overflow-y-auto px-4 pb-28 space-y-4">
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-[13px] liquid-glass flex items-center justify-center text-white">
            <Home className="w-[19px] h-[19px]" />
          </span>
          <h1 className="text-[18.5px] font-semibold tracking-[-0.015em] text-white">
            Creator Home
          </h1>
        </div>
        <button
          type="button"
          onClick={onOpenQuickIdea}
          className="h-10 px-3.5 rounded-[14px] liquid-glass text-white text-[13px] font-semibold flex items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
        >
          <Plus className="w-4 h-4" />
          New Idea
        </button>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => onNavigate('planning')}
          className="bg-white rounded-[18px] p-3.5 text-left shadow-[0_6px_18px_rgba(18,54,88,0.08)] cursor-pointer hover:translate-y-[-1px] transition-transform"
        >
          <span className="text-[11.5px] font-medium text-[#646B78]">Ideas Saved</span>
          <div className="text-[22px] font-bold text-[#14181F] tabular-nums mt-0.5">
            {ideas.length}
          </div>
          <span className="text-[11px] font-semibold text-[#FF639B]">Open Board →</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('schedule')}
          className="bg-white rounded-[18px] p-3.5 text-left shadow-[0_6px_18px_rgba(18,54,88,0.08)] cursor-pointer hover:translate-y-[-1px] transition-transform"
        >
          <span className="text-[11.5px] font-medium text-[#646B78]">Queued</span>
          <div className="text-[22px] font-bold text-[#14181F] tabular-nums mt-0.5">
            {upcomingCount}
          </div>
          <span className="text-[11px] font-semibold text-[#2E90CF]">Schedule →</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('monitor')}
          className="bg-white rounded-[18px] p-3.5 text-left shadow-[0_6px_18px_rgba(18,54,88,0.08)] cursor-pointer hover:translate-y-[-1px] transition-transform"
        >
          <span className="text-[11.5px] font-medium text-[#646B78]">Engagement</span>
          <div className="text-[22px] font-bold text-[#14181F] tabular-nums mt-0.5">
            6.4%
          </div>
          <span className="text-[11px] font-semibold text-[#3CBF96]">Monitor →</span>
        </button>
      </div>

      {/* Next Scheduled Post Highlight */}
      <section className="liquid-glass-subtle rounded-[24px] p-3.5">
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <h2 className="text-[15px] font-semibold text-[#12161E]">Up Next in Queue</h2>
          <button
            type="button"
            onClick={() => onNavigate('schedule')}
            className="text-[12.5px] font-semibold text-[#12161E]/80 hover:text-[#12161E] cursor-pointer"
          >
            View all
          </button>
        </div>

        <div className="space-y-2.5">
          {scheduledPosts.slice(0, 2).map((post) => (
            <div
              key={post.id}
              onClick={() => onNavigate('schedule')}
              className="bg-white rounded-[18px] p-3.5 shadow-xs cursor-pointer"
            >
              <div className="flex items-center justify-between text-[12px] text-[#646B78] mb-1">
                <span className="font-semibold text-[#2E90CF] tabular-nums">
                  {post.scheduledDate} · {post.scheduledTime}
                </span>
                <span
                  className={`font-semibold ${
                    post.status === 'published' ? 'text-[#3CBF96]' : 'text-[#FF639B]'
                  }`}
                >
                  {post.status === 'published' ? 'Published' : 'Scheduled'}
                </span>
              </div>
              <h3 className="text-[14px] font-semibold text-[#14181F]">{post.title}</h3>
              <p className="text-[12px] text-[#666E7C] mt-1 line-clamp-1">{post.caption}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Jump to Evaluation */}
      <section className="liquid-glass-subtle rounded-[24px] p-3.5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[14.5px] font-semibold text-[#12161E]">Weekly Creator Pulse</h2>
            <p className="text-[12px] text-[#4B5563] mt-0.5">
              48.9K impressions across connected channels this week.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('evaluate')}
            className="px-3.5 py-2 rounded-[12px] bg-white text-[12.5px] font-semibold text-[#14181F] shadow-2xs cursor-pointer shrink-0"
          >
            Evaluate
          </button>
        </div>
      </section>
    </div>
  );
}

/* ---------------- EVALUATE TAB ---------------- */
export function EvaluateView() {
  const [range, setRange] = useState<'7d' | '30d'>('7d');

  const stats =
    range === '7d'
      ? { reach: '48.9K', engagement: '6.4%', saves: '1,940', growth: '+18.6%' }
      : { reach: '198.2K', engagement: '6.1%', saves: '7,420', growth: '+26.3%' };

  const channels: { platform: Platform; name: string; reach: string; rate: string; pct: number }[] =
    range === '7d'
      ? [
          { platform: 'instagram', name: 'Instagram', reach: '24.8K', rate: '7.2%', pct: 76 },
          { platform: 'tiktok', name: 'TikTok', reach: '16.9K', rate: '6.1%', pct: 58 },
          { platform: 'linkedin', name: 'LinkedIn', reach: '7.2K', rate: '5.4%', pct: 42 },
        ]
      : [
          { platform: 'instagram', name: 'Instagram', reach: '101.2K', rate: '6.8%', pct: 80 },
          { platform: 'tiktok', name: 'TikTok', reach: '68.4K', rate: '5.7%', pct: 64 },
          { platform: 'linkedin', name: 'LinkedIn', reach: '28.6K', rate: '4.9%', pct: 45 },
        ];

  return (
    <div className="flex-1 min-h-0 overflow-y-auto px-4 pb-28 space-y-3.5">
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-[13px] liquid-glass flex items-center justify-center text-white">
            <ClipboardCheck className="w-[19px] h-[19px]" />
          </span>
          <h1 className="text-[18.5px] font-semibold tracking-[-0.015em] text-white">
            Evaluate Results
          </h1>
        </div>

        <div className="liquid-glass rounded-full p-0.5 flex items-center">
          <button
            type="button"
            onClick={() => setRange('7d')}
            className={`px-3 py-1 rounded-full text-[12px] font-medium cursor-pointer ${
              range === '7d' ? 'liquid-glass-pill-active text-[#14181F]' : 'text-white'
            }`}
          >
            7 Days
          </button>
          <button
            type="button"
            onClick={() => setRange('30d')}
            className={`px-3 py-1 rounded-full text-[12px] font-medium cursor-pointer ${
              range === '30d' ? 'liquid-glass-pill-active text-[#14181F]' : 'text-white'
            }`}
          >
            30 Days
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-[20px] p-4 shadow-[0_6px_18px_rgba(18,54,88,0.08)]">
          <span className="text-[12px] text-[#646B78]">Total Impressions</span>
          <div className="text-[24px] font-bold text-[#14181F] tabular-nums mt-0.5">
            {stats.reach}
          </div>
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#3CBF96] mt-1 tabular-nums">
            <TrendingUp className="w-3.5 h-3.5" />
            {stats.growth} vs prior
          </span>
        </div>

        <div className="bg-white rounded-[20px] p-4 shadow-[0_6px_18px_rgba(18,54,88,0.08)]">
          <span className="text-[12px] text-[#646B78]">Avg. Engagement</span>
          <div className="text-[24px] font-bold text-[#14181F] tabular-nums mt-0.5">
            {stats.engagement}
          </div>
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#FF639B] mt-1 tabular-nums">
            <ArrowUpRight className="w-3.5 h-3.5" />
            {stats.saves} saves
          </span>
        </div>
      </div>

      {/* Channel Performance */}
      <section className="liquid-glass-subtle rounded-[24px] p-4 space-y-3">
        <h2 className="text-[15px] font-semibold text-[#12161E]">Channel Breakdown</h2>
        <div className="space-y-2.5">
          {channels.map((ch) => (
            <div key={ch.platform} className="bg-white rounded-[16px] p-3.5 shadow-2xs">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <PlatformIcon platform={ch.platform} size={18} />
                  <span className="text-[13.5px] font-semibold text-[#14181F]">{ch.name}</span>
                </div>
                <div className="text-[12px] text-[#5F6775] tabular-nums">
                  <strong className="text-[#14181F]">{ch.reach}</strong> reach · {ch.rate} eng.
                </div>
              </div>
              <div className="h-2 rounded-full bg-[#EEF2F6] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2E90CF] to-[#FF639B]"
                  style={{ width: `${ch.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
