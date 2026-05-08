import { useMemo, useState } from "react";
import { Search } from "lucide-react";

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
  Complete: "bg-[#FF8C1A]/20 text-[#0B1F3A]",
  Running: "bg-[#102A43] text-white",
  Failed: "bg-[#0B1F3A]/80 text-white",
  Scheduled: "border border-[#FF7A00] text-[#FF7A00]",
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
      <div className="rounded-2xl bg-white p-4 shadow-premium">
        <h2 className="text-2xl font-bold text-[#0B1F3A]">Bulk Actions</h2>
        <p className="mb-4 text-sm text-[#102A43]/70">Track progress and results for bulk actions.</p>
        <div className="grid gap-3 md:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#102A43]">Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 w-full rounded-xl border border-[#102A43]/20 px-3 text-sm focus:border-[#FF7A00] focus:outline-none focus:ring-2 focus:ring-[#FF7A00]/20">
              <option value="">All</option><option>Complete</option><option>Running</option><option>Failed</option><option>Scheduled</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-[#102A43]">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-[#102A43]/50" />
              <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search bulk actions..." className="h-10 w-full rounded-xl border border-[#102A43]/20 pl-9 pr-3 text-sm focus:border-[#FF7A00] focus:outline-none focus:ring-2 focus:ring-[#FF7A00]/20" />
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-premium">
        <div className="max-h-[62vh] overflow-auto">
          <table className="w-full min-w-[1050px] text-left text-sm">
            <thead className="sticky top-0 z-10 bg-[#102A43] text-white">
              <tr>{["Action Label", "Action Name", "Operation", "Status", "User", "Created (IST)", "Completed (IST)"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {paged.map((row) => (
                <tr key={row.id} className="group border-b border-[#102A43]/10 transition hover:bg-[#FF8C1A]/10">
                  <td className="px-4 py-3 text-[#0B1F3A]">{row.actionLabel}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-[#0B1F3A] transition group-hover:text-[#FF7A00]">{row.actionName}</p>
                    <p className="text-xs text-[#102A43]/60">{row.operation} sequence</p>
                  </td>
                  <td className="px-4 py-3 text-[#102A43]">{row.operation}</td>
                  <td className="px-4 py-3"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeClass[row.status]}`}>{row.status}</span></td>
                  <td className="px-4 py-3"><p className="font-medium text-[#0B1F3A]">{row.user.name}</p><p className="text-xs text-[#102A43]/60">{row.user.email}</p></td>
                  <td className="px-4 py-3 text-[#102A43]">{row.createdAt}</td>
                  <td className="px-4 py-3 text-[#102A43]">{row.completedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-premium">
        <p className="text-sm text-[#102A43]/70">Showing {paged.length} of {filtered.length} records</p>
        <div className="flex items-center gap-2">
          <button className="rounded-lg border border-[#102A43]/20 px-3 py-1 text-sm text-[#0B1F3A] disabled:opacity-40" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
          <span className="rounded-lg bg-[#FF7A00] px-3 py-1 text-sm text-white">{page}</span>
          <button className="rounded-lg border border-[#102A43]/20 px-3 py-1 text-sm text-[#0B1F3A] disabled:opacity-40" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
        </div>
      </div>
    </section>
  );
}
