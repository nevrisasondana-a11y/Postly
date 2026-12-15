export type NavTab = 'home' | 'planning' | 'schedule' | 'monitor' | 'evaluate';

export type PlanningSubTab = 'ideas' | 'templates' | 'feeds';

export type ViewMode = 'board' | 'grid';

export type Platform = 'instagram' | 'tiktok' | 'x' | 'linkedin';

export interface ScheduleSlot {
  id: string;
  dateLabel: string;
  dateShort: string;
  time: string;
  defaultPlatform: Platform;
  isRecommendedExtra?: boolean;
}

export interface IdeaCard {
  id: string;
  groupId: string;
  title: string;
  description: string;
  platforms: Platform[];
  timeAgo: string;
  thumbnail?: string;
  tag?: string;
  createdAt: number;
}

export interface KanbanGroup {
  id: string;
  title: string;
  isDefault?: boolean;
}

export interface ContentTemplate {
  id: string;
  title: string;
  description: string;
  category: string;
  platforms: Platform[];
  hookFormula: string;
}

export interface FeedItem {
  id: string;
  source: string;
  title: string;
  summary: string;
  timeAgo: string;
  platforms: Platform[];
  thumbnail?: string;
  tag: string;
}

export interface ScheduledPost {
  id: string;
  title: string;
  caption: string;
  platforms: Platform[];
  scheduledDate: string;
  scheduledTime: string;
  status: 'scheduled' | 'published';
  thumbnail?: string;
}

export interface MonitorItem {
  id: string;
  author: string;
  handle: string;
  platform: Platform;
  message: string;
  postTitle: string;
  timeAgo: string;
  resolved: boolean;
  priority?: 'high' | 'normal';
}
