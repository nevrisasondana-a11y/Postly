import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Image as ImageIcon,
  List,
  ListFilter,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { INITIAL_TIME_SLOTS, SUNSET_THUMBNAIL_URL } from '../data/initialData';
import { Platform, ScheduledPost, ScheduleSlot } from '../types';
import { PlatformIcon } from './PlatformIcons';

interface ScheduleViewProps {
  posts: ScheduledPost[];
  onAddPost: (post: Omit<ScheduledPost, 'id' | 'status'>) => void;
  onToggleStatus: (id: string) => void;
  onDeletePost: (id: string) => void;
  onShowToast: (msg: string) => void;
}

type QueueScope = 'queue' | 'sent';
type ScheduleViewMode = 'list' | 'calendar';

const CALENDAR_DAYS = [
  { day: 14, dateLabel: 'Monday, December 14', short: 'Mon' },
  { day: 15, dateLabel: 'Today, December 15', short: 'Tue' },
  { day: 16, dateLabel: 'Tomorrow, December 16', short: 'Wed' },
  { day: 17, dateLabel: 'Thursday, December 17', short: 'Thu' },
  { day: 18, dateLabel: 'Friday, December 18', short: 'Fri' },
  { day: 19, dateLabel: 'Saturday, December 19', short: 'Sat' },
  { day: 20, dateLabel: 'Sunday, December 20', short: 'Sun' },
];

export function ScheduleView({
  posts,
  onAddPost,
  onToggleStatus,
  onDeletePost,
  onShowToast,
}: ScheduleViewProps) {
  const [queueScope, setQueueScope] = useState<QueueScope>('queue');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ScheduleViewMode>('list');
  const [showFilters, setShowFilters] = useState(false);
  const [platformFilter, setPlatformFilter] = useState<Platform | 'all'>('all');
  const [bookmarked, setBookmarked] = useState(false);
  const [showMoreTimes, setShowMoreTimes] = useState(false);
  const [selectedCalDay, setSelectedCalDay] = useState<string>('Today, December 15');

  // Schedule Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftCaption, setDraftCaption] = useState('');
  const [draftDate, setDraftDate] = useState('Today, December 15');
  const [draftTime, setDraftTime] = useState('1:00 PM');
  const [draftPlatforms, setDraftPlatforms] = useState<Platform[]>(['instagram']);
  const [draftThumb, setDraftThumb] = useState(false);

  const queuedPosts = useMemo(
    () => posts.filter((p) => p.status === 'scheduled'),
    [posts]
  );
  const sentPosts = useMemo(
    () => posts.filter((p) => p.status === 'published'),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const base = queueScope === 'queue' ? queuedPosts : sentPosts;
    if (platformFilter === 'all') return base;
    return base.filter((p) => p.platforms.includes(platformFilter));
  }, [queueScope, queuedPosts, sentPosts, platformFilter]);

  const visibleSlots = useMemo(() => {
    const slots = showMoreTimes
      ? INITIAL_TIME_SLOTS
      : INITIAL_TIME_SLOTS.filter((s) => !s.isRecommendedExtra);

    if (platformFilter === 'all') return slots;
    return slots.filter((s) => s.defaultPlatform === platformFilter);
  }, [showMoreTimes, platformFilter]);

  const groupedDates = useMemo(() => {
    const order: string[] = [];
    for (const slot of visibleSlots) {
      if (!order.includes(slot.dateLabel)) order.push(slot.dateLabel);
    }
    return order;
  }, [visibleSlots]);

  // Posts whose date/time aren't already rendered inside the open recommended slots
  const extraQueuedDates = useMemo(() => {
    const slotKeys = new Set(
      visibleSlots.map((s) => `${s.dateLabel}__${s.time}`)
    );
    const unmatched = filteredPosts.filter(
      (p) => !slotKeys.has(`${p.scheduledDate}__${p.scheduledTime}`)
    );
    const map = new Map<string, ScheduledPost[]>();
    for (const p of unmatched) {
      const list = map.get(p.scheduledDate) || [];
      list.push(p);
      map.set(p.scheduledDate, list);
    }
    return Array.from(map.entries());
  }, [filteredPosts, visibleSlots]);

  const openScheduleModal = (slot?: ScheduleSlot) => {
    setDraftTitle('');
    setDraftCaption('');
    setDraftThumb(false);
    if (slot) {
      setDraftDate(slot.dateLabel);
      setDraftTime(slot.time);
      setDraftPlatforms([slot.defaultPlatform]);
    } else {
      setDraftDate(selectedCalDay || 'Today, December 15');
      setDraftTime('1:00 PM');
      setDraftPlatforms(['instagram', 'tiktok']);
    }
    setModalOpen(true);
  };

  const toggleDraftPlatform = (p: Platform) => {
    setDraftPlatforms((prev) => {
      if (prev.includes(p)) {
        return prev.length > 1 ? prev.filter((x) => x !== p) : prev;
      }
      return [...prev, p];
    });
  };

  const handleSaveSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim()) return;
    onAddPost({
      title: draftTitle.trim(),
      caption:
        draftCaption.trim() ||
        'Scheduled via Auto-Scheduling queue for optimal audience reach.',
      scheduledDate: draftDate,
      scheduledTime: draftTime,
      platforms: draftPlatforms,
      thumbnail: draftThumb ? SUNSET_THUMBNAIL_URL : undefined,
    });
    setQueueScope('queue');
    setModalOpen(false);
  };

  const renderDateHeading = (dateLabel: string) => {
    const commaIdx = dateLabel.indexOf(',');
    if (commaIdx === -1) {
      return <h2 className="text-[16px] font-semibold text-white">{dateLabel}</h2>;
    }
    const prefix = dateLabel.slice(0, commaIdx + 1);
    const rest = dateLabel.slice(commaIdx + 1);
    return (
      <h2 className="text-[16px] tracking-[-0.01em] text-white">
        <span className="font-semibold">{prefix}</span>
        <span className="font-normal text-white/95">{rest}</span>
      </h2>
    );
  };

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* 1. Page Header & Quick Action Row */}
      <div className="px-4 pt-1 pb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-10 h-10 rounded-[13px] liquid-glass flex items-center justify-center text-white shrink-0">
            <Calendar className="w-[19px] h-[19px]" strokeWidth={2} />
          </span>
          <h1 className="text-[18.5px] font-semibold tracking-[-0.015em] text-white truncate">
            Auto-Scheduling
          </h1>
          <button
            type="button"
            onClick={() => {
              const next = !bookmarked;
              setBookmarked(next);
              onShowToast(
                next ? 'Schedule queue bookmarked' : 'Removed schedule bookmark'
              );
            }}
            aria-label="Bookmark Auto-Scheduling"
            aria-pressed={bookmarked}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/90 hover:text-white hover:bg-white/15 transition-colors shrink-0 cursor-pointer"
          >
            <Bookmark
              className="w-[17px] h-[17px]"
              strokeWidth={1.9}
              fill={bookmarked ? '#ffffff' : 'none'}
            />
          </button>
        </div>

        <button
          type="button"
          onClick={() => openScheduleModal()}
          aria-label="Schedule new post"
          className="w-10 h-10 rounded-[13px] liquid-glass flex items-center justify-center text-white shrink-0 active:scale-95 transition-transform cursor-pointer"
        >
          <Plus className="w-[20px] h-[20px]" strokeWidth={2.2} />
        </button>
      </div>

      {/* 2. Queue Control & View Switcher Toolbar */}
      <div className="px-4 pb-3 border-b border-white/25 flex items-center justify-between gap-2 relative">
        <div className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen((v) => !v)}
            aria-expanded={dropdownOpen}
            className="flex items-center gap-2 py-1.5 pr-2 text-white cursor-pointer"
          >
            <span className="text-[15px] font-medium">
              {queueScope === 'queue' ? 'Queue' : 'Sent'}
            </span>
            <span className="inline-flex items-center justify-center min-w-[23px] h-[22px] px-2 rounded-full bg-white/30 border border-white/55 text-[12px] font-semibold text-white tabular-nums">
              {queueScope === 'queue' ? queuedPosts.length : sentPosts.length}
            </span>
            <ChevronDown className="w-4 h-4 text-white/90" strokeWidth={2.2} />
          </button>

          {dropdownOpen && (
            <div className="absolute left-0 top-10 z-30 w-44 liquid-glass-modal rounded-[16px] py-1.5 text-[#14181F]">
              <button
                type="button"
                onClick={() => {
                  setQueueScope('queue');
                  setDropdownOpen(false);
                }}
                className={`w-full px-3.5 py-2 text-left text-[13.5px] flex items-center justify-between hover:bg-black/5 cursor-pointer ${
                  queueScope === 'queue' ? 'font-semibold text-[#FF639B]' : ''
                }`}
              >
                <span>Queue</span>
                <span className="tabular-nums text-[12px] text-[#646B78]">
                  {queuedPosts.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setQueueScope('sent');
                  setDropdownOpen(false);
                }}
                className={`w-full px-3.5 py-2 text-left text-[13.5px] flex items-center justify-between hover:bg-black/5 cursor-pointer ${
                  queueScope === 'sent' ? 'font-semibold text-[#3CBF96]' : ''
                }`}
              >
                <span>Sent</span>
                <span className="tabular-nums text-[12px] text-[#646B78]">
                  {sentPosts.length}
                </span>
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            aria-label="Filter scheduled slots by platform"
            aria-pressed={showFilters || platformFilter !== 'all'}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              showFilters || platformFilter !== 'all'
                ? 'liquid-glass-pill-active text-[#FF639B]'
                : 'liquid-glass text-white hover:brightness-105'
            }`}
          >
            <ListFilter className="w-[16px] h-[16px]" strokeWidth={2} />
          </button>

          <div
            className="liquid-glass rounded-full p-0.5 flex items-center gap-0.5"
            role="group"
            aria-label="Schedule view mode"
          >
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              className={`w-9 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'liquid-glass-pill-active text-[#FF639B]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              <List className="w-[16px] h-[16px]" strokeWidth={2.1} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('calendar')}
              aria-label="Calendar view"
              aria-pressed={viewMode === 'calendar'}
              className={`w-9 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                viewMode === 'calendar'
                  ? 'liquid-glass-pill-active text-[#FF639B]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              <Calendar className="w-[16px] h-[16px]" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* Platform Filter Strip */}
      {showFilters && (
        <div className="px-4 pt-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'all', label: 'All Channels' },
              { id: 'instagram', label: 'Instagram' },
              { id: 'linkedin', label: 'LinkedIn' },
              { id: 'tiktok', label: 'TikTok' },
              { id: 'x', label: 'X' },
            ] as { id: Platform | 'all'; label: string }[]
          ).map((f) => {
            const active = platformFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setPlatformFilter(f.id)}
                className={`px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#14181F] shadow-xs'
                    : 'liquid-glass text-white hover:brightness-105'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      )}

      {/* 3. Main Content Area: List View vs Calendar View */}
      {viewMode === 'list' ? (
        <div className="flex-1 min-h-0 overflow-y-auto px-4 pt-4 pb-28 space-y-5">
          {queueScope === 'queue' &&
            groupedDates.map((dateLabel) => {
              const dateSlots = visibleSlots.filter(
                (s) => s.dateLabel === dateLabel
              );
              return (
                <section key={dateLabel} className="space-y-3">
                  {renderDateHeading(dateLabel)}

                  <div className="space-y-3">
                    {dateSlots.map((slot) => {
                      const matchedPosts = filteredPosts.filter(
                        (p) =>
                          p.scheduledDate === slot.dateLabel &&
                          p.scheduledTime === slot.time
                      );

                      return (
                        <div key={slot.id}>
                          <div className="text-[13.5px] font-medium text-white tabular-nums mb-1.5">
                            {slot.time}
                          </div>

                          {matchedPosts.length === 0 ? (
                            <button
                              type="button"
                              onClick={() => openScheduleModal(slot)}
                              className="w-full bg-white hover:bg-white/95 rounded-[15px] px-3.5 py-3 shadow-[0_6px_18px_rgba(18,54,88,0.08)] flex items-center gap-2.5 text-left transition-all active:scale-[0.99] cursor-pointer"
                            >
                              <PlatformIcon
                                platform={slot.defaultPlatform}
                                size={19}
                              />
                              <span className="inline-flex items-center gap-1 text-[14px] font-medium text-[#2A313D]">
                                <Plus className="w-4 h-4 text-[#4B5563]" strokeWidth={2} />
                                New
                              </span>
                            </button>
                          ) : (
                            <div className="space-y-2">
                              {matchedPosts.map((post) => (
                                <article
                                  key={post.id}
                                  className="bg-white rounded-[16px] p-3.5 shadow-[0_6px_18px_rgba(18,54,88,0.08)]"
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="flex items-start gap-2.5 min-w-0">
                                      {post.thumbnail && (
                                        <img
                                          src={post.thumbnail}
                                          alt={post.title}
                                          referrerPolicy="no-referrer"
                                          className="w-11 h-11 rounded-[10px] object-cover shrink-0"
                                        />
                                      )}
                                      <div className="min-w-0">
                                        <h3 className="text-[14px] font-semibold text-[#14181F] leading-snug">
                                          {post.title}
                                        </h3>
                                        <p className="text-[12px] text-[#646B78] mt-0.5 line-clamp-2">
                                          {post.caption}
                                        </p>
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => onDeletePost(post.id)}
                                      aria-label={`Delete ${post.title}`}
                                      className="w-7 h-7 rounded-lg hover:bg-black/5 flex items-center justify-center text-[#9CA3AF] hover:text-[#FF4040] shrink-0 cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                  <div className="mt-2.5 flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                      {post.platforms.map((p) => (
                                        <PlatformIcon key={p} platform={p} size={17} />
                                      ))}
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => onToggleStatus(post.id)}
                                      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#3CBF96] cursor-pointer"
                                    >
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                      Publish Now
                                    </button>
                                  </div>
                                </article>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}

          {/* Centered + More Recommended Times Action Link */}
          {queueScope === 'queue' && (
            <div className="pt-1 pb-1 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  const next = !showMoreTimes;
                  setShowMoreTimes(next);
                  if (next) {
                    onShowToast('Added 3 recommended high-engagement time slots');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[14px] font-medium text-white hover:text-white/85 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" strokeWidth={2.2} />
                <span>
                  {showMoreTimes
                    ? 'Hide Extra Recommended Times'
                    : 'More Recommended Times'}
                </span>
              </button>
            </div>
          )}

          {/* Queued or Sent Posts outside the primary open slots */}
          {extraQueuedDates.map(([dateLabel, dayPosts]) => (
            <section key={dateLabel} className="space-y-3">
              {renderDateHeading(dateLabel)}
              <div className="space-y-2.5">
                {dayPosts.map((post) => (
                  <div key={post.id}>
                    <div className="text-[13.5px] font-medium text-white tabular-nums mb-1.5">
                      {post.scheduledTime}
                    </div>
                    <article className="bg-white rounded-[16px] p-3.5 shadow-[0_6px_18px_rgba(18,54,88,0.08)]">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-3 min-w-0">
                          {post.thumbnail && (
                            <img
                              src={post.thumbnail}
                              alt={post.title}
                              referrerPolicy="no-referrer"
                              className="w-12 h-12 rounded-[10px] object-cover shrink-0"
                            />
                          )}
                          <div className="min-w-0">
                            <h3 className="text-[14px] font-semibold text-[#14181F] leading-snug">
                              {post.title}
                            </h3>
                            <p className="text-[12px] text-[#646B78] mt-0.5 line-clamp-2">
                              {post.caption}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeletePost(post.id)}
                          aria-label={`Remove ${post.title}`}
                          className="w-7 h-7 rounded-lg hover:bg-black/5 flex items-center justify-center text-[#9CA3AF] hover:text-[#FF4040] shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          {post.platforms.map((p) => (
                            <PlatformIcon key={p} platform={p} size={17} />
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleStatus(post.id)}
                          className={`text-[12px] font-semibold cursor-pointer ${
                            post.status === 'published'
                              ? 'text-[#3CBF96]'
                              : 'text-[#FF639B]'
                          }`}
                        >
                          {post.status === 'published' ? 'Published ✓' : 'Publish Now'}
                        </button>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* Calendar View */
        <div className="flex-1 min-h-0 overflow-y-auto px-4 pt-4 pb-28 space-y-4">
          <div className="liquid-glass-subtle rounded-[24px] p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[15.5px] font-semibold text-[#12161E]">
                December 2026
              </h2>
              <span className="text-[12px] font-medium text-[#12161E]/70 tabular-nums">
                Week 51
              </span>
            </div>

            <div className="grid grid-cols-7 gap-1.5 text-center">
              {CALENDAR_DAYS.map((d) => {
                const isSelected = selectedCalDay === d.dateLabel;
                const dayPostCount = posts.filter(
                  (p) => p.scheduledDate === d.dateLabel
                ).length;
                const hasSlots = INITIAL_TIME_SLOTS.some(
                  (s) => s.dateLabel === d.dateLabel
                );

                return (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() => setSelectedCalDay(d.dateLabel)}
                    className={`py-2 rounded-[14px] flex flex-col items-center justify-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#FF639B] text-white shadow-sm'
                        : 'bg-white/65 hover:bg-white text-[#14181F]'
                    }`}
                  >
                    <span
                      className={`text-[10.5px] font-medium ${
                        isSelected ? 'text-white/90' : 'text-[#646B78]'
                      }`}
                    >
                      {d.short}
                    </span>
                    <span className="text-[15px] font-semibold tabular-nums mt-0.5">
                      {d.day}
                    </span>
                    <div className="h-1.5 mt-1 flex items-center gap-0.5">
                      {dayPostCount > 0 && (
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isSelected ? 'bg-white' : 'bg-[#FF639B]'
                          }`}
                        />
                      )}
                      {hasSlots && (
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isSelected ? 'bg-[#FFDF51]' : 'bg-[#3CBF96]'
                          }`}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              {renderDateHeading(selectedCalDay)}
              <button
                type="button"
                onClick={() => openScheduleModal()}
                className="px-3 py-1.5 rounded-[11px] liquid-glass text-white text-[12.5px] font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Slot
              </button>
            </div>

            {/* Posts & Slots for Selected Calendar Day */}
            {posts
              .filter((p) => p.scheduledDate === selectedCalDay)
              .map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-[16px] p-3.5 shadow-[0_6px_18px_rgba(18,54,88,0.08)]"
                >
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-semibold text-[#2E90CF] tabular-nums">
                      {post.scheduledTime}
                    </span>
                    <span
                      className={`font-semibold ${
                        post.status === 'published'
                          ? 'text-[#3CBF96]'
                          : 'text-[#FF639B]'
                      }`}
                    >
                      {post.status === 'published' ? 'Published' : 'Queued'}
                    </span>
                  </div>
                  <h3 className="text-[14px] font-semibold text-[#14181F]">
                    {post.title}
                  </h3>
                  <p className="text-[12px] text-[#646B78] mt-0.5">{post.caption}</p>
                  <div className="mt-2.5 flex items-center gap-1.5">
                    {post.platforms.map((p) => (
                      <PlatformIcon key={p} platform={p} size={17} />
                    ))}
                  </div>
                </article>
              ))}

            {INITIAL_TIME_SLOTS.filter((s) => s.dateLabel === selectedCalDay).map(
              (slot) => {
                const filled = posts.some(
                  (p) =>
                    p.scheduledDate === slot.dateLabel &&
                    p.scheduledTime === slot.time
                );
                if (filled) return null;
                return (
                  <div key={slot.id}>
                    <div className="text-[13px] font-medium text-white tabular-nums mb-1.5">
                      {slot.time}
                    </div>
                    <button
                      type="button"
                      onClick={() => openScheduleModal(slot)}
                      className="w-full bg-white hover:bg-white/95 rounded-[15px] px-3.5 py-3 shadow-[0_6px_18px_rgba(18,54,88,0.08)] flex items-center gap-2.5 text-left cursor-pointer"
                    >
                      <PlatformIcon platform={slot.defaultPlatform} size={19} />
                      <span className="inline-flex items-center gap-1 text-[14px] font-medium text-[#2A313D]">
                        <Plus className="w-4 h-4 text-[#4B5563]" />
                        New
                      </span>
                    </button>
                  </div>
                );
              }
            )}

            {posts.filter((p) => p.scheduledDate === selectedCalDay).length === 0 &&
              INITIAL_TIME_SLOTS.filter((s) => s.dateLabel === selectedCalDay)
                .length === 0 && (
                <div className="liquid-glass-subtle rounded-[20px] p-6 text-center text-[#14181F]">
                  <p className="text-[14px] font-semibold">Open day in calendar</p>
                  <p className="text-[12.5px] text-[#4B5563] mt-1">
                    Tap Add Slot to schedule a post for {selectedCalDay}.
                  </p>
                </div>
              )}
          </section>
        </div>
      )}

      {/* Sleek Liquid Glass Schedule Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B2942]/45 backdrop-blur-xs p-0 sm:p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-[430px] liquid-glass-modal rounded-t-[28px] sm:rounded-[28px] p-5 text-[#14181F] max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-[10px] bg-[#2E90CF]/12 text-[#2E90CF] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </span>
                <h2 className="text-[17px] font-semibold tracking-[-0.015em]">
                  Schedule Post
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center cursor-pointer"
                aria-label="Close schedule modal"
              >
                <X className="w-4 h-4 text-[#4B5563]" />
              </button>
            </div>

            <form onSubmit={handleSaveSchedule} className="space-y-3.5">
              <div>
                <label className="block text-[12px] font-medium text-[#4D5562] mb-1">
                  Post Title
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  placeholder="e.g. Afternoon workflow reel ✨"
                  className="w-full rounded-[14px] bg-white border border-black/10 px-3.5 py-2.5 text-[14px] text-[#14181F] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FF639B]/50"
                />
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#4D5562] mb-1">
                  Caption
                </label>
                <textarea
                  rows={3}
                  value={draftCaption}
                  onChange={(e) => setDraftCaption(e.target.value)}
                  placeholder="Write your post caption, hashtags, or CTA..."
                  className="w-full rounded-[14px] bg-white border border-black/10 px-3.5 py-2.5 text-[13.5px] text-[#14181F] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FF639B]/50 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-medium text-[#4D5562] mb-1">
                    Date
                  </label>
                  <select
                    value={draftDate}
                    onChange={(e) => setDraftDate(e.target.value)}
                    className="w-full rounded-[14px] bg-white border border-black/10 px-3 py-2.5 text-[13px] font-medium text-[#14181F]"
                  >
                    <option value="Today, December 15">Today, December 15</option>
                    <option value="Tomorrow, December 16">Tomorrow, December 16</option>
                    <option value="Thursday, December 17">Thursday, December 17</option>
                    <option value="Friday, December 18">Friday, December 18</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#4D5562] mb-1">
                    Time Slot
                  </label>
                  <select
                    value={draftTime}
                    onChange={(e) => setDraftTime(e.target.value)}
                    className="w-full rounded-[14px] bg-white border border-black/10 px-3 py-2.5 text-[13px] font-medium text-[#14181F] tabular-nums"
                  >
                    <option value="9:00 AM">9:00 AM</option>
                    <option value="10:30 AM">10:30 AM</option>
                    <option value="1:00 PM">1:00 PM</option>
                    <option value="5:00 PM">5:00 PM</option>
                    <option value="6:00 PM">6:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-[12px] font-medium text-[#4D5562] mb-1.5">
                  Publish Channels
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {(['instagram', 'linkedin', 'tiktok', 'x'] as Platform[]).map((p) => {
                    const selected = draftPlatforms.includes(p);
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => toggleDraftPlatform(p)}
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-[12px] border text-[12.5px] font-medium transition-all cursor-pointer ${
                          selected
                            ? 'bg-white border-[#FF639B] text-[#14181F] shadow-xs'
                            : 'bg-white/50 border-black/10 text-[#6B7280]'
                        }`}
                      >
                        <PlatformIcon platform={p} size={16} />
                        <span>
                          {p === 'instagram'
                            ? 'IG'
                            : p === 'linkedin'
                              ? 'LinkedIn'
                              : p === 'tiktok'
                                ? 'TikTok'
                                : 'X'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDraftThumb((v) => !v)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-[14px] border text-[13px] font-medium transition-colors cursor-pointer ${
                  draftThumb
                    ? 'bg-[#FFDF51]/25 border-[#FFDF51] text-[#14181F]'
                    : 'bg-white/70 border-black/10 text-[#4B5563]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-[#2E90CF]" />
                  Attach Sunset Media Cover
                </span>
                <span className="text-[12px] font-semibold text-[#2E90CF]">
                  {draftThumb ? 'Attached' : 'Optional'}
                </span>
              </button>

              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 h-11 rounded-[14px] bg-black/6 hover:bg-black/10 text-[14px] font-medium text-[#374151] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 h-11 rounded-[14px] bg-[#FF639B] hover:bg-[#f2528b] text-[14px] font-semibold text-white shadow-sm cursor-pointer"
                >
                  Add to Queue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
