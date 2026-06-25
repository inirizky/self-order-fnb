"use client"

import { useQuery, useMutation } from "@tanstack/react-query"
import {
  fetchTenantProfile,
  fetchCategories,
  fetchMenuItems,
  createOrder,
} from "@/lib/api/tenant"
import type { CreateOrderPayload } from "@/types/tenant"

/** Hook: ambil profile tenant */
export function useTenantProfile(slug: string) {
  return useQuery({
    queryKey: ["tenant", slug],
    queryFn: () => fetchTenantProfile(slug),
    enabled: !!slug,
  })
}

/** Hook: ambil kategori */
export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
    staleTime: 1000 * 60 * 30, // 30 menit
  })
}

/** Hook: ambil menu items, opsional filter kategori */
export function useMenuItems(categorySlug?: string) {
  return useQuery({
    queryKey: ["menu-items", categorySlug],
    queryFn: () => fetchMenuItems(categorySlug),
  })
}

/** Hook: create order mutation */
export function useCreateOrder() {
  return useMutation({
    mutationFn: (payload: CreateOrderPayload) => createOrder(payload),
  })
}
