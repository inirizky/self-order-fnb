import api from "./axios";
import {
	AuthResponse,
	ApiResponse,
	User,
	ForgotPasswordInput,
	ResetPasswordInput,
	VerifyEmailInput,
	UpdateProfileInput,
} from "@/types/user";

export async function login(email: string, password: string): Promise<AuthResponse> {
	const res = await api.post<AuthResponse>("/login", {
		email,
		password,
	});

	return res.data;
}

export async function me(): Promise<ApiResponse<{ user: User }>> {
	const res = await api.get<ApiResponse<{ user: User }>>("/users/me");
	return res.data;
}

export async function registerUser(
	email: string,
	password: string,
	name?: string
): Promise<ApiResponse> {
	const res = await api.post<ApiResponse>("/auth/register", {
		email,
		password,
		name,
	});

	return res.data;
}

export async function logout(): Promise<void> {
	await api.post("/auth/logout");
}

export async function verifyEmail(token: string): Promise<ApiResponse> {
	const res = await api.post<ApiResponse>("/auth/verify-email", { token });
	return res.data;
}

export async function forgotPassword(email: string): Promise<ApiResponse> {
	const res = await api.post<ApiResponse>("/auth/forgot-password", { email });
	return res.data;
}

export async function resetPassword(token: string, password: string): Promise<ApiResponse> {
	const res = await api.post<ApiResponse>("/auth/reset-password", { token, password });
	return res.data;
}

export async function updateProfile(name?: string): Promise<ApiResponse<{ user: User }>> {
	const res = await api.patch<ApiResponse<{ user: User }>>("/users/me", { name });
	return res.data;
}
