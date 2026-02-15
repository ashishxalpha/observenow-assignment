import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchContacts, createContact, deleteContact } from "../api/contacts";
import { CreateContactPayload } from "../types/contact";

export function useContacts(search: string, page: number, limit = 10) {
  return useQuery({
    queryKey: ["contacts", search, page, limit],
    queryFn: () => fetchContacts(search, page, limit),
    placeholderData: (prev) => prev, // keep old data while loading next page
  });
}

export function useCreateContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateContactPayload) => createContact(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
    },
  });
}

export function useDeleteContact() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteContact(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
    },
  });
}
