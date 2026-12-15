import { useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Columns2,
  LayoutGrid,
  Lightbulb,
  MoreHorizontal,
  Plus,
  Rss,
  Sparkles,
  Tag,
  Trash2,
} from 'lucide-react';
import {
  ContentTemplate,
  FeedItem,
  IdeaCard,
  KanbanGroup,
  PlanningSubTab,
  Platform,
  ViewMode,
} from '../types';
import { PlatformIcon } from './PlatformIcons';

interface PlanningViewProps {
  groups: KanbanGroup[];
  ideas: IdeaCard[];
  templates: ContentTemplate[];
  feeds: FeedItem[];
  onOpenNewIdea: (groupId: string, showStarters?: boolean) => void;
  onOpenEditIdea: (idea: IdeaCard) => void;
  onOpenCardActions: (idea: IdeaCard) => void;
  onOpenNewGroup: () => void;
  onDeleteGroup: (groupId: string) => void;
  onUseTemplate: (template: ContentTemplate) => void;
  onSaveFeedToIdeas: (feed: FeedItem) => void;
  onShowToast: (msg: string) => void;
}

export function PlanningView({
  groups,
  ideas,
  templates,
  feeds,
  onOpenNewIdea,
  onOpenEditIdea,
  onOpenCardActions,
  onOpenNewGroup,
  onDeleteGroup,
  onUseTemplate,
  onSaveFeedToIdeas,
  onShowToast,
}: PlanningViewProps) {
  const [subTab, setSubTab] = useState<PlanningSubTab>('ideas');
  const [viewMode, setViewMode] = useState<ViewMode>('board');
  const [showTagFilter, setShowTagFilter] = useState(false);
  const [platformFilter, setPlatformFilter] = useState<Platform | 'all'>('all');
  const [openGroupMenuId, setOpenGroupMenuId] = useState<string | null>(null);

  const boardRef = useRef<HTMLDivElement>(null);

  const filteredIdeas = useMemo(() => {
    if (platformFilter === 'all') return ideas;
    return ideas.filter((item) => item.platforms.includes(platformFilter));
  }, [ideas, platformFilter]);

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* 1. Page Header & Quick Action Row */}
      <div className="px-4 pt-1 pb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() =>
              onShowToast('Tip: Swipe horizontally across Unassigned, To Do, In Progress & Done.')
            }
            aria-label="Content planning tips"
            className="w-10 h-10 rounded-[13px] liquid-glass flex items-center justify-center text-white shrink-0 active:scale-95 transition-transform cursor-pointer"
          >
            <Lightbulb className="w-[19px] h-[19px]" strokeWidth={2} />
          </button>
          <h1 className="text-[18.5px] font-semibold tracking-[-0.015em] text-white truncate">
            Content Planning
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onOpenNewIdea('unassigned', true)}
          aria-label="Create new idea with starters"
          className="h-10 px-3.5 rounded-[14px] liquid-glass flex items-center justify-center gap-2 text-white shrink-0 active:scale-95 transition-transform cursor-pointer"
        >
          <Sparkles className="w-[17px] h-[17px]" strokeWidth={2} />
          <Plus className="w-[18px] h-[18px]" strokeWidth={2.2} />
        </button>
      </div>

      {/* 2. Sub-Navigation Tabs & View Switcher Toolbar */}
      <div className="px-4 pb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-5" role="tablist" aria-label="Planning sections">
          {(
            [
              { id: 'ideas', label: 'Ideas' },
              { id: 'templates', label: 'Templates' },
              { id: 'feeds', label: 'Feeds' },
            ] as { id: PlanningSubTab; label: string }[]
          ).map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(tab.id)}
                className={`relative pb-1.5 pt-1 text-[14px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'font-semibold text-white'
                    : 'font-medium text-white/80 hover:text-white'
                }`}
              >
                {tab.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-[#FF639B] shadow-[0_1px_4px_rgba(255,99,155,0.5)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowTagFilter((prev) => !prev)}
            aria-label="Filter ideas by platform"
            aria-pressed={showTagFilter || platformFilter !== 'all'}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              showTagFilter || platformFilter !== 'all'
                ? 'liquid-glass-pill-active text-[#FF639B]'
                : 'liquid-glass text-white hover:brightness-105'
            }`}
          >
            <Tag className="w-[16px] h-[16px]" strokeWidth={2} />
          </button>

          <div
            className="liquid-glass rounded-full p-0.5 flex items-center gap-0.5"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              onClick={() => {
                setSubTab('ideas');
                setViewMode('board');
              }}
              aria-label="Board view"
              aria-pressed={viewMode === 'board'}
              className={`w-9 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                viewMode === 'board'
                  ? 'liquid-glass-pill-active text-[#FF639B]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              <Columns2 className="w-[16px] h-[16px]" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => {
                setSubTab('ideas');
                setViewMode('grid');
              }}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`w-9 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'liquid-glass-pill-active text-[#FF639B]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-[16px] h-[16px]" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* Optional Platform / Tag Filter Bar */}
      {showTagFilter && subTab === 'ideas' && (
        <div className="px-4 pb-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'all', label: 'All Platforms' },
              { id: 'instagram', label: 'Instagram' },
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

      {/* 3. Main Content Area */}
      {subTab === 'ideas' && viewMode === 'board' && (
        <div
          ref={boardRef}
          className="flex-1 min-h-0 flex items-stretch gap-3.5 overflow-x-auto no-scrollbar px-4 pb-28 snap-x snap-mandatory"
        >
          {groups.map((group) => {
            const groupIdeas = filteredIdeas.filter((item) => item.groupId === group.id);
            const showMenu = openGroupMenuId === group.id;

            return (
              <section
                key={group.id}
                aria-label={`${group.title} column`}
                className="w-[79%] min-w-[288px] max-w-[314px] shrink-0 snap-start flex flex-col liquid-glass-subtle rounded-[24px] p-3.5 self-start min-h-[410px] relative"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between gap-2 mb-3 px-0.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <h2 className="text-[15.5px] font-semibold text-[#12161E] truncate">
                      {group.title}
                    </h2>
                    <span className="inline-flex items-center justify-center min-w-[24px] h-[22px] px-2 rounded-full bg-white/75 text-[#222834] text-[12px] font-semibold tabular-nums shadow-2xs">
                      {groupIdeas.length}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenNewIdea(group.id, false)}
                      aria-label={`Add idea to ${group.title}`}
                      className="w-8 h-8 rounded-full bg-white/45 hover:bg-white/75 flex items-center justify-center text-[#1B222D] transition-colors cursor-pointer"
                    >
                      <Plus className="w-[17px] h-[17px]" strokeWidth={2.2} />
                    </button>

                    {group.id !== 'unassigned' && (
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenGroupMenuId(showMenu ? null : group.id)
                          }
                          aria-label={`${group.title} column options`}
                          className="w-8 h-8 rounded-full hover:bg-white/45 flex items-center justify-center text-[#1B222D] transition-colors cursor-pointer"
                        >
                          <MoreHorizontal className="w-[17px] h-[17px]" />
                        </button>

                        {showMenu && (
                          <div className="absolute right-0 top-9 z-20 w-40 rounded-[14px] bg-white shadow-lg border border-black/8 py-1 text-[13px]">
                            <button
                              type="button"
                              onClick={() => {
                                setOpenGroupMenuId(null);
                                onOpenNewIdea(group.id, false);
                              }}
                              className="w-full text-left px-3 py-2 hover:bg-black/5 flex items-center gap-2 text-[#14181F] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              Add Idea
                            </button>
                            {!group.isDefault && (
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenGroupMenuId(null);
                                  onDeleteGroup(group.id);
                                }}
                                className="w-full text-left px-3 py-2 hover:bg-[#FF4040]/10 flex items-center gap-2 text-[#D92B2B] cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Delete Group
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Column Body */}
                {groupIdeas.length === 0 ? (
                  <div className="flex-1 flex items-center justify-center py-6">
                    <button
                      type="button"
                      onClick={() => onOpenNewIdea(group.id, false)}
                      className="w-full h-[175px] rounded-[20px] liquid-glass flex flex-col items-center justify-center gap-1.5 text-white hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <Plus className="w-6 h-6" strokeWidth={2} />
                      <span className="text-[14px] font-medium">New Idea</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {groupIdeas.map((card) => (
                      <article
                        key={card.id}
                        onClick={() => onOpenEditIdea(card)}
                        className="bg-white rounded-[18px] p-3.5 shadow-[0_6px_18px_rgba(18,54,88,0.08)] cursor-pointer hover:shadow-[0_10px_24px_rgba(18,54,88,0.12)] transition-shadow"
                      >
                        {card.thumbnail ? (
                          <>
                            <div className="flex items-start gap-3">
                              <img
                                src={card.thumbnail}
                                alt={card.title}
                                referrerPolicy="no-referrer"
                                className="w-[82px] h-[82px] rounded-[12px] object-cover shrink-0 bg-[#E6EFF7]"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-1.5">
                                  <h3 className="text-[13.5px] font-semibold leading-[1.28] text-[#14181F]">
                                    {card.title}
                                  </h3>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onOpenCardActions(card);
                                    }}
                                    aria-label={`More actions for ${card.title}`}
                                    className="w-7 h-7 rounded-[9px] bg-[#F4F6F9] hover:bg-[#EAEFF5] border border-[#E5E9F0] flex items-center justify-center text-[#383F4B] shrink-0 cursor-pointer"
                                  >
                                    <MoreHorizontal className="w-4 h-4" />
                                  </button>
                                </div>
                                <p className="text-[12px] leading-[1.38] text-[#666E7C] mt-1 line-clamp-2">
                                  {card.description}
                                </p>
                              </div>
                            </div>
                            <div className="mt-2.5 flex items-center gap-2">
                              <div className="flex items-center gap-1.5">
                                {card.platforms.map((p) => (
                                  <PlatformIcon key={p} platform={p} size={18} />
                                ))}
                              </div>
                              <span
                                aria-hidden="true"
                                className="h-3.5 w-[1px] bg-[#D5DAE2]"
                              />
                              <span className="text-[12px] text-[#6D7482] tabular-nums">
                                {card.timeAgo}
                              </span>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-[14.5px] font-semibold leading-[1.28] text-[#14181F]">
                                {card.title}
                              </h3>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenCardActions(card);
                                }}
                                aria-label={`More actions for ${card.title}`}
                                className="w-8 h-8 rounded-[10px] bg-[#F4F6F9] hover:bg-[#EAEFF5] border border-[#E5E9F0] flex items-center justify-center text-[#383F4B] shrink-0 cursor-pointer"
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-[12.5px] leading-[1.4] text-[#666E7C] mt-1.5 line-clamp-2">
                              {card.description}
                            </p>
                            <div className="mt-3 flex items-center gap-2">
                              <div className="flex items-center gap-1.5">
                                {card.platforms.map((p) => (
                                  <PlatformIcon key={p} platform={p} size={18} />
                                ))}
                              </div>
                              <span
                                aria-hidden="true"
                                className="h-3.5 w-[1px] bg-[#D5DAE2]"
                              />
                              <span className="text-[12px] text-[#6D7482] tabular-nums">
                                {card.timeAgo}
                              </span>
                            </div>
                          </>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </section>
            );
          })}

          {/* + New Group End Column (Matches Images 3-4) */}
          <div className="shrink-0 snap-start pr-2 self-start">
            <button
              type="button"
              onClick={onOpenNewGroup}
              className="h-[54px] px-5 rounded-[18px] liquid-glass flex items-center gap-2 text-white font-semibold text-[14px] whitespace-nowrap hover:brightness-105 active:scale-95 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" strokeWidth={2.3} />
              <span>New Group</span>
            </button>
          </div>
        </div>
      )}

      {/* Grid View (when View Switcher toggles to Grid) */}
      {subTab === 'ideas' && viewMode === 'grid' && (
        <div className="flex-1 min-h-0 overflow-y-auto px-4 pb-28">
          {filteredIdeas.length === 0 ? (
            <div className="liquid-glass-subtle rounded-[24px] p-8 text-center text-white">
              <p className="text-[15px] font-semibold">No matching ideas yet</p>
              <p className="text-[13px] text-white/85 mt-1">
                Tap + New Idea to capture your next post concept.
              </p>
              <button
                type="button"
                onClick={() => onOpenNewIdea('unassigned', true)}
                className="mt-4 px-4 py-2.5 rounded-[14px] liquid-glass text-[13.5px] font-semibold text-white cursor-pointer"
              >
                + New Idea
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {filteredIdeas.map((card) => {
                const groupName =
                  groups.find((g) => g.id === card.groupId)?.title || 'Unassigned';
                return (
                  <article
                    key={card.id}
                    onClick={() => onOpenEditIdea(card)}
                    className="bg-white rounded-[18px] p-3 shadow-[0_6px_18px_rgba(18,54,88,0.08)] flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      {card.thumbnail && (
                        <img
                          src={card.thumbnail}
                          alt={card.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-24 rounded-[12px] object-cover mb-2.5 bg-[#E6EFF7]"
                        />
                      )}
                      <div className="flex items-start justify-between gap-1">
                        <span className="text-[11px] font-medium text-[#2E90CF]">
                          {groupName}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenCardActions(card);
                          }}
                          aria-label={`Actions for ${card.title}`}
                          className="w-6 h-6 rounded-md bg-[#F4F6F9] flex items-center justify-center text-[#383F4B] shrink-0 cursor-pointer"
                        >
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <h3 className="text-[13px] font-semibold leading-snug text-[#14181F] mt-1 line-clamp-2">
                        {card.title}
                      </h3>
                      <p className="text-[11.5px] text-[#666E7C] mt-1 line-clamp-2">
                        {card.description}
                      </p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-black/5 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {card.platforms.map((p) => (
                          <PlatformIcon key={p} platform={p} size={15} />
                        ))}
                      </div>
                      <span className="text-[11px] text-[#6D7482] tabular-nums">
                        {card.timeAgo}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Templates Sub-Tab */}
      {subTab === 'templates' && (
        <div className="flex-1 min-h-0 overflow-y-auto px-4 pb-28 space-y-3">
          {templates.map((tpl) => (
            <article
              key={tpl.id}
              className="bg-white rounded-[20px] p-4 shadow-[0_8px_22px_rgba(18,54,88,0.09)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11.5px] font-medium text-[#2E90CF]">
                    {tpl.category}
                  </span>
                  <h3 className="text-[15px] font-semibold text-[#14181F] mt-0.5">
                    {tpl.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {tpl.platforms.map((p) => (
                    <PlatformIcon key={p} platform={p} size={18} />
                  ))}
                </div>
              </div>
              <p className="text-[12.5px] text-[#5F6775] mt-1.5 leading-relaxed">
                {tpl.description}
              </p>
              <div className="mt-3 rounded-[12px] bg-[#F5F8FB] px-3 py-2 text-[12px] text-[#374151]">
                “{tpl.hookFormula}”
              </div>
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    onUseTemplate(tpl);
                    setSubTab('ideas');
                  }}
                  className="px-4 py-2 rounded-[12px] bg-[#FF639B] hover:bg-[#f2528b] text-white text-[12.5px] font-semibold transition-colors cursor-pointer"
                >
                  Use Template
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Feeds Sub-Tab */}
      {subTab === 'feeds' && (
        <div className="flex-1 min-h-0 overflow-y-auto px-4 pb-28 space-y-3">
          {feeds.map((feed) => (
            <article
              key={feed.id}
              className="bg-white rounded-[20px] p-4 shadow-[0_8px_22px_rgba(18,54,88,0.09)]"
            >
              <div className="flex items-center justify-between text-[12px] text-[#666E7C] mb-1.5">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#2E90CF]">
                  <Rss className="w-3.5 h-3.5" />
                  {feed.source}
                </span>
                <span className="tabular-nums">{feed.timeAgo}</span>
              </div>

              <div className="flex items-start gap-3">
                {feed.thumbnail && (
                  <img
                    src={feed.thumbnail}
                    alt={feed.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-[12px] object-cover shrink-0"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="text-[14.5px] font-semibold text-[#14181F] leading-snug">
                    {feed.title}
                  </h3>
                  <p className="text-[12.5px] text-[#5F6775] mt-1 leading-relaxed">
                    {feed.summary}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {feed.platforms.map((p) => (
                    <PlatformIcon key={p} platform={p} size={17} />
                  ))}
                  <span className="text-[11.5px] text-[#6B7280] ml-1">· {feed.tag}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSaveFeedToIdeas(feed);
                    setSubTab('ideas');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] bg-[#2E90CF]/12 hover:bg-[#2E90CF]/20 text-[#1D6FA5] text-[12.5px] font-semibold transition-colors cursor-pointer"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  Save to Ideas
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
