'use client';

import { CheckCircle2, Info, X } from 'lucide-react';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ToastItem {
  id: number;
  message: string;
  tone: 'info' | 'success';
}

interface ToastContextValue {
  toast: (message: string, tone?: ToastItem['tone']) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const toast = useCallback((message: string, tone: ToastItem['tone'] = 'info') => {
    const id = Date.now() + Math.random();
    setItems((current) => [...current, { id, message, tone }]);
    window.setTimeout(() => {
      setItems((current) => current.filter((item) => item.id !== id));
    }, 4500);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed bottom-20 right-4 z-[120] flex w-[min(360px,calc(100vw-32px))] flex-col gap-2 md:bottom-6"
      >
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              'glass pointer-events-auto flex items-start gap-3 p-4 text-small text-ink',
              item.tone === 'success' ? 'border-success' : 'border-control-border',
            )}
          >
            {item.tone === 'success' ? (
              <CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
            ) : (
              <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-link" />
            )}
            <p className="m-0 flex-1">{item.message}</p>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setItems((current) => current.filter((entry) => entry.id !== item.id))}
              className="rounded-[var(--radius-control)] p-1 text-ink-muted hover:text-ink"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside ToastProvider');
  return context;
}
