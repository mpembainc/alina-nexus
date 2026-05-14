'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Mail, Lock, Loader2, ArrowRight, Eye, EyeOff } from 'lucide-react';
import Toast, { ToastType } from '@/components/ui/Toast';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' as ToastType });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setToast({ isVisible: true, message: 'Authentication successful', type: 'success' });
        setTimeout(() => {
          router.push('/portal');
          router.refresh();
        }, 1000);
      } else {
        setToast({ isVisible: true, message: data.error || 'Invalid credentials', type: 'error' });
      }
    } catch (error) {
      setToast({ isVisible: true, message: 'An unexpected error occurred', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-surface p-8 md:p-12 rounded-[2.5rem] border border-on-surface/5 shadow-2xl space-y-10">
          <header className="text-center space-y-3">
            <div className="w-16 h-16 bg-primary text-on-primary rounded-2xl mx-auto flex items-center justify-center shadow-lg mb-6">
              <Lock size={32} />
            </div>
            <h1 className="font-bodoni text-display-sm text-primary">Portal Login</h1>
            <p className="font-hanken text-on-surface-variant text-sm tracking-wide">
              Secure access for Alina Event administrators
            </p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-hanken uppercase tracking-[0.2em] text-on-surface-variant ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/30 group-focus-within:text-secondary transition-colors" size={18} />
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-12 pr-6 py-4 rounded-2xl bg-surface-container-low border border-on-surface/5 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-hanken"
                  placeholder="admin@alina.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-hanken uppercase tracking-[0.2em] text-on-surface-variant ml-1">Secure Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/30 group-focus-within:text-secondary transition-colors" size={18} />
                <input 
                  required
                  type={showPassword ? 'text' : 'password'} 
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-12 pr-12 py-4 rounded-2xl bg-surface-container-low border border-on-surface/5 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-hanken"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/30 hover:text-secondary transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button 
              disabled={isLoading}
              className="w-full bg-primary text-on-primary py-5 rounded-2xl font-hanken font-bold hover:bg-primary-container transition-all shadow-xl active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center space-x-3 group overflow-hidden relative"
            >
              {isLoading ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <>
                  <span>Sign In to Portal</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <footer className="text-center pt-4">
             <p className="text-[10px] text-on-surface-variant/40 uppercase tracking-widest leading-loose">
               Confidential System &bull; Authorized Use Only<br/>
               &copy; 2026 Alina Event Management
             </p>
          </footer>
        </div>
      </motion.div>

      <Toast 
        isVisible={toast.isVisible}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
      />
    </div>
  );
}
