"use client";

import { useContext, createContext } from "react";
import { User } from "@/types/user";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import api from "@/lib/api/axios";
import { toast } from "sonner";

export type AuthState = {
	isReady: boolean;
	isLoggedIn: boolean;
	user: User | null;
	error: string | null;
	signIn: (
		email: string,
		password: string
	) => Promise<{ success: boolean; message?: string }>;
	signUp: (
		email: string,
		password: string,
		name?: string
	) => Promise<{ success: boolean; message?: string }>;
	signOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthState>({
	isReady: false,
	isLoggedIn: false,
	user: null,
	error: null,
	signIn: async () => ({ success: false }),
	signUp: async () => ({ success: false }),
	signOut: async () => { },
});

export const useAuth = () => useContext(AuthContext);

export const useLogout = async () => {
	const router = useRouter()

	const { mutate: logout, isPending } = useMutation({
		mutationFn: async () => (await api.post("/auth/logout")).data,

		onSuccess: async (data) => {

			console.log(data);

			toast.success(data.data.message)
			router.replace('/login')
		},
		onError: async (error) => {
			toast.error(error.message)
		}
	})

	return { logout, isPending }
}