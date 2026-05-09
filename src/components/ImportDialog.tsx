import { useState } from "react";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";
import { Dialog, DialogContent } from "./ui/dialog";
import { Button } from "./ui/button";

export function ImportDialog({ open, onOpenChange, onSubmit }: { open: boolean; onOpenChange: (v: boolean) => void; onSubmit: () => void }) {
  const [fileName, setFileName] = useState("");
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
          <h2 className="mb-4 text-xl font-semibold">Import Contacts</h2>
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-[#FF8C1A]/40 p-8 text-center hover:border-[#FF7A00]">
            <Upload className="h-7 w-7 text-[#FF7A00]" />
            <span className="text-sm">Drop .csv/.xlsx file or click to upload</span>
            <input type="file" accept=".csv,.xlsx" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")} />
          </label>
          {fileName && <p className="mt-3 text-sm">Selected: {fileName}</p>}
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button onClick={onSubmit}>Submit</Button>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
