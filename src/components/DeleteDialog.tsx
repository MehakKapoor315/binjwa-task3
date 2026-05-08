import { Dialog, DialogContent } from "./ui/dialog";
import { Button } from "./ui/button";

export function DeleteDialog({ open, onOpenChange, onConfirm }: { open: boolean; onOpenChange: (v: boolean) => void; onConfirm: () => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <h2 className="mb-3 text-lg font-semibold">Delete Contacts</h2>
        <p className="text-sm text-[#102A43]/75">Are you sure you want to delete selected contacts?</p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={onConfirm}>Delete</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
