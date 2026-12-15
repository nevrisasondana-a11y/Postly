import { useEffect, useState } from 'react';
import { Bell, Check, X } from 'lucide-react';
import { BottomDock } from './components/BottomDock';
import {
  CardActionsModal,
  IdeaEditorModal,
  NewGroupModal,
} from './components/IdeaModals';
import {
  EvaluateView,
  HomeView,
} from './components/OtherTabs';
import { MonitorView } from './components/MonitorView';
import { ScheduleView } from './components/ScheduleView';
import { PlanningView } from './components/PlanningView';
import { PostlyLogo } from './components/PostlyLogo';
import {
  CREATOR_AVATAR_URL,
  INITIAL_FEEDS,
  INITIAL_GROUPS,
  INITIAL_IDEAS,
  INITIAL_SCHEDULED,
  INITIAL_TEMPLATES,
} from './data/initialData';
import {
  ContentTemplate,
  FeedItem,
  IdeaCard,
  KanbanGroup,
  NavTab,
  Platform,
  ScheduledPost,
} from './types';

const STORAGE_KEYS = {
  groups: 'postly_groups_v1',
  ideas: 'postly_ideas_v1',
  scheduled: 'postly_scheduled_v2',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  // Default active view upon initial page load is strictly 'planning' ("Content Planning")
  const [activeTab, setActiveTab] = useState<NavTab>('planning');

  const [groups, setGroups] = useState<KanbanGroup[]>(() =>
    loadFromStorage(STORAGE_KEYS.groups, INITIAL_GROUPS)
  );
  const [ideas, setIdeas] = useState<IdeaCard[]>(() =>
    loadFromStorage(STORAGE_KEYS.ideas, INITIAL_IDEAS)
  );
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>(() =>
    loadFromStorage(STORAGE_KEYS.scheduled, INITIAL_SCHEDULED)
  );

  // Modals & sheets state
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorGroupId, setEditorGroupId] = useState('unassigned');
  const [editorShowStarters, setEditorShowStarters] = useState(false);
  const [editingIdea, setEditingIdea] = useState<IdeaCard | null>(null);
  const [actionsIdea, setActionsIdea] = useState<IdeaCard | null>(null);
  const [newGroupOpen, setNewGroupOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.groups, JSON.stringify(groups));
    } catch {
      // Ignore storage quota issues
    }
  }, [groups]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ideas, JSON.stringify(ideas));
    } catch {
      // Ignore storage quota issues
    }
  }, [ideas]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.scheduled, JSON.stringify(scheduledPosts));
    } catch {
      // Ignore storage quota issues
    }
  }, [scheduledPosts]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handleOpenNewIdea = (groupId: string, showStarters = false) => {
    setEditingIdea(null);
    setEditorGroupId(groupId);
    setEditorShowStarters(showStarters);
    setEditorOpen(true);
  };

  const handleOpenEditIdea = (idea: IdeaCard) => {
    setEditingIdea(idea);
    setEditorGroupId(idea.groupId);
    setEditorShowStarters(false);
    setEditorOpen(true);
  };

  const handleSaveIdea = (data: {
    id?: string;
    groupId: string;
    title: string;
    description: string;
    platforms: Platform[];
    thumbnail?: string;
    tag?: string;
  }) => {
    if (data.id) {
      setIdeas((prev) =>
        prev.map((item) =>
          item.id === data.id
            ? {
                ...item,
                groupId: data.groupId,
                title: data.title,
                description: data.description,
                platforms: data.platforms,
                thumbnail: data.thumbnail,
                tag: data.tag,
                timeAgo: 'Just now',
              }
            : item
        )
      );
      showToast('Idea updated');
    } else {
      const newIdea: IdeaCard = {
        id: `idea-${Date.now()}`,
        groupId: data.groupId,
        title: data.title,
        description: data.description,
        platforms: data.platforms,
        thumbnail: data.thumbnail,
        tag: data.tag,
        timeAgo: 'Just now',
        createdAt: Date.now(),
      };
      setIdeas((prev) => [newIdea, ...prev]);
      showToast('Idea saved to board');
    }
  };

  const handleMoveGroup = (ideaId: string, groupId: string) => {
    setIdeas((prev) =>
      prev.map((item) => (item.id === ideaId ? { ...item, groupId } : item))
    );
    const groupTitle = groups.find((g) => g.id === groupId)?.title || 'group';
    showToast(`Moved to ${groupTitle}`);
  };

  const handleDeleteIdea = (ideaId: string) => {
    setIdeas((prev) => prev.filter((item) => item.id !== ideaId));
    showToast('Idea removed');
  };

  const handleConvertToSchedule = (idea: IdeaCard) => {
    const newPost: ScheduledPost = {
      id: `sched-${Date.now()}`,
      title: idea.title,
      caption: idea.description,
      platforms: idea.platforms,
      scheduledDate: 'Today, December 15',
      scheduledTime: '1:00 PM',
      status: 'scheduled',
      thumbnail: idea.thumbnail,
    };
    setScheduledPosts((prev) => [newPost, ...prev]);
    setIdeas((prev) =>
      prev.map((item) =>
        item.id === idea.id ? { ...item, groupId: 'done' } : item
      )
    );
    showToast('Converted to Auto-Scheduling Queue & moved to Done');
  };

  const handleCreateGroup = (title: string) => {
    const id = `grp-${Date.now()}`;
    setGroups((prev) => [...prev, { id, title, isDefault: false }]);
    showToast(`Added "${title}" group`);
  };

  const handleDeleteGroup = (groupId: string) => {
    setIdeas((prev) =>
      prev.map((item) =>
        item.groupId === groupId ? { ...item, groupId: 'unassigned' } : item
      )
    );
    setGroups((prev) => prev.filter((g) => g.id !== groupId));
    showToast('Group removed (ideas moved to Unassigned)');
  };

  const handleUseTemplate = (template: ContentTemplate) => {
    const newIdea: IdeaCard = {
      id: `idea-${Date.now()}`,
      groupId: 'todo',
      title: template.title,
      description: `${template.hookFormula} — ${template.description}`,
      platforms: template.platforms,
      timeAgo: 'Just now',
      tag: template.category,
      createdAt: Date.now(),
    };
    setIdeas((prev) => [newIdea, ...prev]);
    showToast('Template added to To Do');
  };

  const handleSaveFeedToIdeas = (feed: FeedItem) => {
    const newIdea: IdeaCard = {
      id: `idea-${Date.now()}`,
      groupId: 'unassigned',
      title: feed.title,
      description: feed.summary,
      platforms: feed.platforms,
      thumbnail: feed.thumbnail,
      timeAgo: 'Just now',
      tag: feed.tag,
      createdAt: Date.now(),
    };
    setIdeas((prev) => [newIdea, ...prev]);
    showToast('Inspiration saved to Unassigned');
  };

  const handleAddScheduledPost = (post: Omit<ScheduledPost, 'id' | 'status'>) => {
    setScheduledPosts((prev) => [
      { ...post, id: `sched-${Date.now()}`, status: 'scheduled' },
      ...prev,
    ]);
    showToast('Post added to schedule');
  };

  const handleToggleScheduledStatus = (id: string) => {
    setScheduledPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === 'scheduled' ? 'published' : 'scheduled' }
          : p
      )
    );
  };

  const handleDeleteScheduledPost = (id: string) => {
    setScheduledPosts((prev) => prev.filter((p) => p.id !== id));
    showToast('Removed from schedule');
  };

  return (
    <div className="min-h-[100dvh] w-full md:postly-desktop-ambient md:flex md:items-center md:justify-center md:py-5">
      {/* Responsive Mobile-First Shell: Full-bleed <768px, centered 430px shell >=768px */}
      <div className="relative w-full h-[100dvh] md:h-[min(860px,calc(100dvh-2.5rem))] md:max-w-[430px] postly-gradient-bg md:rounded-[38px] md:shadow-[0_28px_80px_rgba(14,48,82,0.34)] md:border md:border-white/55 overflow-hidden flex flex-col">
        {/* Top Brand Header: Exact Image 1 Logo (left) + Profile Avatar with Pink Badge (right) */}
        <header className="px-4 pt-4 pb-2 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('planning')}
            aria-label="POSTLY — Go to Content Planning"
            className="text-left focus-visible:outline-2 focus-visible:outline-white rounded-xl cursor-pointer"
          >
            <PostlyLogo />
          </button>

          <button
            type="button"
            onClick={() => {
              setProfileOpen(true);
              setHasUnreadNotifications(false);
            }}
            aria-label="Open profile and notifications"
            className="relative w-[48px] h-[48px] rounded-full p-[2.5px] liquid-glass shrink-0 cursor-pointer active:scale-95 transition-transform"
          >
            <img
              src={CREATOR_AVATAR_URL}
              alt="Creator profile"
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover bg-white/40"
            />
            {hasUnreadNotifications && (
              <span
                aria-label="Unread notifications"
                className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#FF639B] border-[2px] border-white shadow-xs"
              />
            )}
          </button>
        </header>

        {/* Active Tab View */}
        <main className="flex-1 min-h-0 flex flex-col">
          {activeTab === 'planning' && (
            <PlanningView
              groups={groups}
              ideas={ideas}
              templates={INITIAL_TEMPLATES}
              feeds={INITIAL_FEEDS}
              onOpenNewIdea={handleOpenNewIdea}
              onOpenEditIdea={handleOpenEditIdea}
              onOpenCardActions={setActionsIdea}
              onOpenNewGroup={() => setNewGroupOpen(true)}
              onDeleteGroup={handleDeleteGroup}
              onUseTemplate={handleUseTemplate}
              onSaveFeedToIdeas={handleSaveFeedToIdeas}
              onShowToast={showToast}
            />
          )}

          {activeTab === 'home' && (
            <HomeView
              ideas={ideas}
              scheduledPosts={scheduledPosts}
              onNavigate={setActiveTab}
              onOpenQuickIdea={() => {
                setActiveTab('planning');
                handleOpenNewIdea('unassigned', true);
              }}
            />
          )}

          {activeTab === 'schedule' && (
            <ScheduleView
              posts={scheduledPosts}
              onAddPost={handleAddScheduledPost}
              onToggleStatus={handleToggleScheduledStatus}
              onDeletePost={handleDeleteScheduledPost}
              onShowToast={showToast}
            />
          )}

          {activeTab === 'monitor' && <MonitorView />}

          {activeTab === 'evaluate' && <EvaluateView />}
        </main>

        {/* Toast Feedback */}
        {toast && (
          <div className="pointer-events-none absolute bottom-[88px] left-4 right-4 z-40 flex justify-center">
            <div className="px-4 py-2 rounded-full bg-[#14181F]/88 backdrop-blur-md text-white text-[12.5px] font-medium shadow-lg flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#3CBF96]" />
              <span>{toast}</span>
            </div>
          </div>
        )}

        {/* Fixed 5-Tab Liquid Glass Bottom Navigation Dock */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30">
          <BottomDock activeTab={activeTab} onSelectTab={setActiveTab} />
        </div>
      </div>

      {/* Modals */}
      <IdeaEditorModal
        isOpen={editorOpen}
        onClose={() => setEditorOpen(false)}
        groups={groups}
        initialGroupId={editorGroupId}
        editingIdea={editingIdea}
        showStarters={editorShowStarters}
        onSave={handleSaveIdea}
      />

      <CardActionsModal
        idea={actionsIdea}
        groups={groups}
        onClose={() => setActionsIdea(null)}
        onEdit={handleOpenEditIdea}
        onMoveGroup={handleMoveGroup}
        onConvertToSchedule={handleConvertToSchedule}
        onDelete={handleDeleteIdea}
      />

      <NewGroupModal
        isOpen={newGroupOpen}
        onClose={() => setNewGroupOpen(false)}
        onCreateGroup={handleCreateGroup}
      />

      {/* Profile & Notifications Modal */}
      {profileOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B2942]/45 backdrop-blur-xs p-0 sm:p-4"
          onClick={() => setProfileOpen(false)}
        >
          <div
            className="w-full max-w-[430px] liquid-glass-modal rounded-t-[28px] sm:rounded-[28px] p-5 text-[#14181F]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <img
                  src={CREATOR_AVATAR_URL}
                  alt="Creator profile"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-xs"
                />
                <div>
                  <h2 className="text-[16px] font-semibold">Indhira Studio</h2>
                  <p className="text-[12.5px] text-[#5F6775]">postly.app/indhira</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center cursor-pointer"
                aria-label="Close profile"
              >
                <X className="w-4 h-4 text-[#4B5563]" />
              </button>
            </div>

            <div className="rounded-[18px] bg-white p-3.5 border border-black/6 space-y-2.5">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#14181F]">
                <Bell className="w-4 h-4 text-[#FF639B]" />
                <span>Recent Updates</span>
              </div>
              <p className="text-[12.5px] text-[#5F6775]">
                • 2 new comments waiting in Social Monitor.
              </p>
              <p className="text-[12.5px] text-[#5F6775]">
                • Evening Instagram & TikTok carousel queued for 06:00 PM.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
