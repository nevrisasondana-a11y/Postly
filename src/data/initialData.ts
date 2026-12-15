import {
  ContentTemplate,
  FeedItem,
  IdeaCard,
  KanbanGroup,
  MonitorItem,
  ScheduledPost,
  ScheduleSlot,
} from '../types';

export const CREATOR_AVATAR_URL = '/src/assets/images/creator_avatar_1797305002062.jpg';
export const SUNSET_THUMBNAIL_URL = '/src/assets/images/sunset_inspiration_thumb_1797305002364.jpg';

export const INITIAL_GROUPS: KanbanGroup[] = [
  { id: 'unassigned', title: 'Unassigned', isDefault: true },
  { id: 'todo', title: 'To Do', isDefault: true },
  { id: 'in_progress', title: 'In Progress', isDefault: true },
  { id: 'done', title: 'Done', isDefault: true },
];

export const INITIAL_IDEAS: IdeaCard[] = [
  {
    id: 'idea-1',
    groupId: 'unassigned',
    title: 'This is a place to plan ✍️ your content',
    description: 'Save your ideas before converting them into posts. Brainstorm, plan...',
    platforms: ['instagram', 'tiktok', 'x'],
    timeAgo: '2h ago',
    tag: 'Strategy',
    createdAt: Date.now() - 2 * 3600 * 1000,
  },
  {
    id: 'idea-2',
    groupId: 'unassigned',
    title: 'Save inspirations you find online with one click 🤩',
    description: 'Collect ideas from around the web and turn them into...',
    platforms: ['instagram', 'tiktok', 'x'],
    timeAgo: '1d ago',
    thumbnail: SUNSET_THUMBNAIL_URL,
    tag: 'Inspiration',
    createdAt: Date.now() - 24 * 3600 * 1000,
  },
];

export const INITIAL_TEMPLATES: ContentTemplate[] = [
  {
    id: 'tpl-1',
    title: '3-Step Educational Carousel',
    description: 'Hook slide with bold promise, 3 actionable takeaways, and save-worthy summary CTA.',
    category: 'Carousel',
    platforms: ['instagram', 'tiktok'],
    hookFormula: 'Stop doing [common mistake]. Try these 3 shifts instead:',
  },
  {
    id: 'tpl-2',
    title: 'Behind-the-Scenes Day Sprint',
    description: 'Quick 25-second vertical story showing workspace prep, creative process, and final launch.',
    category: 'Short Video',
    platforms: ['tiktok', 'instagram'],
    hookFormula: 'A real 60-second look at how we prep a launch from scratch.',
  },
  {
    id: 'tpl-3',
    title: 'Contrarian Take Thread',
    description: 'Crisp opinion opener followed by 4 evidence-backed points and an open community question.',
    category: 'Text Thread',
    platforms: ['x'],
    hookFormula: 'Unpopular opinion: Consistency beats virality every single quarter. Here is why:',
  },
  {
    id: 'tpl-4',
    title: 'Weekly Inspiration Roundup',
    description: 'Curate 3 visual references or tools you discovered this week with short creator notes.',
    category: 'Curation',
    platforms: ['instagram', 'x'],
    hookFormula: '3 creative sparks from this week worth bookmarking before Monday.',
  },
];

export const INITIAL_FEEDS: FeedItem[] = [
  {
    id: 'feed-1',
    source: 'Creator Weekly',
    title: 'Golden hour aesthetic carousels see 2.4x higher saves this month',
    summary: 'Warm horizon tones paired with 6-word serif or clean sans hooks are outperforming dense text graphics.',
    timeAgo: '3h ago',
    platforms: ['instagram', 'tiktok'],
    thumbnail: SUNSET_THUMBNAIL_URL,
    tag: 'Visual Trends',
  },
  {
    id: 'feed-2',
    source: 'Social Pulse',
    title: 'Short vertical tutorials under 28s hold 71% completion rate',
    summary: 'Front-load the finished result in the first 1.8 seconds before walking through your 3 editing steps.',
    timeAgo: '6h ago',
    platforms: ['tiktok', 'instagram'],
    tag: 'Video Format',
  },
  {
    id: 'feed-3',
    source: 'Editorial Dispatch',
    title: 'Interactive question prompts drive 3x more replies on X',
    summary: 'Ending a post with a binary or preference question boosts early conversation velocity.',
    timeAgo: '1d ago',
    platforms: ['x'],
    tag: 'Engagement',
  },
];

export const INITIAL_TIME_SLOTS: ScheduleSlot[] = [
  {
    id: 'slot-dec15-1pm',
    dateLabel: 'Today, December 15',
    dateShort: 'Dec 15',
    time: '1:00 PM',
    defaultPlatform: 'instagram',
  },
  {
    id: 'slot-dec15-5pm',
    dateLabel: 'Today, December 15',
    dateShort: 'Dec 15',
    time: '5:00 PM',
    defaultPlatform: 'linkedin',
  },
  {
    id: 'slot-dec16-9am',
    dateLabel: 'Tomorrow, December 16',
    dateShort: 'Dec 16',
    time: '9:00 AM',
    defaultPlatform: 'instagram',
  },
  {
    id: 'slot-dec16-1pm',
    dateLabel: 'Tomorrow, December 16',
    dateShort: 'Dec 16',
    time: '1:00 PM',
    defaultPlatform: 'tiktok',
  },
  {
    id: 'slot-dec16-5pm',
    dateLabel: 'Tomorrow, December 16',
    dateShort: 'Dec 16',
    time: '5:00 PM',
    defaultPlatform: 'linkedin',
    isRecommendedExtra: true,
  },
  {
    id: 'slot-dec17-10am',
    dateLabel: 'Thursday, December 17',
    dateShort: 'Dec 17',
    time: '10:30 AM',
    defaultPlatform: 'instagram',
    isRecommendedExtra: true,
  },
  {
    id: 'slot-dec17-6pm',
    dateLabel: 'Thursday, December 17',
    dateShort: 'Dec 17',
    time: '6:00 PM',
    defaultPlatform: 'tiktok',
    isRecommendedExtra: true,
  },
];

export const INITIAL_SCHEDULED: ScheduledPost[] = [
  {
    id: 'sched-1',
    title: 'Morning Creative Reset — Carousel',
    caption: 'Five tiny habits that keep our weekly content calendar calm and on schedule.',
    platforms: ['instagram', 'tiktok'],
    scheduledDate: 'Thursday, December 17',
    scheduledTime: '10:00 AM',
    status: 'scheduled',
    thumbnail: SUNSET_THUMBNAIL_URL,
  },
  {
    id: 'sched-2',
    title: 'Behind the Brand Palette Thread',
    caption: 'Why we paired ocean blue clarity with warm sunshine highlights across our Q4 drop.',
    platforms: ['linkedin', 'x'],
    scheduledDate: 'Friday, December 18',
    scheduledTime: '02:00 PM',
    status: 'scheduled',
  },
  {
    id: 'sched-3',
    title: '15-Second Desk Setup Tour',
    caption: 'Clean light, zero clutter, ready to batch-film three weeks of reels.',
    platforms: ['tiktok', 'instagram'],
    scheduledDate: 'Monday, December 14',
    scheduledTime: '04:15 PM',
    status: 'published',
  },
];

export const INITIAL_MONITOR: MonitorItem[] = [
  {
    id: 'mon-1',
    author: 'Maya Lin',
    handle: '@mayalin.studio',
    platform: 'instagram',
    message: 'Love the color story on this post! What preset did you use for the sunset slide?',
    postTitle: 'Morning Creative Reset',
    timeAgo: '14m ago',
    resolved: false,
    priority: 'high',
  },
  {
    id: 'mon-2',
    author: 'Devon Brooks',
    handle: '@devoncreates',
    platform: 'tiktok',
    message: 'Need a part 2 on how you batch plan your Monday hooks!',
    postTitle: '15-Second Desk Setup Tour',
    timeAgo: '1h ago',
    resolved: false,
  },
  {
    id: 'mon-3',
    author: 'Nadia Patel',
    handle: '@nadiapatel',
    platform: 'x',
    message: 'Bookmarking this workflow for our brand team sync tomorrow morning.',
    postTitle: 'Behind the Brand Palette Thread',
    timeAgo: '3h ago',
    resolved: true,
  },
];

export const IDEA_STARTERS = [
  {
    title: '3 tools that cut my content planning time in half',
    description: 'Walk through your capture, outline, and batch-scheduling flow in 3 crisp slides.',
    platforms: ['instagram', 'tiktok'] as ('instagram' | 'tiktok' | 'x')[],
    tag: 'Workflow',
  },
  {
    title: 'What I wish I knew before starting a creator calendar',
    description: 'Share 4 honest lessons about batching ideas before picking posting times.',
    platforms: ['x', 'instagram'] as ('instagram' | 'tiktok' | 'x')[],
    tag: 'Storytelling',
  },
  {
    title: 'Golden hour photo dump + mini creative note 🌅',
    description: 'Pair warm sunset aesthetics with a short reflection on staying consistent.',
    platforms: ['instagram', 'tiktok', 'x'] as ('instagram' | 'tiktok' | 'x')[],
    tag: 'Inspiration',
    useSunsetThumb: true,
  },
];
