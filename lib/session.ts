import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function getSession() {
	const cookieStore = await cookies();
	const token = cookieStore.get("access_token");

	if (!token) {
		return null;
	}

	try {
		const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/users/me`, {
			method: "GET",
			headers: {
				Cookie: `access_token=${token.value}`,
			},
			cache: "no-store",
		});

		if (!response.ok) {
			return null;
		}

		const res = await response.json();
		return res.data;
	} catch {
		return null;
	}
}

export async function requireAuth() {
	const session = await getSession();

	if (!session) {
		redirect("/login");
	}

	return session;
}