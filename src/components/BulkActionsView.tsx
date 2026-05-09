import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";

type BulkAction = {
  id: string;
  actionLabel: string;
  actionName: string;
  operation: string;
  status: "Complete" | "Running" | "Failed" | "Scheduled";
  user: { name: string; email: string };
  createdAt: string;
  completedAt: string;
};

const data: BulkAction[] = [
  { id: "1", actionLabel: "AI Calling Batch", actionName: "Mumbai AI Outreach", operation: "Workflow", status: "Complete", user: { name: "Rakhi Binjwa", email: "rakhi@crm.com" }, createdAt: "May 6, 2026 06:20 PM", completedAt: "May 6, 2026 06:20 PM" },
  { id: "2", actionLabel: "Lead Workflow", actionName: "Insurance Lead Automation", operation: "Workflow", status: "Running", user: { name: "Sumit Chaudhary", email: "sumit@crm.com" }, createdAt: "Apr 18, 2026 01:58 PM", completedAt: "-" },
  { id: "3", actionLabel: "Webinar Campaign", actionName: "Webinar Followup Sequence", operation: "Campaign", status: "Scheduled", user: { name: "Admin", email: "admin@crm.com" }, createdAt: "Apr 20, 2026 10:00 AM", completedAt: "-" },
  { id: "4", actionLabel: "SMS Automation", actionName: "EMI Reminder Blast", operation: "Campaign", status: "Failed", user: { name: "Nitin Verma", email: "nitin@crm.com" }, createdAt: "Apr 25, 2026 11:40 AM", completedAt: "-" },
  { id: "5", actionLabel: "Voice Workflow", actionName: "Real Estate Calling Flow", operation: "Automation", status: "Complete", user: { name: "Heena Khan", email: "heena@crm.com" }, createdAt: "May 2, 2026 10:05 AM", completedAt: "May 2, 2026 11:00 AM" },
];

const badgeClass: Record<BulkAction["status"], string> = {
  Complete: "bg-green-100 text-green-700",
  Running: "bg-emerald-100 text-emerald-700",
  Failed: "bg-red-100 text-red-700",
  Scheduled: "bg-green-100 text-green-700",
};

const PAGE_SIZE = 4;

export function BulkActionsView() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return data.filter((row) => {
      const text = `${row.actionLabel} ${row.actionName} ${row.operation} ${row.user.name} ${row.user.email}`.toLowerCase();
      return text.includes(search.toLowerCase()) && (!status || row.status === status);
    });
  }, [search, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section className="space-y-4 p-4 lg:p-6">
      <div className="rounded-2xl border border-[#F3F4F6] bg-white p-4 shadow-sm">
        <h2 className="text-2xl font-bold text-[#111827]">Bulk Actions</h2>
        <p className="mb-4 text-sm text-[#6B7280]">Track progress and results for bulk actions.</p>
        <div className="grid gap-3 md:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#374151]">Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-sm text-[#111827] focus:border-[#FF7A00] focus:outline-none focus:ring-2 focus:ring-[#FF7A00]/20">
              <option value="">All</option><option>Complete</option><option>Running</option><option>Failed</option><option>Scheduled</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-[#374151]">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-[#D1D5DB]" />
              <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search bulk actions..." className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white pl-9 pr-3 text-sm text-[#111827] placeholder:text-[#D1D5DB] focus:border-[#FF7A00] focus:outline-none focus:ring-2 focus:ring-[#FF7A00]/20" />
            </div>
          </div>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="max-h-[62vh] overflow-auto">
          <Table className="min-w-[1050px]">
            <TableHeader className="sticky top-0 z-10 bg-white">
              <TableRow>{["Action Label", "Action Name", "Operation", "Status", "User", "Created (IST)", "Completed (IST)"].map((h) => <TableHead key={h}>{h}</TableHead>)}</TableRow>
            </TableHeader>
            <TableBody>
              {paged.map((row) => (
                <TableRow key={row.id} className="group">
                  <TableCell className="text-[#111827]">{row.actionLabel}</TableCell>
                  <TableCell>
                    <p className="font-normal text-[#111827] transition group-hover:text-[#111827]">{row.actionName}</p>
                    <p className="text-xs text-[#9CA3AF]">{row.operation} sequence</p>
                  </TableCell>
                  <TableCell className="text-[#374151]">{row.operation}</TableCell>
                  <TableCell><span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeClass[row.status]}`}>{row.status}</span></TableCell>
                  <TableCell><p className="font-normal text-[#111827]">{row.user.name}</p><p className="text-xs text-[#D1D5DB]">{row.user.email}</p></TableCell>
                  <TableCell className="text-[#4B5563]">{row.createdAt}</TableCell>
                  <TableCell className="text-[#4B5563]">{row.completedAt}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      <div className="flex items-center justify-between rounded-2xl border border-[#F3F4F6] bg-white p-3 shadow-sm">
        <p className="text-sm text-[#FF8C1A]/90">Showing {paged.length} of {filtered.length} records</p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Prev</Button>
          <span className="rounded-lg bg-[#FF7A00]/12 px-3 py-1 text-sm font-medium text-[#111827]">{page}</span>
          <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</Button>
        </div>
      </div>
    </section>
  );
}
