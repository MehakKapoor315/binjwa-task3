import { useEffect, useMemo, useState } from "react";
import { CONTACTS } from "../data/contacts";
import { Sidebar } from "../components/Sidebar";
import { TopNavbar } from "../components/TopNavbar";
import { SearchBar } from "../components/SearchBar";
import { ContactsTable } from "../components/ContactsTable";
import { Pagination } from "../components/Pagination";
import { ImportDialog } from "../components/ImportDialog";
import { DeleteDialog } from "../components/DeleteDialog";
import { AutomationDialog } from "../components/AutomationDialog";
import { LoadingSkeleton } from "../components/LoadingSkeleton";
import { useToast } from "../components/ToastProvider";
import { useFakeLoading } from "../hooks/useFakeLoading";
import { BulkActionsView } from "../components/BulkActionsView";

const PAGE_SIZE = 8;

export default function ContactsDashboard() {
  const [activeTab, setActiveTab] = useState<"contacts" | "bulk-actions">("contacts");
  const [contacts, setContacts] = useState(CONTACTS);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);
  const [importOpen, setImportOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [automationOpen, setAutomationOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const loading = useFakeLoading();
  const { showToast } = useToast();

  const filtered = useMemo(() => contacts.filter((c) => [c.name, c.email, c.business].join(" ").toLowerCase().includes(search.toLowerCase())), [contacts, search]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = useMemo(() => filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [filtered, page]);
  useEffect(() => setPage(1), [search]);
  useEffect(() => { if (page > totalPages) setPage(totalPages); }, [page, totalPages]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-[#FF8C1A]/10">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="lg:pl-72">
        <TopNavbar
          activeTab={activeTab}
          selectedCount={selected.size}
          onOpenImport={() => setImportOpen(true)}
          onOpenDelete={() => setDeleteOpen(true)}
          onOpenAutomation={() => setAutomationOpen(true)}
          onSelectAll={() => setSelected(new Set(filtered.map((c) => c.id)))}
          loading={loading}
          onMenu={() => setMenuOpen((p) => !p)}
          onContactsTab={() => setActiveTab("contacts")}
          onBulkActionsTab={() => setActiveTab("bulk-actions")}
        />
        {activeTab === "contacts" ? (
          <section className="space-y-4 p-4 lg:p-6">
            <SearchBar value={search} onChange={setSearch} />
            {loading ? <LoadingSkeleton /> : filtered.length === 0 ? (
              <div className="rounded-2xl border border-[#102A43]/10 bg-white p-10 text-center shadow-premium">
                <p className="text-lg font-semibold">No contacts found</p><p className="text-sm text-[#102A43]/70">Try another search or import contacts.</p>
              </div>
            ) : (
              <>
                <ContactsTable contacts={paged} selected={selected} setSelected={setSelected} />
                <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
              </>
            )}
          </section>
        ) : (
          <BulkActionsView />
        )}
      </main>

      <ImportDialog open={importOpen} onOpenChange={setImportOpen} onSubmit={() => { setImportOpen(false); showToast("Contacts imported successfully"); }} />
      <DeleteDialog open={deleteOpen} onOpenChange={setDeleteOpen} onConfirm={() => { setContacts((prev) => prev.filter((c) => !selected.has(c.id))); setSelected(new Set()); setDeleteOpen(false); showToast("Contacts deleted successfully"); }} />
      <AutomationDialog open={automationOpen} onOpenChange={setAutomationOpen} onSuccess={() => { setAutomationOpen(false); showToast("Automation Started Successfully"); }} />
    </div>
  );
}
