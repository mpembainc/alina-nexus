export const dynamic = 'force-dynamic';
import Link from 'next/link';
import { Image as ImageIcon, Users, Calendar, ArrowRight } from 'lucide-react';
import prisma from '@/lib/prisma';

export default async function PortalDashboard() {
  const galleryCount = await prisma.galleryImage.count();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-bodoni text-headline-lg text-primary">Dashboard Overview</h1>
        <p className="font-hanken text-on-surface-variant">Welcome back. Here's what's happening with your resources.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Gallery Stat */}
        <div className="bg-surface p-6 rounded-2xl border border-on-surface/5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
              <ImageIcon size={24} />
            </div>
            <span className="text-sm font-bold text-success">+12%</span>
          </div>
          <h3 className="text-3xl font-bodoni text-primary">{galleryCount}</h3>
          <p className="text-sm font-hanken text-on-surface-variant mt-1">Gallery Images</p>
          <Link 
            href="/portal/gallery" 
            className="mt-4 flex items-center text-sm font-bold text-secondary hover:underline group"
          >
            Manage Gallery <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Dummy Stats for future features */}
        <div className="bg-surface p-6 rounded-2xl border border-on-surface/5 shadow-sm opacity-60">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
              <Users size={24} />
            </div>
          </div>
          <h3 className="text-3xl font-bodoni text-primary">24</h3>
          <p className="text-sm font-hanken text-on-surface-variant mt-1">Clients Managed</p>
          <span className="text-[10px] uppercase tracking-widest text-primary/40 block mt-4 italic">Feature Coming Soon</span>
        </div>

        <div className="bg-surface p-6 rounded-2xl border border-on-surface/5 shadow-sm opacity-60">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
              <Calendar size={24} />
            </div>
          </div>
          <h3 className="text-3xl font-bodoni text-primary">8</h3>
          <p className="text-sm font-hanken text-on-surface-variant mt-1">Upcoming Events</p>
          <span className="text-[10px] uppercase tracking-widest text-primary/40 block mt-4 italic">Feature Coming Soon</span>
        </div>
      </div>

      <div className="bg-primary p-8 rounded-3xl text-on-primary flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
        <div className="space-y-2">
          <h2 className="font-bodoni text-headline-md">Need to update your visual journal?</h2>
          <p className="opacity-70 font-hanken">Keep your portfolio fresh with your latest event photography.</p>
        </div>
        <Link 
          href="/portal/gallery" 
          className="bg-secondary px-8 py-3 rounded-full font-hanken font-bold hover:bg-secondary/90 transition-colors"
        >
          Add New Image
        </Link>
      </div>
    </div>
  );
}
