'use client';

import { useState, useEffect } from 'react';
import { Plus, User, Mail, Shield, ShieldCheck, Trash2, X, Loader2, UserPlus, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Toast, { ToastType } from '@/components/ui/Toast';
import ConfirmDialog from '@/components/ui/ConfirmDialog';

interface UserData {
  id: string;
  fullName: string;
  email: string;
  isAdmin: boolean;
  createdAt: string;
}

export default function UserManagement() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Toast state
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' as ToastType });
  
  // Confirm Dialog state
  const [confirmDialog, setConfirmDialog] = useState({ isOpen: false, userId: '', isLoading: false });

  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    isAdmin: false,
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/users');
      const data = await res.json();
      if (res.ok) setUsers(data);
    } catch (error) {
      showToast('Failed to load users', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const showToast = (message: string, type: ToastType) => {
    setToast({ isVisible: true, message, type });
  };

  const handleOpenModal = () => {
    setFormData({ fullName: '', email: '', password: '', confirmPassword: '', isAdmin: false });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          isAdmin: formData.isAdmin,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        showToast('User registered successfully', 'success');
        setIsModalOpen(false);
        fetchUsers();
      } else {
        showToast(data.error || 'Failed to register user', 'error');
      }
    } catch (error) {
      showToast('An unexpected error occurred', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openDeleteConfirm = (id: string) => {
    setConfirmDialog({ isOpen: true, userId: id, isLoading: false });
  };

  const handleDelete = async () => {
    setConfirmDialog(prev => ({ ...prev, isLoading: true }));
    try {
      const res = await fetch(`/api/users/${confirmDialog.userId}`, { method: 'DELETE' });
      if (res.ok) {
        showToast('User deleted successfully', 'success');
        fetchUsers();
      } else {
        showToast('Failed to delete user', 'error');
      }
    } catch (error) {
      showToast('Error connecting to server', 'error');
    } finally {
      setConfirmDialog({ isOpen: false, userId: '', isLoading: false });
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="font-bodoni text-headline-lg text-primary">User Management</h1>
          <p className="font-hanken text-on-surface-variant">Control system access and administrative privileges.</p>
        </div>
        <button 
          onClick={handleOpenModal}
          className="bg-primary text-on-primary px-6 py-3 rounded-full font-hanken font-bold flex items-center space-x-2 hover:bg-primary/90 transition-all shadow-lg hover:scale-105 active:scale-95"
        >
          <UserPlus size={20} />
          <span>Register New User</span>
        </button>
      </header>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 size={40} className="text-secondary animate-spin" />
          <p className="font-hanken text-on-surface-variant">Syncing user database...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {users.map((user) => (
            <motion.div 
              key={user.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-surface p-6 rounded-2xl border border-on-surface/5 flex items-center justify-between group hover:shadow-md transition-all"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${user.isAdmin ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                  {user.isAdmin ? <ShieldCheck size={24} /> : <User size={24} />}
                </div>
                <div>
                  <h3 className="font-hanken font-bold text-primary flex items-center space-x-2">
                    <span>{user.fullName}</span>
                    {user.isAdmin && <span className="text-[10px] bg-secondary/10 text-secondary px-2 py-0.5 rounded-full uppercase tracking-widest">Admin</span>}
                  </h3>
                  <p className="text-sm text-on-surface-variant flex items-center space-x-2">
                    <Mail size={12} />
                    <span>{user.email}</span>
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                 <div className="text-right hidden md:block">
                   <p className="text-[10px] uppercase tracking-widest text-on-surface-variant opacity-50">Joined On</p>
                   <p className="text-sm font-hanken">{new Date(user.createdAt).toLocaleDateString()}</p>
                 </div>
                 <button 
                  onClick={() => openDeleteConfirm(user.id)}
                  className="p-3 text-error/40 hover:text-error hover:bg-error/5 rounded-full transition-all group-hover:opacity-100"
                 >
                   <Trash2 size={20} />
                 </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Registration Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-surface rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8 md:p-12 space-y-8">
                <header className="flex items-center justify-between">
                  <h2 className="font-bodoni text-headline-md text-primary">Register Account</h2>
                  <button onClick={() => setIsModalOpen(false)} className="text-on-surface-variant hover:text-primary transition-colors">
                    <X size={24} />
                  </button>
                </header>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-hanken uppercase tracking-widest text-on-surface-variant">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40" size={18} />
                      <input 
                        required
                        type="text" 
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full pl-12 pr-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-hanken uppercase tracking-widest text-on-surface-variant">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40" size={18} />
                      <input 
                        required
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-12 pr-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-2">
                    <label className="text-xs font-hanken uppercase tracking-widest text-on-surface-variant">Password</label>
                    <div className="relative">
                      <input 
                        required
                        type={showPassword ? 'text' : 'password'} 
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="w-full px-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/40 hover:text-secondary"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-2">
                    <label className="text-xs font-hanken uppercase tracking-widest text-on-surface-variant">Confirm Password</label>
                    <input 
                      required
                      type={showPassword ? 'text' : 'password'} 
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="w-full px-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all"
                    />
                  </div>

                  {/* Admin Switch */}
                  <div className="md:col-span-2 flex items-center justify-between p-4 bg-surface-container-low rounded-2xl border border-on-surface/5">
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${formData.isAdmin ? 'bg-secondary text-on-secondary' : 'bg-on-surface/5 text-on-surface-variant/40'}`}>
                        <Shield size={20} />
                      </div>
                      <div>
                        <p className="font-hanken font-bold text-sm">Administrative Access</p>
                        <p className="text-[10px] text-on-surface-variant opacity-60 uppercase tracking-widest">Full system control</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={formData.isAdmin}
                        onChange={(e) => setFormData({ ...formData, isAdmin: e.target.checked })}
                        className="sr-only peer" 
                      />
                      <div className="w-11 h-6 bg-on-surface/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
                    </label>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    className="md:col-span-2 bg-primary text-on-primary py-4 rounded-xl font-hanken font-bold hover:bg-primary/90 transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center space-x-2"
                  >
                    {isSubmitting && <Loader2 size={20} className="animate-spin" />}
                    <span>Create Account</span>
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Components */}
      <Toast 
        isVisible={toast.isVisible}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
      />

      <ConfirmDialog 
        isOpen={confirmDialog.isOpen}
        isLoading={confirmDialog.isLoading}
        title="Delete User"
        message="Are you sure you want to delete this user? This action cannot be undone and will revoke all system access for this account."
        onConfirm={handleDelete}
        onCancel={() => setConfirmDialog(prev => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
