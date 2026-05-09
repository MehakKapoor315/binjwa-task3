import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";

interface Props {
  page: number;
  totalPages: number;
  onPageChange: (v: number) => void;
}

export function Pagination({ page, totalPages, onPageChange }: Props) {
  return (
    <div className="flex items-center justify-between p-4">
      <p className="text-sm text-[#FF8C1A]/90">Page {page} of {totalPages}</p>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => onPageChange(page - 1)} disabled={page <= 1}><ChevronLeft className="h-4 w-4" />Prev</Button>
        <Button variant="outline" size="sm" onClick={() => onPageChange(page + 1)} disabled={page >= totalPages}>Next<ChevronRight className="h-4 w-4" /></Button>
      </div>
    </div>
  );
}
