'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Store,
  ShoppingCart,
  MapPin,
  Users,
  Tag,
  Settings,
  LogOut,
  ChevronDown,
  ChevronLeft,
  Package,
} from 'lucide-react';

const menuSections = [
  {
    title: 'MARKETING',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
      { id: 'products', label: 'Products', icon: Package, href: '/products' },
      { id: 'marketplace', label: 'Marketplace', icon: Store, href: '/marketplace' },
      { id: 'orders', label: 'Orders', icon: ShoppingCart, href: '/orders' },
      { id: 'tracking', label: 'Tracking', icon: MapPin, href: '/tracking', hasSubmenu: true },
      { id: 'customers', label: 'Customers', icon: Users, href: '/customers' },
      { id: 'discounts', label: 'Discounts', icon: Tag, href: '/discounts' },
    ],
  },
  {
    title: 'SYSTEM',
    items: [
      { id: 'settings', label: 'Settings', icon: Settings, href: '/settings' },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export default function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      style={{
        backgroundColor: 'var(--card-bg)',
        borderColor: 'var(--card-border)',
      }}
      className={`border-r min-h-screen flex flex-col transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Header */}
      <div 
        style={{ borderColor: 'var(--card-border)' }}
        className="h-14 flex items-center justify-between px-4 border-b"
      >
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div style={{ backgroundColor: 'var(--primary)' }} className="w-6 h-6 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">F</span>
            </div>
            <span style={{ color: 'var(--text-primary)' }} className="text-base font-semibold font-display">Flup</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{ color: 'var(--text-secondary)' }}
          className={`p-1.5 rounded-lg transition-colors ${collapsed ? 'mx-auto' : ''}`}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <ChevronLeft size={18} className={`transition-transform ${collapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        {menuSections.map((section, sectionIndex) => (
          <div key={section.title} className={sectionIndex > 0 ? 'mt-6' : ''}>
            {!collapsed && (
              <p style={{ color: 'var(--text-muted)' }} className="px-3 mb-2 text-xs font-medium tracking-wide">
                {section.title}
              </p>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    title={collapsed ? item.label : undefined}
                    style={{
                      backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                      color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm font-medium ${
                      collapsed ? 'justify-center' : ''
                    }`}
                  >
                    <Icon size={18} />
                    {!collapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {item.hasSubmenu && <ChevronDown size={16} style={{ color: 'var(--text-muted)' }} />}
                      </>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Profile */}
      <div style={{ borderColor: 'var(--card-border)' }} className="border-t p-3">
        {!collapsed ? (
          <>
            <div className="flex items-center gap-3 px-3 py-2">
              <div style={{ backgroundColor: 'var(--section-bg)' }} className="w-9 h-9 rounded-full flex items-center justify-center">
                <span style={{ color: 'var(--text-secondary)' }} className="text-sm font-medium">HN</span>
              </div>
              <div className="flex-1 min-w-0">
                <p style={{ color: 'var(--text-primary)' }} className="text-sm font-medium truncate">Harper Nelson</p>
                <p style={{ color: 'var(--text-muted)' }} className="text-xs truncate">Admin Manager</p>
              </div>
            </div>
            <button 
              style={{ color: 'var(--text-secondary)' }}
              className="w-full flex items-center gap-3 px-3 py-2 mt-1 text-sm font-medium rounded-lg transition-colors"
            >
              <LogOut size={18} />
              <span>Log out</span>
            </button>
          </>
        ) : (
          <button
            style={{ color: 'var(--text-secondary)' }}
            className="w-full flex justify-center p-2 rounded-lg transition-colors"
            title="Log out"
          >
            <LogOut size={18} />
          </button>
        )}
      </div>
    </aside>
  );
}
