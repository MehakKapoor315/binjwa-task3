import { motion } from "framer-motion";
import { Bot, Calendar, Cog, CreditCard, LayoutDashboard, MessageSquare, Megaphone, Repeat, Search, Settings2, Users, Wallet } from "lucide-react";
import { Input } from "./ui/input";
import { cn } from "../lib/utils";

const items = [
  ["Dashboard", LayoutDashboard], ["Conversations", MessageSquare], ["Calendars", Calendar], ["Contacts", Users], ["Opportunities", Wallet], ["Payments", CreditCard], ["AI Agents", Bot], ["Marketing", Megaphone], ["Automation", Repeat], ["Sites", Settings2], ["Settings", Cog],
] as const;

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <motion.aside initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className={cn("fixed inset-y-0 left-0 z-40 w-72 bg-gradient-to-b from-[#0B1F3A] to-[#102A43] p-4 text-white shadow-premium transition-transform lg:translate-x-0", open ? "translate-x-0" : "-translate-x-full lg:translate-x-0")}>
      <div className="mb-6 flex items-center justify-between">
        <div className="rounded-2xl bg-white/10 px-3 py-2 text-sm font-semibold">HighVance CRM</div>
        <button className="rounded-xl p-2 hover:bg-white/10 lg:hidden" onClick={onClose}>x</button>
      </div>
      <div className="relative mb-5">
        <Search className="absolute left-3 top-3 h-4 w-4 text-white/60" />
        <Input placeholder="Search..." className="border-white/20 bg-white/10 pl-9 text-white placeholder:text-white/60" />
      </div>
      <nav className="space-y-1">
        {items.map(([label, Icon]) => (
          <button key={label} className={cn("flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left text-sm transition", label === "Contacts" ? "bg-[#FF7A00] text-white shadow-lg shadow-[#FF7A00]/20" : "hover:bg-white/10")}>
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </nav>
    </motion.aside>
  );
}
