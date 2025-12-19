'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Bell, Search, User, LogOut, X, Settings, Moon, Sun } from 'lucide-react';

const notifications = [
  { id: 1, title: 'New order received', message: 'Order #2628 has been placed', time: '5 min ago', unread: true },
  { id: 2, title: 'Low stock alert', message: 'Product SKU 24HFCC269 is running low', time: '1 hour ago', unread: true },
  { id: 3, title: 'Payment received', message: 'Payment of ₹12,500 confirmed', time: '3 hours ago', unread: false },
];

export default function Navbar() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfile(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    router.push('/login');
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const unreadCount = notifications.filter(n => n.unread).length;
  const isDark = theme === 'dark';

  return (
    <header className="h-14 flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center">
        <div className="relative">
          <Search style={{ color: 'var(--text-muted)' }} className="absolute left-0 top-1/2 transform -translate-y-1/2" size={18} />
          <input
            type="text"
            placeholder="Search..."
            style={{ color: 'var(--text-primary)' }}
            className="pl-7 pr-4 py-2 bg-transparent text-sm placeholder-gray-400 focus:outline-none w-64"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        {/* Dark Mode Toggle */}
        {mounted && (
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg transition-colors hover:bg-[var(--section-bg)]"
            style={{ color: 'var(--text-secondary)' }}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        )}

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
            className="p-2 relative"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#DC2626] rounded-full text-white text-[10px] flex items-center justify-center font-medium">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div 
              style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
              className="absolute right-0 top-12 w-80 rounded-xl border z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
            >
              <div style={{ backgroundColor: 'var(--section-bg)', borderColor: 'var(--card-border)' }} className="flex items-center justify-between px-4 py-3 border-b">
                <h3 style={{ color: 'var(--text-primary)' }} className="font-semibold text-sm font-display">Notifications</h3>
                <button onClick={() => setShowNotifications(false)} style={{ color: 'var(--text-muted)' }} className="p-1">
                  <X size={14} />
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    style={{ 
                      borderColor: 'var(--card-border)',
                      backgroundColor: notif.unread ? 'rgba(37, 99, 235, 0.05)' : 'transparent'
                    }}
                    className="px-4 py-3 border-b last:border-0 cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      {notif.unread && <span className="w-2 h-2 bg-[#2563EB] rounded-full mt-1.5 shrink-0"></span>}
                      <div className={notif.unread ? '' : 'ml-5'}>
                        <p style={{ color: 'var(--text-primary)' }} className="text-sm font-medium">{notif.title}</p>
                        <p style={{ color: 'var(--text-secondary)' }} className="text-xs mt-0.5">{notif.message}</p>
                        <p style={{ color: 'var(--text-muted)' }} className="text-xs mt-1">{notif.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ backgroundColor: 'var(--section-bg)', borderColor: 'var(--card-border)' }} className="px-4 py-2.5 border-t">
                <button style={{ color: 'var(--primary)' }} className="text-xs w-full text-center font-medium">View all notifications</button>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
            className="flex items-center gap-3 py-1.5"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-[#2563EB] to-[#1E40AF] rounded-full flex items-center justify-center text-white">
              <User size={16} />
            </div>
            <div className="text-sm text-left hidden sm:block">
              <p style={{ color: 'var(--text-primary)' }} className="font-medium text-xs">Admin</p>
              <p style={{ color: 'var(--text-muted)' }} className="text-[10px]">admin@company.com</p>
            </div>
          </button>

          {showProfile && (
            <div 
              style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
              className="absolute right-0 top-12 w-52 rounded-xl border z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
            >
              <div style={{ backgroundColor: 'var(--section-bg)', borderColor: 'var(--card-border)' }} className="px-4 py-3 border-b">
                <p style={{ color: 'var(--text-primary)' }} className="font-medium text-sm font-display">Admin User</p>
                <p style={{ color: 'var(--text-muted)' }} className="text-xs">admin@company.com</p>
              </div>
              <div className="py-1">
                <button style={{ color: 'var(--text-secondary)' }} className="w-full px-4 py-2.5 flex items-center gap-3 text-sm">
                  <Settings size={16} />
                  Settings
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2.5 flex items-center gap-3 text-sm text-[#DC2626]"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
