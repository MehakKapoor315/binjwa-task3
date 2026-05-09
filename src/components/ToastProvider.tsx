import { createContext, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface ToastCtx {
  showToast: (message: string) => void;
}

const ToastContext = createContext<ToastCtx | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState("");
  const showToast = (text: string) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2200);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <AnimatePresence>
        {message && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} className="fixed bottom-5 right-5 z-[100] rounded-2xl border border-[#FF7A00]/20 bg-white px-4 py-3 text-sm text-[#111827] shadow-premium">
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
