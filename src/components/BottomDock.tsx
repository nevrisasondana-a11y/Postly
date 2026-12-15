import { CalendarClock, ClipboardCheck, Home, PenTool } from 'lucide-react';
import { NavTab } from '../types';

interface BottomDockProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const TABS: { id: NavTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'planning', label: 'Planning' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'monitor', label: 'Monitor' },
  { id: 'evaluate', label: 'Evaluate' },
];

export function BottomDock({ activeTab, onSelectTab }: BottomDockProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="pointer-events-auto mx-3 mb-3 liquid-glass-dock rounded-[30px] p-1.5 grid grid-cols-5 items-center"
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`relative flex flex-col items-center justify-center min-h-[52px] rounded-[24px] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-white cursor-pointer select-none ${
              isActive
                ? 'liquid-glass-dock-active text-[#FF639B]'
                : 'text-[#3C3F44] hover:text-[#111317] active:scale-95'
            }`}
          >
            {tab.id === 'home' && (
              <Home className="w-[21px] h-[21px]" strokeWidth={isActive ? 2.2 : 1.8} />
            )}
            {tab.id === 'planning' && (
              <PenTool
                className="w-[21px] h-[21px] -rotate-45"
                strokeWidth={isActive ? 2.2 : 1.8}
              />
            )}
            {tab.id === 'schedule' && (
              <CalendarClock className="w-[21px] h-[21px]" strokeWidth={isActive ? 2.2 : 1.8} />
            )}
            {tab.id === 'monitor' && (
              <svg
                className="w-[21px] h-[21px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={isActive ? 2.4 : 2}
                strokeLinecap="round"
              >
                <line x1="7" y1="18" x2="7" y2="11" />
                <line x1="12" y1="18" x2="12" y2="6" />
                <line x1="17" y1="18" x2="17" y2="13" />
              </svg>
            )}
            {tab.id === 'evaluate' && (
              <ClipboardCheck className="w-[21px] h-[21px]" strokeWidth={isActive ? 2.2 : 1.8} />
            )}
            <span
              className={`mt-1 text-[10.5px] leading-none tracking-[-0.01em] whitespace-nowrap ${
                isActive ? 'font-semibold text-[#FF639B]' : 'font-medium text-[#3C3F44]'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
