import { useState, useEffect } from "react";
import { useContacts, useDeleteContact } from "../hooks/useContacts";
import { Contact } from "../types/contact";
import ContactTable from "./ContactTable";
import AddContactModal from "./AddContactModal";
import DeleteConfirmDialog from "./DeleteConfirmDialog";
import Pagination from "./Pagination";
import toast from "react-hot-toast";

export default function ContactsPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [contactToDelete, setContactToDelete] = useState<Contact | null>(null);

  const { data, isLoading, isError } = useContacts(debouncedSearch, page);
  const deleteMutation = useDeleteContact();

  // debounce search input so we don't fire a request on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // reset to first page on search
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const handleDelete = async () => {
    if (!contactToDelete) return;

    try {
      await deleteMutation.mutateAsync(contactToDelete.id);
      toast.success(`Deleted ${contactToDelete.name}`);
      setContactToDelete(null);
    } catch {
      toast.error("Failed to delete contact");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Saved Contacts</h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage your saved contacts
          </p>
        </div>

        {/* toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search by name or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            + Add Contact
          </button>
        </div>

        {/* error state */}
        {isError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4 text-sm">
            Something went wrong while loading contacts. Please try again.
          </div>
        )}

        {/* table */}
        <div className="bg-white rounded-lg border shadow-sm">
          <ContactTable
            contacts={data?.contacts ?? []}
            onDelete={setContactToDelete}
            isLoading={isLoading}
          />

          {data && (
            <Pagination
              page={data.pagination.page}
              totalPages={data.pagination.totalPages}
              total={data.pagination.total}
              onPageChange={setPage}
            />
          )}
        </div>
      </div>

      {/* modals */}
      <AddContactModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />

      <DeleteConfirmDialog
        isOpen={contactToDelete !== null}
        contactName={contactToDelete?.name ?? ""}
        onConfirm={handleDelete}
        onCancel={() => setContactToDelete(null)}
        isDeleting={deleteMutation.isPending}
      />
    </div>
  );
}
