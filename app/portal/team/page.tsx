'use client';

import { useState, useEffect } from 'react';
import { UserPlus, Edit2, Trash2, Loader2, Save, X, Image as ImageIcon } from 'lucide-react';
import Toast, { ToastType } from '@/components/ui/Toast';
import ConfirmDialog from '@/components/ui/ConfirmDialog';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string | null;
  order: number;
}

export default function TeamManagement() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    bio: '',
    imageUrl: '',
    order: 0,
  });

  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' as ToastType });
  const [confirmDelete, setConfirmDelete] = useState<{ isOpen: boolean; id: string | null }>({
    isOpen: false,
    id: null,
  });

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await fetch('/api/team');
      const data = await res.json();
      if (res.ok && Array.isArray(data)) {
        setMembers(data);
      } else {
        setMembers([]);
        showToast(data.error || 'Failed to load team members', 'error');
      }
    } catch (error) {
      setMembers([]);
      showToast('Failed to load team members', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const showToast = (message: string, type: ToastType) => {
    setToast({ isVisible: true, message, type });
  };

  const resetForm = () => {
    setFormData({ name: '', role: '', bio: '', imageUrl: '', order: 0 });
    setIsEditing(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const url = '/api/team';
      const method = isEditing ? 'PUT' : 'POST';
      const body = isEditing ? { ...formData, id: isEditing } : formData;

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        showToast(isEditing ? 'Member updated' : 'Member added', 'success');
        resetForm();
        fetchMembers();
      } else {
        showToast('Operation failed', 'error');
      }
    } catch (error) {
      showToast('Connection error', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (member: TeamMember) => {
    setIsEditing(member.id);
    setFormData({
      name: member.name,
      role: member.role,
      bio: member.bio,
      imageUrl: member.imageUrl || '',
      order: member.order,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async () => {
    if (!confirmDelete.id) return;
    setIsSubmitting(true);

    try {
      const res = await fetch(`/api/team?id=${confirmDelete.id}`, { method: 'DELETE' });
      if (res.ok) {
        showToast('Member removed', 'success');
        fetchMembers();
      } else {
        showToast('Delete failed', 'error');
      }
    } catch (error) {
      showToast('Connection error', 'error');
    } finally {
      setIsSubmitting(false);
      setConfirmDelete({ isOpen: false, id: null });
    }
  };

  return (
    <div className="space-y-12 pb-20">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="font-bodoni text-display-sm text-primary">Team Management</h1>
          <p className="font-hanken text-on-surface-variant">Curate the faces behind Alina Luxury Events.</p>
        </div>
      </header>

      {/* Form Section */}
      <section className="bg-surface p-8 rounded-4xl border border-on-surface/5 shadow-sm max-w-3xl">
        <div className="flex items-center space-x-3 text-primary mb-8">
          <UserPlus size={24} />
          <h2 className="font-bodoni text-headline-sm">
            {isEditing ? 'Edit Team Member' : 'Add New Member'}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-hanken uppercase tracking-widest text-on-surface-variant ml-1">Full Name</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary outline-none transition-all font-hanken"
                placeholder="e.g. Alina Mlowe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-hanken uppercase tracking-widest text-on-surface-variant ml-1">Role / Job Title</label>
              <input 
                required
                type="text" 
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary outline-none transition-all font-hanken"
                placeholder="e.g. Lead Planner"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-hanken uppercase tracking-widest text-on-surface-variant ml-1">Biography</label>
            <textarea 
              required
              rows={4}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary outline-none transition-all font-hanken resize-none"
              placeholder="Tell their story..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-hanken uppercase tracking-widest text-on-surface-variant ml-1">Image URL</label>
              <div className="relative">
                <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/30" size={18} />
                <input 
                  type="text" 
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="w-full pl-12 pr-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary outline-none transition-all font-hanken text-sm"
                  placeholder="https://..."
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-hanken uppercase tracking-widest text-on-surface-variant ml-1">Display Order</label>
              <input 
                type="number" 
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                className="w-full px-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary outline-none transition-all font-hanken"
              />
            </div>
          </div>

          <div className="flex space-x-4 pt-4">
            <button 
              disabled={isSubmitting}
              className="bg-primary text-on-primary px-10 py-4 rounded-xl font-hanken font-bold hover:bg-primary-container transition-all shadow-lg active:scale-95 disabled:opacity-50 flex items-center space-x-2"
            >
              {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              <span>{isEditing ? 'Update Member' : 'Save Member'}</span>
            </button>
            {isEditing && (
              <button 
                type="button"
                onClick={resetForm}
                className="px-10 py-4 rounded-xl font-hanken font-bold border border-on-surface/10 hover:bg-surface-container transition-colors flex items-center space-x-2"
              >
                <X size={18} />
                <span>Cancel</span>
              </button>
            )}
          </div>
        </form>
      </section>

      {/* List Section */}
      <section className="space-y-6">
        <h2 className="font-bodoni text-headline-md text-primary">Current Team</h2>
        
        {isLoading ? (
          <div className="flex items-center space-x-3 py-10 opacity-50">
            <Loader2 className="animate-spin" />
            <span className="font-hanken tracking-widest uppercase text-xs">Loading members...</span>
          </div>
        ) : members.length === 0 ? (
          <div className="bg-surface p-12 rounded-4xl border border-dashed border-on-surface/10 text-center">
            <p className="font-hanken text-on-surface-variant opacity-50">No team members added yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {members.map((member) => (
              <div 
                key={member.id}
                className="bg-surface p-6 rounded-3xl border border-on-surface/5 flex items-center space-x-6 group hover:border-secondary/20 transition-all"
              >
                <div className="w-24 h-24 rounded-2xl bg-secondary/5 overflow-hidden flex-shrink-0">
                  {member.imageUrl ? (
                    <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-secondary opacity-30">
                      <ImageIcon size={32} />
                    </div>
                  )}
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bodoni text-headline-sm leading-tight truncate">{member.name}</h3>
                      <p className="text-xs font-hanken uppercase tracking-widest text-secondary font-bold">{member.role}</p>
                    </div>
                    <div className="flex space-x-1">
                      <button 
                        onClick={() => handleEdit(member)}
                        className="p-2 text-on-surface-variant hover:text-secondary hover:bg-secondary/10 rounded-lg transition-all"
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => setConfirmDelete({ isOpen: true, id: member.id })}
                        className="p-2 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-all"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs font-hanken text-on-surface-variant/70 mt-3 line-clamp-2 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <ConfirmDialog 
        isOpen={confirmDelete.isOpen}
        isLoading={isSubmitting}
        title="Remove Team Member"
        message="Are you sure you want to remove this member from the team? This action cannot be undone."
        confirmLabel="Remove Member"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete({ isOpen: false, id: null })}
      />

      <Toast 
        isVisible={toast.isVisible}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
      />
    </div>
  );
}
