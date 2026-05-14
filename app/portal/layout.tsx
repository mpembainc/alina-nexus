'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LayoutDashboard, Image as ImageIcon, Settings, LogOut, Menu, Users } from 'lucide-react';
import ConfirmDialog from '@/components/ui/ConfirmDialog';

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/login';
    } catch (error) {
      console.error('Logout failed:', error);
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-container-low flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-primary text-on-primary shrink-0 flex flex-col">
        <div className="p-8 border-b border-on-primary/10">
          <h2 className="font-bodoni text-headline-md text-secondary-fixed">Alina Portal</h2>
          <p className="text-xs font-hanken uppercase tracking-widest opacity-50 mt-1">Resource Manager</p>
        </div>
        
        <nav className="grow p-4 space-y-2">
          <Link 
            href="/portal" 
            className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-on-primary/10 transition-all duration-300 group"
          >
            <div className="w-8 h-8 rounded-lg bg-on-primary/5 flex items-center justify-center group-hover:bg-secondary-fixed group-hover:text-primary transition-colors">
              <LayoutDashboard size={18} className="transition-transform group-hover:scale-110" />
            </div>
            <span className="font-hanken font-semibold text-sm tracking-wide">Dashboard</span>
          </Link>
          
          <Link 
            href="/portal/gallery" 
            className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-on-primary/10 transition-all duration-300 group"
          >
            <div className="w-8 h-8 rounded-lg bg-on-primary/5 flex items-center justify-center group-hover:bg-secondary-fixed group-hover:text-primary transition-colors">
              <ImageIcon size={18} className="transition-transform group-hover:scale-110" />
            </div>
            <span className="font-hanken font-semibold text-sm tracking-wide">Gallery Images</span>
          </Link>

          <Link 
            href="/portal/users" 
            className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-on-primary/10 transition-all duration-300 group"
          >
            <div className="w-8 h-8 rounded-lg bg-on-primary/5 flex items-center justify-center group-hover:bg-secondary-fixed group-hover:text-primary transition-colors">
              <Users size={18} className="transition-transform group-hover:scale-110" />
            </div>
            <span className="font-hanken font-semibold text-sm tracking-wide">User Management</span>
          </Link>

          <div className="pt-6 pb-2 px-4">
            <span className="text-[10px] font-hanken uppercase tracking-[0.3em] opacity-30">System Configuration</span>
          </div>

          <Link 
            href="/portal/settings" 
            className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-on-primary/10 transition-all duration-300 group"
          >
            <div className="w-8 h-8 rounded-lg bg-on-primary/5 flex items-center justify-center group-hover:bg-secondary-fixed group-hover:text-primary transition-colors">
              <Settings size={18} className="transition-transform group-hover:scale-110" />
            </div>
            <span className="font-hanken font-semibold text-sm tracking-wide">Settings</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-on-primary/10 mt-auto">
          <button 
            onClick={() => setShowLogoutConfirm(true)}
            className="flex items-center space-x-3 px-4 py-3 w-full rounded-xl hover:bg-on-primary/10 transition-all duration-300 group"
          >
            <div className="w-8 h-8 rounded-lg bg-on-primary/5 flex items-center justify-center group-hover:bg-error/20 group-hover:text-error-fixed transition-colors">
              <LogOut size={18} className="transition-transform group-hover:rotate-12" />
            </div>
            <span className="font-hanken font-semibold text-sm tracking-wide">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="grow flex flex-col">
        <header className="h-16 bg-surface border-b border-on-surface/5 flex items-center justify-between px-8">
          <div className="flex items-center space-x-4 md:hidden">
             <Menu size={24} />
          </div>
          <div className="grow"></div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-bold">Admin User</p>
              <p className="text-[10px] uppercase tracking-wider opacity-50">Administrator</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-secondary font-bold">
              A
            </div>
          </div>
        </header>
        
        <div className="p-8 overflow-y-auto">
          {children}
        </div>
      </main>

      <ConfirmDialog 
        isOpen={showLogoutConfirm}
        isLoading={isLoggingOut}
        title="Sign Out"
        message="Are you sure you want to sign out of the administrative portal?"
        confirmLabel="Sign Out"
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutConfirm(false)}
      />
    </div>
  );
}
