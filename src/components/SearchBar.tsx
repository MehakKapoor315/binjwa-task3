import { Search } from "lucide-react";
import { Input } from "./ui/input";

export function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="w-full max-w-md">
      <label className="mb-1 block text-xs font-semibold text-[#374151]">Search</label>
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-[#D1D5DB]" />
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search name, email, business..."
          className="h-10 rounded-xl border border-[#E5E7EB] pl-9 pr-3 text-sm text-[#111827] placeholder:text-[#D1D5DB] focus:border-[#FF7A00] focus:outline-none focus:ring-2 focus:ring-[#FF7A00]/20 focus-visible:border-[#FF7A00] focus-visible:ring-2 focus-visible:ring-[#FF7A00]/20"
        />
      </div>
    </div>
  );
}
