"use client";

import { useContext, createContext } from "react";
import { User } from "@/types/user";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import api from "@/lib/api/axios";
import { toast } from "sonner";

export const useLogout = () => {
	const router = useRouter()

	const { mutate: logout, isPending } = useMutation({
		mutationFn: async () => (await api.post("/auth/logout")).data,

		onSuccess: async (data) => {

			console.log(data);

			toast.success(data.message)
			router.replace('/login')
		},
		onError: async (error) => {
			toast.error(error.message)
		}
	})

	return { logout, isPending }
}