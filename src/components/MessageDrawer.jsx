import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, X, ArrowRight, Check } from 'lucide-react';
import { profile } from '../data/portfolioData';

const MessageDrawer = ({ isOpen, onClose }) => {
  const [minimized, setMinimized] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email || 'no email'})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] w-[calc(100vw-2rem)] max-w-[360px] rounded-2xl border border-line-strong bg-surface-elevated shadow-[0_24px_70px_rgba(0,0,0,0.45)] overflow-hidden"
        >
          {/* Header Bar */}
          <div className="px-4 py-3 border-b border-line flex items-center justify-between bg-surface">
            <span className="font-sans text-xs font-semibold text-ink tracking-wide">
              Send Me a Message
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMinimized((m) => !m)}
                aria-label={minimized ? 'Expand message drawer' : 'Minimize message drawer'}
                className="w-7 h-7 rounded-lg hover:bg-canvas text-muted hover:text-ink flex items-center justify-center transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close message drawer"
                className="w-7 h-7 rounded-lg hover:bg-canvas text-muted hover:text-ink flex items-center justify-center transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {!minimized && (
            <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-3.5">
              <div>
                <label className="block font-mono text-[10px] tracking-[0.16em] text-subtle uppercase mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-line focus:border-line-strong focus:outline-none text-sm text-ink placeholder:text-subtle"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-[0.16em] text-subtle uppercase mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your.email@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-line focus:border-line-strong focus:outline-none text-sm text-ink placeholder:text-subtle"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-[0.16em] text-subtle uppercase mb-1.5">
                  Message
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or role..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-line focus:border-line-strong focus:outline-none text-sm text-ink placeholder:text-subtle resize-none"
                />
              </div>

              <button
                type="submit"
                className="mt-1 w-full py-3 rounded-full bg-accent text-accent-ink font-mono text-[11px] font-semibold tracking-[0.14em] uppercase flex items-center justify-center gap-2 hover:scale-[1.015] active:scale-[0.985] transition-transform"
              >
                {sent ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Opening Mail Client
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MessageDrawer;
