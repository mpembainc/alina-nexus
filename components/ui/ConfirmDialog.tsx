'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, Loader2 } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  isLoading = false,
}: ConfirmDialogProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            onClick={onCancel}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-surface rounded-3xl shadow-2xl overflow-hidden border border-on-surface/5"
          >
            <div className="p-8 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-error-container text-error rounded-2xl flex items-center justify-center">
                  <AlertTriangle size={24} />
                </div>
                <h2 className="font-bodoni text-headline-md text-primary">{title}</h2>
              </div>
              
              <p className="font-hanken text-on-surface-variant leading-relaxed">
                {message}
              </p>

              <div className="flex items-center space-x-4 pt-4">
                <button
                  disabled={isLoading}
                  onClick={onCancel}
                  className="flex-1 px-6 py-4 rounded-xl font-hanken font-bold text-on-surface-variant/60 hover:text-on-surface-variant hover:bg-surface-container-high transition-colors disabled:opacity-50"
                >
                  {cancelLabel}
                </button>
                <button
                  disabled={isLoading}
                  onClick={onConfirm}
                  className="flex-[1.5] px-6 py-4 rounded-xl font-hanken font-bold bg-error text-on-error hover:bg-error-fixed transition-all shadow-lg shadow-error/20 active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  {isLoading && <Loader2 size={18} className="animate-spin" />}
                  <span>{confirmLabel}</span>
                </button>
              </div>
            </div>
            
            <button 
              onClick={onCancel}
              className="absolute top-6 right-6 text-on-surface-variant hover:text-primary transition-colors"
            >
              <X size={24} />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
