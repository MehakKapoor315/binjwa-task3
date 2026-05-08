import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "./ui/table";
import type { Contact } from "../types/contact";
import { ContactRow } from "./ContactRow";

interface Props {
  contacts: Contact[];
  selected: Set<string>;
  setSelected: (ids: Set<string>) => void;
}

export function ContactsTable({ contacts, selected, setSelected }: Props) {
  const allChecked = contacts.length > 0 && contacts.every((c) => selected.has(c.id));
  return (
    <Card className="overflow-hidden">
      <div className="max-h-[62vh] overflow-auto">
        <Table>
          <TableHeader className="sticky top-0 z-10 bg-white">
            <TableRow>
              <TableHead><Checkbox checked={allChecked} onCheckedChange={(v) => setSelected(Boolean(v) ? new Set(contacts.map((c) => c.id)) : new Set())} /></TableHead>
              <TableHead>Contact Name</TableHead><TableHead>Phone</TableHead><TableHead>Email</TableHead><TableHead>Business Name</TableHead><TableHead>Created Date</TableHead><TableHead>Tags</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contacts.map((c) => (
              <ContactRow
                key={c.id}
                contact={c}
                checked={selected.has(c.id)}
                onChecked={(v) => {
                  const next = new Set(selected);
                  if (v) next.add(c.id); else next.delete(c.id);
                  setSelected(next);
                }}
              />
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
