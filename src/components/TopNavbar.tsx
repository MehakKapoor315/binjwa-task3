import { Loader2, Menu } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";

interface Props {
  activeTab: "contacts" | "bulk-actions";
  selectedCount: number;
  onOpenImport: () => void;
  onOpenDelete: () => void;
  onOpenAutomation: () => void;
  onSelectAll: () => void;
  loading: boolean;
  onMenu: () => void;
  onContactsTab: () => void;
  onBulkActionsTab: () => void;
}

export function TopNavbar({ activeTab, selectedCount, onOpenImport, onOpenDelete, onOpenAutomation, onSelectAll, loading, onMenu, onContactsTab, onBulkActionsTab }: Props) {
  return (
    <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#F3F4F6] bg-white/95 px-4 py-3 backdrop-blur-sm lg:px-6">
      <div className="flex items-center gap-3">
        <button className="rounded-xl p-2 text-[#6B7280] hover:bg-[#FF7A00]/8 lg:hidden" onClick={onMenu}><Menu className="h-5 w-5" /></button>
        {selectedCount === 0 ? (
          <div className="flex items-center gap-2">
            <button
              onClick={onContactsTab}
              className={`rounded-full border-b-2 px-3 py-1.5 text-sm ${activeTab === "contacts" ? "border-[#FF7A00] bg-[#FF7A00]/12 text-[#FF7A00]" : "border-transparent text-[#374151] hover:bg-[#FF7A00]/8"}`}
            >
              Contacts
            </button>
            <button className="rounded-full border-b-2 border-transparent px-3 py-1.5 text-sm text-[#374151] hover:bg-[#FF7A00]/8">Smart Lists</button>
            <button
              onClick={onBulkActionsTab}
              className={`rounded-full border-b-2 px-3 py-1.5 text-sm ${activeTab === "bulk-actions" ? "border-[#FF7A00] bg-[#FF7A00]/12 text-[#FF7A00]" : "border-transparent text-[#374151] hover:bg-[#FF7A00]/8"}`}
            >
              Bulk Actions
            </button>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
            <span className="text-sm font-semibold">{selectedCount} Contact Selected</span>
            <Button variant="outline" size="sm" onClick={onSelectAll}>Select All</Button>
            <Button variant="outline" size="sm" onClick={onOpenDelete}>Delete</Button>
            <Button size="sm" onClick={onOpenAutomation}>Trigger Automation</Button>
          </motion.div>
        )}
      </div>
      {selectedCount === 0 && (
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={onOpenImport}>Import</Button>
          <Button disabled={loading}>{loading && <Loader2 className="h-4 w-4 animate-spin" />}Single Call</Button>
        </div>
      )}
    </div>
  );
}
