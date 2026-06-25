export interface User {
	id: string;
	email: string;
	name: string | null;
	role: "USER" | "ADMIN";
	isEmailVerified: boolean;
	createdAt: string;
	updatedAt: string;
}

export type LoginInput = {
	email: string;
	password: string;
};

export type RegisterInput = {
	email: string;
	password: string;
	name?: string;
};

export type AuthResponse = {
	success: boolean;
	data: {
		accessToken: string;
		user: User;
	};
	message?: string;
};

export type ApiResponse<T = any> = {
	success: boolean;
	data: T;
	message?: string;
};

export type ForgotPasswordInput = {
	email: string;
};

export type ResetPasswordInput = {
	token: string;
	password: string;
};

export type VerifyEmailInput = {
	token: string;
};

export type UpdateProfileInput = {
	name?: string;
};
