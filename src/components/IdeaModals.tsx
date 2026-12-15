import React, { useEffect, useState } from 'react';
import {
  ArrowRightLeft,
  CalendarPlus,
  Image as ImageIcon,
  Pencil,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { IDEA_STARTERS, SUNSET_THUMBNAIL_URL } from '../data/initialData';
import { IdeaCard, KanbanGroup, Platform } from '../types';
import { PlatformIcon } from './PlatformIcons';

interface IdeaEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  groups: KanbanGroup[];
  initialGroupId: string;
  editingIdea: IdeaCard | null;
  showStarters?: boolean;
  onSave: (data: {
    id?: string;
    groupId: string;
    title: string;
    description: string;
    platforms: Platform[];
    thumbnail?: string;
    tag?: string;
  }) => void;
}

export function IdeaEditorModal({
  isOpen,
  onClose,
  groups,
  initialGroupId,
  editingIdea,
  showStarters = false,
  onSave,
}: IdeaEditorModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [groupId, setGroupId] = useState(initialGroupId);
  const [platforms, setPlatforms] = useState<Platform[]>(['instagram', 'tiktok', 'x']);
  const [includeThumb, setIncludeThumb] = useState(false);
  const [tag, setTag] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingIdea) {
      setTitle(editingIdea.title);
      setDescription(editingIdea.description);
      setGroupId(editingIdea.groupId);
      setPlatforms(editingIdea.platforms);
      setIncludeThumb(Boolean(editingIdea.thumbnail));
      setTag(editingIdea.tag || '');
    } else {
      setTitle('');
      setDescription('');
      setGroupId(initialGroupId || groups[0]?.id || 'unassigned');
      setPlatforms(['instagram', 'tiktok', 'x']);
      setIncludeThumb(false);
      setTag('');
    }
  }, [isOpen, editingIdea, initialGroupId, groups]);

  if (!isOpen) return null;

  const togglePlatform = (p: Platform) => {
    setPlatforms((prev) => {
      if (prev.includes(p)) {
        return prev.length > 1 ? prev.filter((item) => item !== p) : prev;
      }
      return [...prev, p];
    });
  };

  const applyStarter = (starter: (typeof IDEA_STARTERS)[number]) => {
    setTitle(starter.title);
    setDescription(starter.description);
    setPlatforms(starter.platforms);
    setTag(starter.tag);
    setIncludeThumb(Boolean(starter.useSunsetThumb));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: editingIdea?.id,
      groupId,
      title: title.trim(),
      description: description.trim() || 'Draft content idea ready to refine and schedule.',
      platforms,
      thumbnail: includeThumb ? SUNSET_THUMBNAIL_URL : undefined,
      tag: tag.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B2942]/45 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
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
              {editingIdea ? 'Edit Content Idea' : 'New Content Idea'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 text-[#4B5563]" />
          </button>
        </div>

        {!editingIdea && showStarters && (
          <div className="mb-4">
            <p className="text-[12px] font-medium text-[#5A6270] mb-2">
              Quick idea starters
            </p>
            <div className="flex flex-col gap-1.5">
              {IDEA_STARTERS.map((starter) => (
                <button
                  key={starter.title}
                  type="button"
                  onClick={() => applyStarter(starter)}
                  className="text-left px-3 py-2 rounded-[14px] bg-white/80 hover:bg-white border border-black/8 transition-colors text-[12.5px] font-medium text-[#1D2430] cursor-pointer"
                >
                  {starter.title}
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[12px] font-medium text-[#4D5562] mb-1">
              Idea Headline
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Behind-the-scenes launch checklist ✨"
              className="w-full rounded-[14px] bg-white border border-black/10 px-3.5 py-2.5 text-[14px] text-[#14181F] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FF639B]/50"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-[#4D5562] mb-1">
              Notes & Hook
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Capture your angle, visual cue, or call to action..."
              className="w-full rounded-[14px] bg-white border border-black/10 px-3.5 py-2.5 text-[13.5px] text-[#14181F] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FF639B]/50 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] font-medium text-[#4D5562] mb-1">
                Column Group
              </label>
              <select
                value={groupId}
                onChange={(e) => setGroupId(e.target.value)}
                className="w-full rounded-[14px] bg-white border border-black/10 px-3 py-2.5 text-[13px] font-medium text-[#14181F] focus:outline-none focus:ring-2 focus:ring-[#FF639B]/50"
              >
                {groups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-medium text-[#4D5562] mb-1">
                Topic Tag
              </label>
              <input
                type="text"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="Strategy, Reel..."
                className="w-full rounded-[14px] bg-white border border-black/10 px-3 py-2.5 text-[13px] text-[#14181F] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FF639B]/50"
              />
            </div>
          </div>

          <div>
            <span className="block text-[12px] font-medium text-[#4D5562] mb-1.5">
              Target Platforms
            </span>
            <div className="flex items-center gap-2">
              {(['instagram', 'tiktok', 'x'] as Platform[]).map((p) => {
                const selected = platforms.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => togglePlatform(p)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-[12px] border text-[12.5px] font-medium transition-all cursor-pointer ${
                      selected
                        ? 'bg-white border-[#FF639B] text-[#14181F] shadow-xs'
                        : 'bg-white/50 border-black/10 text-[#6B7280]'
                    }`}
                  >
                    <PlatformIcon platform={p} size={16} />
                    <span>{p === 'instagram' ? 'IG' : p === 'tiktok' ? 'TikTok' : 'X'}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIncludeThumb((v) => !v)}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-[14px] border text-[13px] font-medium transition-colors cursor-pointer ${
              includeThumb
                ? 'bg-[#FFDF51]/25 border-[#FFDF51] text-[#14181F]'
                : 'bg-white/70 border-black/10 text-[#4B5563]'
            }`}
          >
            <span className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-[#2E90CF]" />
              Attach Inspiration Cover
            </span>
            <span className="text-[12px] font-semibold text-[#2E90CF]">
              {includeThumb ? 'Attached' : 'Optional'}
            </span>
          </button>

          <div className="flex items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 rounded-[14px] bg-black/6 hover:bg-black/10 text-[14px] font-medium text-[#374151] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 h-11 rounded-[14px] bg-[#FF639B] hover:bg-[#f2528b] text-[14px] font-semibold text-white shadow-sm transition-colors cursor-pointer"
            >
              {editingIdea ? 'Save Changes' : 'Save Idea'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface CardActionsModalProps {
  idea: IdeaCard | null;
  groups: KanbanGroup[];
  onClose: () => void;
  onEdit: (idea: IdeaCard) => void;
  onMoveGroup: (ideaId: string, groupId: string) => void;
  onConvertToSchedule: (idea: IdeaCard) => void;
  onDelete: (ideaId: string) => void;
}

export function CardActionsModal({
  idea,
  groups,
  onClose,
  onEdit,
  onMoveGroup,
  onConvertToSchedule,
  onDelete,
}: CardActionsModalProps) {
  if (!idea) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B2942]/45 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] liquid-glass-modal rounded-t-[28px] sm:rounded-[28px] p-5 text-[#14181F]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-[16px] font-semibold leading-snug">{idea.title}</h3>
            <p className="text-[12.5px] text-[#5F6775] mt-1 line-clamp-2">
              {idea.description}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Close actions"
          >
            <X className="w-4 h-4 text-[#4B5563]" />
          </button>
        </div>

        <div className="mb-4">
          <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#5A6270] mb-2">
            <ArrowRightLeft className="w-3.5 h-3.5" />
            <span>Move to group</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {groups.map((g) => {
              const current = idea.groupId === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    onMoveGroup(idea.id, g.id);
                    onClose();
                  }}
                  className={`px-3 py-1.5 rounded-[11px] text-[12.5px] font-medium transition-colors cursor-pointer ${
                    current
                      ? 'bg-[#FF639B] text-white'
                      : 'bg-white border border-black/10 text-[#1F2937] hover:bg-black/5'
                  }`}
                >
                  {g.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onEdit(idea);
            }}
            className="w-full h-11 px-4 rounded-[14px] bg-white border border-black/8 hover:bg-black/3 flex items-center gap-3 text-[13.5px] font-medium text-[#14181F] cursor-pointer"
          >
            <Pencil className="w-4 h-4 text-[#2E90CF]" />
            Edit Idea Details
          </button>

          <button
            type="button"
            onClick={() => {
              onConvertToSchedule(idea);
              onClose();
            }}
            className="w-full h-11 px-4 rounded-[14px] bg-[#3CBF96]/14 hover:bg-[#3CBF96]/22 flex items-center gap-3 text-[13.5px] font-semibold text-[#187A5B] cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4 text-[#3CBF96]" />
            Convert to Scheduled Post
          </button>

          <button
            type="button"
            onClick={() => {
              onDelete(idea.id);
              onClose();
            }}
            className="w-full h-11 px-4 rounded-[14px] bg-[#FF4040]/10 hover:bg-[#FF4040]/18 flex items-center gap-3 text-[13.5px] font-medium text-[#D92B2B] cursor-pointer"
          >
            <Trash2 className="w-4 h-4 text-[#FF4040]" />
            Delete Idea
          </button>
        </div>
      </div>
    </div>
  );
}

interface NewGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateGroup: (title: string) => void;
}

export function NewGroupModal({ isOpen, onClose, onCreateGroup }: NewGroupModalProps) {
  const [title, setTitle] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onCreateGroup(title.trim());
    setTitle('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B2942]/45 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] liquid-glass-modal rounded-t-[28px] sm:rounded-[28px] p-5 text-[#14181F]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[17px] font-semibold">Create New Group</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4 text-[#4B5563]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            required
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Ready for Review, Sponsored..."
            className="w-full rounded-[14px] bg-white border border-black/10 px-3.5 py-2.5 text-[14px] text-[#14181F] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FF639B]/50"
          />
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 rounded-[14px] bg-black/6 hover:bg-black/10 text-[14px] font-medium text-[#374151] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 h-11 rounded-[14px] bg-[#FF639B] hover:bg-[#f2528b] text-[14px] font-semibold text-white cursor-pointer"
            >
              Add Group
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
