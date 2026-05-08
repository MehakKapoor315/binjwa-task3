import { Search } from "lucide-react";
import { Input } from "./ui/input";

export function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative w-full max-w-md">
      <Search className="absolute left-3 top-3 h-4 w-4 text-[#102A43]/60" />
      <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder="Search name, email, business..." className="pl-9" />
    </div>
  );
}
