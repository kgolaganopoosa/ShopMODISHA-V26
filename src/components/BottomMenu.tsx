import React from 'react';
import { Bell, Home, Mail, User } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { AppSection } from '../types';

export const BottomMenu: React.FC = () => {
  const { activeSection, setActiveSection, state, currentUser } = usePlatform();

  const unreadNotifs = currentUser
    ? state.notifications.filter((n) => n.userId === currentUser.id && !n.read).length
    : 0;

  const inboxCount = currentUser
    ? state.inbox.filter((m) => m.userId === currentUser.id).length
    : 0;

  const items: { id: AppSection; label: string; icon: React.ReactNode; count?: number }[] = [
    {
      id: 'notifications',
      label: 'Notifications',
      icon: <Bell className="h-5 w-5" />,
      count: unreadNotifs,
    },
    {
      id: 'home',
      label: 'Home',
      icon: <Home className="h-5 w-5" />,
    },
    {
      id: 'inbox',
      label: 'Inbox',
      icon: <Mail className="h-5 w-5" />,
      count: inboxCount,
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: <User className="h-5 w-5" />,
    },
  ];

  const handleNav = (id: AppSection) => {
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Bottom Menu"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-neutral-800 bg-neutral-950/95 text-white backdrop-blur-md pb-safe"
    >
      <div className="mx-auto grid h-16 max-w-3xl grid-cols-4 items-center">
        {items.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                isActive ? 'text-lime-400' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <div className="relative flex items-center justify-center">
                {item.icon}
                {item.count !== undefined && item.count > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-lime-400 px-1 font-mono text-[10px] font-bold text-neutral-950 tabular-nums">
                    {item.count}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-medium tracking-tight">{item.label}</span>
              {isActive && <span className="h-0.5 w-6 rounded-full bg-lime-400" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
