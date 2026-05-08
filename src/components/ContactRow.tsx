import { Checkbox } from "./ui/checkbox";
import { TableCell, TableRow } from "./ui/table";
import type { Contact } from "../types/contact";
import { formatDate } from "../utils/formatDate";

export function ContactRow({ contact, checked, onChecked }: { contact: Contact; checked: boolean; onChecked: (v: boolean) => void }) {
  const initials = contact.name.split(" ").map((n) => n[0]).slice(0, 2).join("");
  return (
    <TableRow>
      <TableCell><Checkbox checked={checked} onCheckedChange={(v) => onChecked(Boolean(v))} /></TableCell>
      <TableCell>
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#102A43] text-xs font-semibold text-white">{initials}</div>
          <span className="font-medium">{contact.name}</span>
        </div>
      </TableCell>
      <TableCell>{contact.phone}</TableCell>
      <TableCell>{contact.email}</TableCell>
      <TableCell>{contact.business}</TableCell>
      <TableCell>{formatDate(contact.createdAt)}</TableCell>
      <TableCell><div className="flex flex-wrap gap-1">{contact.tags.map((tag) => <span key={tag} className="rounded-full bg-[#FF8C1A]/15 px-2 py-1 text-xs text-[#0B1F3A]">{tag}</span>)}</div></TableCell>
    </TableRow>
  );
}
