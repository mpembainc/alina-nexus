'use client';

import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, ExternalLink, Image as ImageIcon, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface GalleryImage {
  id: string;
  url: string;
  title: string;
}

export default function GalleryManagement() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<GalleryImage | null>(null);
  const [formData, setFormData] = useState({ url: '', title: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/gallery');
      const data = await res.json();
      setImages(data);
    } catch (error) {
      console.error('Error fetching images:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenModal = (image?: GalleryImage) => {
    if (image) {
      setEditingImage(image);
      setFormData({ url: image.url, title: image.title });
    } else {
      setEditingImage(null);
      setFormData({ url: '', title: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const url = editingImage 
        ? `/api/gallery/${editingImage.id}` 
        : '/api/gallery';
      const method = editingImage ? 'PUT' : 'POST';
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setIsModalOpen(false);
        fetchImages();
      }
    } catch (error) {
      console.error('Error saving image:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return;
    
    try {
      const res = await fetch(`/api/gallery/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchImages();
      }
    } catch (error) {
      console.error('Error deleting image:', error);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="font-bodoni text-headline-lg text-primary">Gallery Management</h1>
          <p className="font-hanken text-on-surface-variant">Manage the images displayed in your signature gallery.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-primary text-on-primary px-6 py-3 rounded-full font-hanken font-bold flex items-center space-x-2 hover:bg-primary/90 transition-all shadow-lg hover:scale-105 active:scale-95"
        >
          <Plus size={20} />
          <span>Add New Image</span>
        </button>
      </header>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 size={40} className="text-secondary animate-spin" />
          <p className="font-hanken text-on-surface-variant animate-pulse">Curating your collection...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {images.map((image) => (
            <motion.div 
              key={image.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface rounded-2xl overflow-hidden border border-on-surface/5 group shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-container">
                <img 
                  src={image.url} 
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center space-x-4">
                  <button 
                    onClick={() => handleOpenModal(image)}
                    className="p-3 bg-on-primary text-primary rounded-full hover:bg-secondary hover:text-on-secondary transition-colors"
                  >
                    <Pencil size={18} />
                  </button>
                  <button 
                    onClick={() => handleDelete(image.id)}
                    className="p-3 bg-error text-on-error rounded-full hover:bg-error-fixed hover:text-on-error-fixed transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div className="truncate pr-4">
                  <h3 className="font-hanken font-bold text-primary truncate">{image.title}</h3>
                  <p className="text-[10px] text-on-surface-variant truncate opacity-50">{image.url}</p>
                </div>
                <a href={image.url} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors">
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal */}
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
              className="relative w-full max-w-lg bg-surface rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8 space-y-6">
                <header className="flex items-center justify-between">
                  <h2 className="font-bodoni text-headline-md text-primary">
                    {editingImage ? 'Edit Image' : 'Add New Image'}
                  </h2>
                  <button onClick={() => setIsModalOpen(false)} className="text-on-surface-variant hover:text-primary transition-colors">
                    <X size={24} />
                  </button>
                </header>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-hanken uppercase tracking-widest text-on-surface-variant">Image Title</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Luxury Zanzibar Wedding"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-hanken"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-hanken uppercase tracking-widest text-on-surface-variant">Image URL</label>
                    <input 
                      required
                      type="text" 
                      placeholder="https://images.unsplash.com/..."
                      value={formData.url}
                      onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                      className="w-full px-6 py-4 rounded-xl bg-surface-container-low border border-on-surface/5 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all font-hanken"
                    />
                  </div>

                  {formData.url && (
                    <div className="mt-4 rounded-2xl overflow-hidden border border-on-surface/5 aspect-video bg-surface-container flex items-center justify-center">
                      <img 
                        src={formData.url} 
                        alt="Preview" 
                        className="w-full h-full object-cover"
                        onError={(e) => (e.currentTarget.src = 'https://placehold.co/600x400?text=Invalid+Image+URL')}
                      />
                    </div>
                  )}

                  <button 
                    disabled={isSubmitting}
                    className="w-full bg-secondary text-on-secondary py-4 rounded-xl font-hanken font-bold hover:bg-secondary/90 transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center space-x-2"
                  >
                    {isSubmitting && <Loader2 size={20} className="animate-spin" />}
                    <span>{editingImage ? 'Save Changes' : 'Add Image to Gallery'}</span>
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
