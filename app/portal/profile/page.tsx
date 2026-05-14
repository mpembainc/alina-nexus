'use client';

import { useState, useEffect } from 'react';
import { User, Mail, Lock, Shield, Loader2, Save, KeyRound, Eye, EyeOff, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import Toast, { ToastType } from '@/components/ui/Toast';

export default function ProfilePage() {
  const [user, setUser] = useState<{ fullName: string, email: string, isAdmin: boolean } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPasswords, setShowPasswords] = useState(false);
  
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' as ToastType });

  // Form states
  const [profileData, setProfileData] = useState({ fullName: '' });
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (res.ok) {
        setUser(data);
        setProfileData({ fullName: data.fullName });
      }
    } catch (error) {
      showToast('Failed to load profile', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const showToast = (message: string, type: ToastType) => {
    setToast({ isVisible: true, message, type });
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: profileData.fullName }),
      });
      if (res.ok) {
        showToast('Profile updated successfully', 'success');
        // Refresh to update layout name
        window.location.reload();
      } else {
        const data = await res.json();
        showToast(data.error || 'Failed to update profile', 'error');
      }
    } catch (error) {
      showToast('Connection error', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showToast('New passwords do not match', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          currentPassword: passwordData.currentPassword, 
          password: passwordData.newPassword 
        }),
      });
      if (res.ok) {
        showToast('Password changed successfully', 'success');
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        const data = await res.json();
        showToast(data.error || 'Failed to update password', 'error');
      }
    } catch (error) {
      showToast('Connection error', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <Loader2 size={40} className="text-secondary animate-spin" />
        <p className="font-hanken text-on-surface-variant tracking-widest uppercase text-xs">Accessing profile data...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <header>
        <h1 className="font-bodoni text-display-sm text-primary">Account Profile</h1>
        <p className="font-hanken text-on-surface-variant">Manage your personal information and security settings.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Profile Sidebar */}
        <div className="space-y-6">
          <div className="bg-surface p-8 rounded-4xl border border-on-surface/5 text-center space-y-4">
            <div className="w-24 h-24 bg-secondary-container text-secondary rounded-full mx-auto flex items-center justify-center text-3xl font-bold border-4 border-white shadow-xl">
              {user?.fullName?.charAt(0)}
            </div>
            <div>
              <h2 className="font-bodoni text-headline-sm">{user?.fullName}</h2>
              <p className="text-xs font-hanken uppercase tracking-[0.2em] text-on-surface-variant opacity-60">
                {user?.isAdmin ? 'Administrator' : 'Staff Member'}
              </p>
            </div>
          </div>
          
          <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10 space-y-4">
            <div className="flex items-center space-x-3 text-primary">
               <Shield size={18} />
               <span className="font-hanken font-bold text-sm tracking-wide">Security Status</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Your account is protected by industry-standard encryption. Ensure your password is complex for maximum security.
            </p>
          </div>

          <button 
            onClick={async () => {
              if (confirm('Are you sure you want to sign out?')) {
                await fetch('/api/auth/logout', { method: 'POST' });
                window.location.href = '/login';
              }
            }}
            className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-2xl border border-error/20 text-error hover:bg-error/5 transition-colors group mt-4"
          >
            <LogOut size={18} className="group-hover:rotate-12 transition-transform" />
            <span className="font-hanken font-bold text-sm tracking-wide">Sign Out of Portal</span>
          </button>
        </div>

        {/* Forms Area */}
        <div className="md:col-span-2 space-y-8">
          {/* General Info */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface p-8 rounded-4xl border border-on-surface/5 shadow-sm space-y-6"
          >
            <div className="flex items-center space-x-3 text-primary mb-4">
               <User size={20} />
               <h3 className="font-bodoni text-headline-sm">Personal Information</h3>
            </div>
            
            <form onSubmit={handleUpdateProfile} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-hanken uppercase tracking-widest text-on-surface-variant ml-1">Email Address (Read-only)</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/30" size={18} />
                  <input 
                    disabled
                    type="email" 
                    value={user?.email}
                    className="w-full pl-12 pr-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 opacity-50 cursor-not-allowed font-hanken"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-hanken uppercase tracking-widest text-on-surface-variant ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/30" size={18} />
                  <input 
                    required
                    type="text" 
                    value={profileData.fullName}
                    onChange={(e) => setProfileData({ fullName: e.target.value })}
                    className="w-full pl-12 pr-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-hanken"
                  />
                </div>
              </div>

              <button 
                disabled={isSubmitting || profileData.fullName === user?.fullName}
                className="bg-primary text-on-primary px-8 py-4 rounded-xl font-hanken font-bold hover:bg-primary-container transition-all shadow-lg active:scale-95 disabled:opacity-30 disabled:active:scale-100 flex items-center justify-center space-x-2"
              >
                {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                <span>Save Changes</span>
              </button>
            </form>
          </motion.section>

          {/* Password Section */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-surface p-8 rounded-4xl border border-on-surface/5 shadow-sm space-y-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3 text-primary">
                 <KeyRound size={20} />
                 <h3 className="font-bodoni text-headline-sm">Security & Password</h3>
              </div>
              <button 
                type="button"
                onClick={() => setShowPasswords(!showPasswords)}
                className="text-on-surface-variant/40 hover:text-secondary transition-colors"
              >
                {showPasswords ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            
            <form onSubmit={handleUpdatePassword} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-hanken uppercase tracking-widest text-on-surface-variant ml-1">Current Password</label>
                <input 
                  required
                  type={showPasswords ? 'text' : 'password'} 
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  className="w-full px-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-hanken"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-hanken uppercase tracking-widest text-on-surface-variant ml-1">New Password</label>
                  <input 
                    required
                    type={showPasswords ? 'text' : 'password'} 
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    className="w-full px-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-hanken"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-hanken uppercase tracking-widest text-on-surface-variant ml-1">Confirm New Password</label>
                  <input 
                    required
                    type={showPasswords ? 'text' : 'password'} 
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    className="w-full px-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-hanken"
                  />
                </div>
              </div>

              <button 
                disabled={isSubmitting || !passwordData.newPassword}
                className="bg-secondary text-on-secondary px-8 py-4 rounded-xl font-hanken font-bold hover:bg-secondary/90 transition-all shadow-lg active:scale-95 disabled:opacity-30 disabled:active:scale-100 flex items-center justify-center space-x-2"
              >
                {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Lock size={18} />}
                <span>Update Security</span>
              </button>
            </form>
          </motion.section>
        </div>
      </div>

      <Toast 
        isVisible={toast.isVisible}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
      />
    </div>
  );
}
