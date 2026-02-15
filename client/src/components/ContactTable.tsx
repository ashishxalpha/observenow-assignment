import { Contact } from "../types/contact";

interface Props {
  contacts: Contact[];
  onDelete: (contact: Contact) => void;
  isLoading: boolean;
}

export default function ContactTable({ contacts, onDelete, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (contacts.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">No contacts found</p>
        <p className="text-sm mt-1">Add your first contact to get started</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3 hidden sm:table-cell">Email</th>
            <th className="px-4 py-3 hidden md:table-cell">Phone</th>
            <th className="px-4 py-3 hidden lg:table-cell">Company</th>
            <th className="px-4 py-3 hidden lg:table-cell">Added</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {contacts.map((contact) => (
            <tr key={contact.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3">
                <div>
                  <span className="font-medium text-gray-900">
                    {contact.name}
                  </span>
                  {/* show email/phone on mobile under the name */}
                  <div className="sm:hidden text-xs text-gray-500 mt-0.5">
                    {contact.email && <span>{contact.email}</span>}
                    {contact.phone && (
                      <span className="ml-2">{contact.phone}</span>
                    )}
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">
                {contact.email || "—"}
              </td>
              <td className="px-4 py-3 text-gray-600 hidden md:table-cell">
                {contact.phone || "—"}
              </td>
              <td className="px-4 py-3 text-gray-600 hidden lg:table-cell">
                {contact.company || "—"}
              </td>
              <td className="px-4 py-3 text-gray-500 hidden lg:table-cell">
                {new Date(contact.createdAt).toLocaleDateString()}
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  onClick={() => onDelete(contact)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
