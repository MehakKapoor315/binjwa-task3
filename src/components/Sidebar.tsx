import { motion } from "framer-motion";
import { Search, Users } from "lucide-react";
import { Input } from "./ui/input";
import { cn } from "../lib/utils";

const items = [["Contacts", Users]] as const;

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <motion.aside initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className={cn("fixed inset-y-0 left-0 z-40 w-64 border-r border-[#F3F4F6] bg-white p-4 text-[#4B5563] shadow-sm transition-transform lg:translate-x-0", open ? "translate-x-0" : "-translate-x-full lg:translate-x-0")}>
      <div className="mb-6 flex items-center justify-between">
        <div className="rounded-xl px-1 py-1 text-sm font-semibold text-[#111827]">HighVance CRM</div>
        <button className="rounded-xl p-2 text-[#6B7280] hover:bg-[#FF7A00]/8 lg:hidden" onClick={onClose}>x</button>
      </div>
      <div className="relative mb-5">
        <Search className="absolute left-3 top-3 h-4 w-4 text-[#9CA3AF]" />
        <Input placeholder="Search..." className="h-9 border-[#E5E7EB] bg-white pl-9 text-[#374151] placeholder:text-[#C4C4C4]" />
      </div>
      <nav className="space-y-1.5">
        {items.map(([label, Icon]) => (
          <button key={label} className={cn("flex w-full items-center gap-2.5 border-l-2 rounded-xl px-3 py-2 text-left text-sm transition", label === "Contacts" ? "border-[#FF7A00] bg-[#FF7A00]/12 text-[#FF7A00] shadow-sm" : "border-transparent text-[#6B7280] hover:bg-[#FF7A00]/6 hover:text-[#374151]")}>
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </nav>
    </motion.aside>
  );
}
