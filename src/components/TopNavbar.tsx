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
    <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#102A43]/10 bg-white/90 px-4 py-3 backdrop-blur-sm lg:px-6">
      <div className="flex items-center gap-3">
        <button className="rounded-xl p-2 hover:bg-[#FF8C1A]/10 lg:hidden" onClick={onMenu}><Menu className="h-5 w-5" /></button>
        {selectedCount === 0 ? (
          <div className="flex items-center gap-2">
            <button onClick={onContactsTab} className={`rounded-2xl px-3 py-2 text-sm ${activeTab === "contacts" ? "bg-[#FF7A00] text-white" : "text-[#102A43] hover:bg-[#FF8C1A]/10"}`}>Contacts</button>
            <button className="rounded-2xl px-3 py-2 text-sm text-[#102A43] hover:bg-[#FF8C1A]/10">Smart Lists</button>
            <button onClick={onBulkActionsTab} className={`rounded-2xl px-3 py-2 text-sm ${activeTab === "bulk-actions" ? "bg-[#FF7A00] text-white" : "text-[#102A43] hover:bg-[#FF8C1A]/10"}`}>Bulk Actions</button>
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
