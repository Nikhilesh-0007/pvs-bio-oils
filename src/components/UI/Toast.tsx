import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, X } from 'lucide-react';

export interface ToastProps {
  isOpen: boolean;
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  isOpen,
  message,
  type,
  onClose,
  duration = 5000,
}) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, duration, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 p-4 rounded-xl shadow-2xl glass-panel border border-white/10 max-w-sm"
        >
          {type === 'success' ? (
            <div className="bg-emerald-500/20 p-2 rounded-lg text-emerald-400">
              <CheckCircle2 size={20} />
            </div>
          ) : (
            <div className="bg-red-500/20 p-2 rounded-lg text-red-400">
              <AlertTriangle size={20} />
            </div>
          )}

          <div className="flex-1">
            <p className="text-sm font-semibold text-white font-heading">
              {type === 'success' ? 'Success' : 'Error'}
            </p>
            <p className="text-xs text-slate-300 mt-0.5">{message}</p>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors duration-150 p-1 rounded-lg hover:bg-white/5"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
