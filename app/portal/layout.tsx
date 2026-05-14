import Link from 'next/link';
import { LayoutDashboard, Image as ImageIcon, Settings, LogOut, Menu, Users } from 'lucide-react';

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-surface-container-low flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-primary text-on-primary flex-shrink-0 flex flex-col">
        <div className="p-8 border-b border-on-primary/10">
          <h2 className="font-bodoni text-headline-md text-secondary-fixed">Alina Portal</h2>
          <p className="text-xs font-hanken uppercase tracking-widest opacity-50 mt-1">Resource Manager</p>
        </div>
        
        <nav className="flex-grow p-4 space-y-2">
          <Link 
            href="/portal" 
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-on-primary/10 transition-colors group"
          >
            <LayoutDashboard size={20} className="text-secondary-fixed group-hover:scale-110 transition-transform" />
            <span className="font-hanken font-medium">Dashboard</span>
          </Link>
          
          <Link 
            href="/portal/gallery" 
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-on-primary/10 transition-colors group"
          >
            <ImageIcon size={20} className="text-secondary-fixed group-hover:scale-110 transition-transform" />
            <span className="font-hanken font-medium">Gallery Images</span>
          </Link>

          <Link 
            href="/portal/users" 
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-on-primary/10 transition-colors group"
          >
            <Users size={20} className="text-secondary-fixed group-hover:scale-110 transition-transform" />
            <span className="font-hanken font-medium">User Management</span>
          </Link>

          <div className="pt-4 pb-2 px-4">
            <span className="text-[10px] font-hanken uppercase tracking-[0.2em] opacity-40">System</span>
          </div>

          <Link 
            href="/portal/settings" 
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-on-primary/10 transition-colors group"
          >
            <Settings size={20} className="text-secondary-fixed group-hover:scale-110 transition-transform" />
            <span className="font-hanken font-medium">Settings</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-on-primary/10">
          <button className="flex items-center space-x-3 px-4 py-3 w-full rounded-lg hover:bg-error/10 hover:text-error-fixed transition-colors group">
            <LogOut size={20} className="opacity-50 group-hover:opacity-100" />
            <span className="font-hanken font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        <header className="h-16 bg-surface border-b border-on-surface/5 flex items-center justify-between px-8">
          <div className="flex items-center space-x-4 md:hidden">
             <Menu size={24} />
          </div>
          <div className="flex-grow"></div>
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
    </div>
  );
}
