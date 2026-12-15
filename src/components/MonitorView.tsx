import { useMemo, useState } from 'react';
import {
  ChevronDown,
  Info,
  TrendingDown,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  CREATOR_AVATAR_URL,
  SUNSET_THUMBNAIL_URL,
} from '../data/initialData';
import { Platform } from '../types';
import { PlatformIcon } from './PlatformIcons';

type TimeframeKey = '7d' | '30d' | '90d';

interface SummaryMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: 'up' | 'down';
  info: string;
}

interface TopPostItem {
  id: string;
  title: string;
  stats: string;
  platform: Platform;
  likes: string;
  comments: string;
  impressions: string;
  thumbType: 'sunset' | 'avatar' | 'coral' | 'ocean' | 'sunshine';
}

const TIMEFRAME_LABELS: Record<TimeframeKey, string> = {
  '7d': '7 Days',
  '30d': '30 Days',
  '90d': '90 Days',
};

const SUMMARY_DATA: Record<TimeframeKey, SummaryMetric[]> = {
  '7d': [
    {
      id: 'likes',
      label: 'Likes',
      value: '12.4K',
      delta: '+14.2%',
      trend: 'up',
      info: 'Total likes across Instagram, TikTok, LinkedIn, and X in the last 7 days.',
    },
    {
      id: 'comments',
      label: 'Comments',
      value: '842',
      delta: '-4.1%',
      trend: 'down',
      info: 'Audience replies and post comments received over the past 7 days.',
    },
    {
      id: 'impressions',
      label: 'Impressions',
      value: '48.9K',
      delta: '+18.6%',
      trend: 'up',
      info: 'Total times your scheduled and organic posts appeared in feeds.',
    },
    {
      id: 'engagement',
      label: 'Engagement Rate',
      value: '6.4%',
      delta: '+0.9%',
      trend: 'up',
      info: 'Interactions (likes, comments, saves, shares) divided by total impressions.',
    },
  ],
  '30d': [
    {
      id: 'likes',
      label: 'Likes',
      value: '49.8K',
      delta: '+21.5%',
      trend: 'up',
      info: 'Total likes across all connected channels over the past 30 days.',
    },
    {
      id: 'comments',
      label: 'Comments',
      value: '3,410',
      delta: '+7.4%',
      trend: 'up',
      info: 'Audience replies and post comments received over the past 30 days.',
    },
    {
      id: 'impressions',
      label: 'Impressions',
      value: '198.2K',
      delta: '+26.3%',
      trend: 'up',
      info: 'Total feed impressions generated across all posts in 30 days.',
    },
    {
      id: 'engagement',
      label: 'Engagement Rate',
      value: '6.1%',
      delta: '+0.4%',
      trend: 'up',
      info: 'Average 30-day engagement rate across all published formats.',
    },
  ],
  '90d': [
    {
      id: 'likes',
      label: 'Likes',
      value: '142.6K',
      delta: '+34.0%',
      trend: 'up',
      info: 'Quarterly likes across Instagram, TikTok, LinkedIn, and X.',
    },
    {
      id: 'comments',
      label: 'Comments',
      value: '9,820',
      delta: '-1.8%',
      trend: 'down',
      info: 'Quarterly comment volume compared with the preceding 90-day window.',
    },
    {
      id: 'impressions',
      label: 'Impressions',
      value: '584.0K',
      delta: '+39.1%',
      trend: 'up',
      info: 'Cumulative impressions delivered over the last 90 days.',
    },
    {
      id: 'engagement',
      label: 'Engagement Rate',
      value: '5.9%',
      delta: '+1.2%',
      trend: 'up',
      info: 'Quarterly interaction rate normalized across total reach.',
    },
  ],
};

const TOP_POSTS_BY_TIMEFRAME: Record<TimeframeKey, TopPostItem[]> = {
  '7d': [
    {
      id: 'tp-1',
      title: 'Sunset Palette Carousel',
      stats: '4.8K likes · 7.9%',
      platform: 'instagram',
      likes: '4.8K',
      comments: '312',
      impressions: '16.2K',
      thumbType: 'sunset',
    },
    {
      id: 'tp-2',
      title: '15s Desk Prep Sprint',
      stats: '3.2K likes · 6.8%',
      platform: 'tiktok',
      likes: '3.2K',
      comments: '198',
      impressions: '12.4K',
      thumbType: 'ocean',
    },
    {
      id: 'tp-3',
      title: 'Creator Batching Guide',
      stats: '2.1K likes · 6.2%',
      platform: 'linkedin',
      likes: '2.1K',
      comments: '144',
      impressions: '9.1K',
      thumbType: 'coral',
    },
    {
      id: 'tp-4',
      title: 'Morning Hook Formula',
      stats: '1.5K likes · 5.7%',
      platform: 'instagram',
      likes: '1.5K',
      comments: '106',
      impressions: '6.8K',
      thumbType: 'avatar',
    },
    {
      id: 'tp-5',
      title: 'Weekly Content Planning Checklist for Consistent Growth',
      stats: '890 likes · 5.4% engagement · 4.4K reach',
      platform: 'x',
      likes: '890',
      comments: '82',
      impressions: '4.4K',
      thumbType: 'sunshine',
    },
  ],
  '30d': [
    {
      id: 'tp-30-1',
      title: 'Golden Hour Reel Edit',
      stats: '14.2K likes · 8.1%',
      platform: 'instagram',
      likes: '14.2K',
      comments: '910',
      impressions: '52.0K',
      thumbType: 'sunset',
    },
    {
      id: 'tp-30-2',
      title: '30s Lighting Breakdown',
      stats: '11.4K likes · 7.0%',
      platform: 'tiktok',
      likes: '11.4K',
      comments: '680',
      impressions: '44.5K',
      thumbType: 'ocean',
    },
    {
      id: 'tp-30-3',
      title: 'Q4 Brand Color Story',
      stats: '8.9K likes · 6.3%',
      platform: 'linkedin',
      likes: '8.9K',
      comments: '520',
      impressions: '33.1K',
      thumbType: 'coral',
    },
    {
      id: 'tp-30-4',
      title: 'Studio Morning Routine',
      stats: '7.6K likes · 5.9%',
      platform: 'instagram',
      likes: '7.6K',
      comments: '415',
      impressions: '29.4K',
      thumbType: 'avatar',
    },
    {
      id: 'tp-30-5',
      title: 'How We Plan 30 Days of Multi-Channel Posts in One Hour',
      stats: '7.7K likes · 6.5% engagement · 39.2K reach',
      platform: 'x',
      likes: '7.7K',
      comments: '885',
      impressions: '39.2K',
      thumbType: 'sunshine',
    },
  ],
  '90d': [
    {
      id: 'tp-90-1',
      title: 'Ocean Horizon Lookbook',
      stats: '41.0K likes · 8.4%',
      platform: 'instagram',
      likes: '41.0K',
      comments: '2.8K',
      impressions: '164.0K',
      thumbType: 'sunset',
    },
    {
      id: 'tp-90-2',
      title: 'Zero-Clutter Filming Rig',
      stats: '33.5K likes · 7.1%',
      platform: 'tiktok',
      likes: '33.5K',
      comments: '1.9K',
      impressions: '132.0K',
      thumbType: 'ocean',
    },
    {
      id: 'tp-90-3',
      title: 'Editorial Hook Playbook',
      stats: '26.2K likes · 6.0%',
      platform: 'linkedin',
      likes: '26.2K',
      comments: '1.6K',
      impressions: '98.5K',
      thumbType: 'coral',
    },
    {
      id: 'tp-90-4',
      title: 'Behind the Launch Day',
      stats: '21.8K likes · 5.8%',
      platform: 'instagram',
      likes: '21.8K',
      comments: '1.4K',
      impressions: '91.2K',
      thumbType: 'avatar',
    },
    {
      id: 'tp-90-5',
      title: 'Complete Creator Workflow: From Raw Idea to Evaluated Reach',
      stats: '20.1K likes · 6.2% engagement · 98.3K reach',
      platform: 'x',
      likes: '20.1K',
      comments: '2.1K',
      impressions: '98.3K',
      thumbType: 'sunshine',
    },
  ],
};

interface ChartMonthPoint {
  month: string;
  posts: number;
  reach: number;
}

const CHART_SERIES: Record<TimeframeKey, ChartMonthPoint[]> = {
  '7d': [
    { month: 'Jan', posts: 20, reach: 34 },
    { month: 'Mar', posts: 82, reach: 54 },
    { month: 'May', posts: 56, reach: 58 },
    { month: 'Jul', posts: 25, reach: 38 },
    { month: 'Sep', posts: 78, reach: 86 },
  ],
  '30d': [
    { month: 'Jan', posts: 28, reach: 40 },
    { month: 'Mar', posts: 74, reach: 62 },
    { month: 'May', posts: 68, reach: 72 },
    { month: 'Jul', posts: 36, reach: 46 },
    { month: 'Sep', posts: 88, reach: 94 },
  ],
  '90d': [
    { month: 'Jan', posts: 32, reach: 30 },
    { month: 'Mar', posts: 66, reach: 58 },
    { month: 'May', posts: 84, reach: 70 },
    { month: 'Jul', posts: 48, reach: 54 },
    { month: 'Sep', posts: 92, reach: 96 },
  ],
};

function PostThumbnail({
  type,
  title,
  large = false,
}: {
  type: TopPostItem['thumbType'];
  title: string;
  large?: boolean;
}) {
  const sizeCls = large ? 'w-[58px] h-[58px]' : 'w-[48px] h-[48px]';

  if (type === 'sunset') {
    return (
      <img
        src={SUNSET_THUMBNAIL_URL}
        alt={title}
        referrerPolicy="no-referrer"
        className={`${sizeCls} rounded-[10px] object-cover shrink-0 bg-[#E6EFF7]`}
      />
    );
  }

  if (type === 'avatar') {
    return (
      <img
        src={CREATOR_AVATAR_URL}
        alt={title}
        referrerPolicy="no-referrer"
        className={`${sizeCls} rounded-[10px] object-cover shrink-0 bg-[#E6EFF7]`}
      />
    );
  }

  if (type === 'ocean') {
    return (
      <div
        className={`${sizeCls} rounded-[10px] shrink-0 overflow-hidden flex items-end p-1.5`}
        style={{
          background: 'linear-gradient(145deg, #2E90CF 0%, #6DD5FA 100%)',
        }}
        aria-hidden="true"
      >
        <div className="w-full flex items-end gap-0.5 h-5">
          <span className="flex-1 h-2.5 rounded-xs bg-white/60" />
          <span className="flex-1 h-4 rounded-xs bg-white/85" />
          <span className="flex-1 h-3 rounded-xs bg-white/70" />
        </div>
      </div>
    );
  }

  if (type === 'coral') {
    return (
      <div
        className={`${sizeCls} rounded-[10px] shrink-0 overflow-hidden flex items-center justify-center`}
        style={{
          background: 'linear-gradient(145deg, #FF639B 0%, #FF96B9 100%)',
        }}
        aria-hidden="true"
      >
        <div className="w-6 h-6 rounded-full border-2 border-white/80 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-white" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${sizeCls} rounded-[10px] shrink-0 overflow-hidden flex items-center justify-center`}
      style={{
        background: 'linear-gradient(145deg, #FFDF51 0%, #3CBF96 100%)',
      }}
      aria-hidden="true"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 16L9.5 10.5L13.5 14.5L20 8"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function buildSmoothPath(coords: { x: number; y: number }[]): string {
  if (coords.length === 0) return '';
  if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;

  let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i];
    const p1 = coords[i + 1];
    const cx = ((p0.x + p1.x) / 2).toFixed(1);
    d += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d;
}

export function MonitorView() {
  const [timeframe, setTimeframe] = useState<TimeframeKey>('7d');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeInfoId, setActiveInfoId] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<TopPostItem | null>(null);
  const [activeMonthIdx, setActiveMonthIdx] = useState<number>(4);

  const summaryMetrics = SUMMARY_DATA[timeframe];
  const topPosts = TOP_POSTS_BY_TIMEFRAME[timeframe];
  const chartPoints = CHART_SERIES[timeframe];

  // SVG Coordinate computation for dual-line smooth wave chart
  const chartGeometry = useMemo(() => {
    const W = 280;
    const H = 148;
    const padL = 8;
    const padR = 8;
    const padT = 12;
    const padB = 12;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const toY = (val: number) => {
      // Y-axis spans 20 to 100
      const clamped = Math.max(20, Math.min(100, val));
      const ratio = (clamped - 20) / 80;
      return padT + plotH * (1 - ratio);
    };

    const postsCoords = chartPoints.map((pt, idx) => ({
      x: padL + (plotW * idx) / (chartPoints.length - 1),
      y: toY(pt.posts),
    }));

    const reachCoords = chartPoints.map((pt, idx) => ({
      x: padL + (plotW * idx) / (chartPoints.length - 1),
      y: toY(pt.reach),
    }));

    const postsLine = buildSmoothPath(postsCoords);
    const reachLine = buildSmoothPath(reachCoords);
    const postsArea = `${postsLine} L ${postsCoords[postsCoords.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${postsCoords[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

    return {
      W,
      H,
      padT,
      plotH,
      postsCoords,
      reachCoords,
      postsLine,
      reachLine,
      postsArea,
    };
  }, [chartPoints]);

  const highlightedPoint = chartPoints[activeMonthIdx] || chartPoints[chartPoints.length - 1];

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* 1. Page Header & Time Filter Row */}
      <div className="px-4 pt-1 pb-2.5">
        <div className="flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-[13px] liquid-glass flex items-center justify-center text-white shrink-0">
            <svg
              className="w-[19px] h-[19px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            >
              <line x1="7" y1="18" x2="7" y2="11" />
              <line x1="12" y1="18" x2="12" y2="6" />
              <line x1="17" y1="18" x2="17" y2="13" />
            </svg>
          </span>
          <h1 className="text-[18.5px] font-semibold tracking-[-0.015em] text-white truncate">
            Performance Monitoring
          </h1>
        </div>

        {/* Timeframe Dropdown Pill ("7 Days v") directly below */}
        <div className="mt-3 relative inline-block">
          <button
            type="button"
            onClick={() => setDropdownOpen((v) => !v)}
            aria-expanded={dropdownOpen}
            className="h-9 px-3.5 rounded-[12px] liquid-glass text-white text-[13.5px] font-medium flex items-center gap-2 cursor-pointer active:scale-95 transition-transform"
          >
            <span>{TIMEFRAME_LABELS[timeframe]}</span>
            <ChevronDown className="w-4 h-4 text-white/90" strokeWidth={2.1} />
          </button>

          {dropdownOpen && (
            <div className="absolute left-0 top-11 z-30 w-36 liquid-glass-modal rounded-[15px] py-1.5 text-[#14181F]">
              {(['7d', '30d', '90d'] as TimeframeKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setTimeframe(key);
                    setDropdownOpen(false);
                  }}
                  className={`w-full px-3.5 py-2 text-left text-[13px] hover:bg-black/5 cursor-pointer ${
                    timeframe === key ? 'font-semibold text-[#FF639B]' : ''
                  }`}
                >
                  {TIMEFRAME_LABELS[key]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Scrollable Insights Feed */}
      <div className="flex-1 min-h-0 overflow-y-auto px-4 pt-1 pb-28 space-y-4">
        {/* Section 1 — "Summary" (Vertical Stack of 4 Metric Cards) */}
        <section
          aria-label="Summary metrics"
          className="liquid-glass-subtle rounded-[24px] p-3.5"
        >
          <h2 className="text-[16px] font-semibold text-[#12161E] mb-3 px-0.5">
            Summary
          </h2>

          <div className="space-y-2.5">
            {summaryMetrics.map((metric) => {
              const infoOpen = activeInfoId === metric.id;
              const isUp = metric.trend === 'up';
              return (
                <article
                  key={metric.id}
                  className="bg-white rounded-[18px] p-3.5 shadow-[0_6px_18px_rgba(18,54,88,0.08)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[13px] font-medium text-[#646B78]">
                        {metric.label}
                      </span>
                      <div className="text-[22px] font-bold text-[#14181F] tabular-nums leading-tight mt-0.5">
                        {metric.value}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveInfoId(infoOpen ? null : metric.id)
                      }
                      aria-label={`About ${metric.label}`}
                      aria-expanded={infoOpen}
                      className="w-7 h-7 rounded-full hover:bg-black/5 flex items-center justify-center text-[#7D8594] cursor-pointer"
                    >
                      <Info className="w-4 h-4" strokeWidth={1.8} />
                    </button>
                  </div>

                  <div className="mt-2.5 flex items-center gap-1.5">
                    {isUp ? (
                      <TrendingUp
                        className="w-4 h-4 text-[#3CBF96]"
                        strokeWidth={2.2}
                      />
                    ) : (
                      <TrendingDown
                        className="w-4 h-4 text-[#FF4040]"
                        strokeWidth={2.2}
                      />
                    )}
                    <span
                      className={`text-[12px] font-semibold tabular-nums ${
                        isUp ? 'text-[#289F7A]' : 'text-[#E13232]'
                      }`}
                    >
                      {metric.delta}
                    </span>
                    <span className="text-[11.5px] text-[#7D8594]">
                      vs prior {TIMEFRAME_LABELS[timeframe].toLowerCase()}
                    </span>
                  </div>

                  {infoOpen && (
                    <p className="mt-2.5 pt-2 border-t border-black/6 text-[12px] text-[#5F6775] leading-relaxed">
                      {metric.info}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 2 — "Top 5 Posts" (2-2-1 Asymmetric Grid) */}
        <section
          aria-label="Top 5 Posts"
          className="liquid-glass-subtle rounded-[24px] p-3.5"
        >
          <h2 className="text-[16px] font-semibold text-[#12161E] mb-3 px-0.5">
            Top 5 Posts
          </h2>

          <div className="grid grid-cols-2 gap-2.5">
            {topPosts.map((post, index) => {
              const isFullWidth = index === 4;
              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className={`${
                    isFullWidth ? 'col-span-2' : ''
                  } bg-white rounded-[16px] p-3 shadow-[0_6px_18px_rgba(18,54,88,0.08)] flex items-center justify-between gap-2.5 text-left hover:shadow-[0_10px_22px_rgba(18,54,88,0.12)] active:scale-[0.99] transition-all cursor-pointer`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 mb-1">
                      <PlatformIcon platform={post.platform} size={14} />
                      <span className="text-[10.5px] font-semibold text-[#6D7482] tabular-nums">
                        #{index + 1}
                      </span>
                    </div>
                    <h3
                      className={`font-semibold text-[#14181F] leading-[1.28] ${
                        isFullWidth
                          ? 'text-[13.5px] line-clamp-2'
                          : 'text-[12.5px] line-clamp-2'
                      }`}
                    >
                      {post.title}
                    </h3>
                    <p className="text-[11px] font-medium text-[#646B78] tabular-nums mt-1 truncate">
                      {post.stats}
                    </p>
                  </div>

                  <PostThumbnail
                    type={post.thumbType}
                    title={post.title}
                    large={isFullWidth}
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 3 — "Metrics" (Smooth Dual-Line Wave Chart) */}
        <section
          aria-label="Metrics chart"
          className="liquid-glass-subtle rounded-[24px] p-3.5"
        >
          <div className="flex items-center justify-between mb-3 px-0.5">
            <h2 className="text-[16px] font-semibold text-[#12161E]">Metrics</h2>
            <span className="text-[12px] font-medium text-[#12161E]/75 tabular-nums">
              {highlightedPoint.month}: {highlightedPoint.posts} posts ·{' '}
              {highlightedPoint.reach}K reach
            </span>
          </div>

          <div className="bg-white rounded-[18px] p-4 shadow-[0_6px_18px_rgba(18,54,88,0.08)]">
            {/* Legend */}
            <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block w-3.5 h-[2.5px] rounded-full bg-[#FF639B]"
                />
                <span className="text-[12px] font-medium text-[#4B5563]">
                  Posts
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block w-3.5 border-t-[2.5px] border-dashed border-[#3CBF96]"
                />
                <span className="text-[12px] font-medium text-[#4B5563]">
                  Reach
                </span>
              </div>
            </div>

            {/* Dual-Line Smooth Area Wave Chart */}
            <div className="flex items-stretch gap-2">
              {/* Y-Axis Labels */}
              <div className="flex flex-col justify-between text-[11px] text-[#7D8594] tabular-nums py-2 shrink-0 select-none">
                <span>100</span>
                <span>80</span>
                <span>60</span>
                <span>40</span>
                <span>20</span>
              </div>

              {/* Plot SVG + X-Axis */}
              <div className="flex-1 min-w-0">
                <svg
                  viewBox={`0 0 ${chartGeometry.W} ${chartGeometry.H}`}
                  className="w-full h-[150px] overflow-visible"
                  role="img"
                  aria-label="Smooth dual-line wave chart comparing Posts and Reach from Jan to Sep"
                >
                  <defs>
                    <linearGradient
                      id="postlyPostsGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#FF639B" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#FF639B" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>

                  {/* Subtle horizontal gridlines */}
                  {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                    const y = chartGeometry.padT + chartGeometry.plotH * t;
                    return (
                      <line
                        key={t}
                        x1={0}
                        y1={y}
                        x2={chartGeometry.W}
                        y2={y}
                        stroke="#EEF2F6"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Soft Pink Area Fill */}
                  <path
                    d={chartGeometry.postsArea}
                    fill="url(#postlyPostsGradient)"
                  />

                  {/* Solid Popping Pink Posts Line */}
                  <path
                    d={chartGeometry.postsLine}
                    fill="none"
                    stroke="#FF639B"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {/* Dashed Vibrant Green Reach Line */}
                  <path
                    d={chartGeometry.reachLine}
                    fill="none"
                    stroke="#3CBF96"
                    strokeWidth="2.5"
                    strokeDasharray="5 4"
                    strokeLinecap="round"
                  />

                  {/* Interactive Month Markers */}
                  {chartGeometry.postsCoords.map((pt, idx) => {
                    const isSelected = idx === activeMonthIdx;
                    const reachPt = chartGeometry.reachCoords[idx];
                    return (
                      <g
                        key={chartPoints[idx].month}
                        onClick={() => setActiveMonthIdx(idx)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 5 : 3}
                          fill="#FF639B"
                          stroke="#ffffff"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx={reachPt.x}
                          cy={reachPt.y}
                          r={isSelected ? 4.5 : 2.5}
                          fill="#3CBF96"
                          stroke="#ffffff"
                          strokeWidth="1.5"
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* X-Axis Labels */}
                <div className="flex items-center justify-between px-1 mt-1">
                  {chartPoints.map((pt, idx) => (
                    <button
                      key={pt.month}
                      type="button"
                      onClick={() => setActiveMonthIdx(idx)}
                      className={`text-[11.5px] px-1.5 py-0.5 rounded-md transition-colors cursor-pointer ${
                        activeMonthIdx === idx
                          ? 'font-semibold text-[#FF639B] bg-[#FF639B]/10'
                          : 'text-[#7D8594] hover:text-[#14181F]'
                      }`}
                    >
                      {pt.month}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Top Post Detail Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B2942]/45 backdrop-blur-xs p-0 sm:p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="w-full max-w-[430px] liquid-glass-modal rounded-t-[28px] sm:rounded-[28px] p-5 text-[#14181F]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <PostThumbnail
                  type={selectedPost.thumbType}
                  title={selectedPost.title}
                  large
                />
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <PlatformIcon platform={selectedPost.platform} size={15} />
                    <span className="text-[12px] font-medium text-[#5F6775]">
                      Top Post Breakdown
                    </span>
                  </div>
                  <h3 className="text-[16px] font-semibold leading-snug">
                    {selectedPost.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Close post details"
              >
                <X className="w-4 h-4 text-[#4B5563]" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="bg-white rounded-[14px] p-3 border border-black/6">
                <span className="text-[11px] text-[#646B78]">Likes</span>
                <div className="text-[17px] font-bold tabular-nums mt-0.5">
                  {selectedPost.likes}
                </div>
              </div>
              <div className="bg-white rounded-[14px] p-3 border border-black/6">
                <span className="text-[11px] text-[#646B78]">Comments</span>
                <div className="text-[17px] font-bold tabular-nums mt-0.5">
                  {selectedPost.comments}
                </div>
              </div>
              <div className="bg-white rounded-[14px] p-3 border border-black/6">
                <span className="text-[11px] text-[#646B78]">Impressions</span>
                <div className="text-[17px] font-bold tabular-nums mt-0.5">
                  {selectedPost.impressions}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
