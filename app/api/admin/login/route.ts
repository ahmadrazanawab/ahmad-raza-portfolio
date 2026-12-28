import { NextResponse } from "next/server";
import { z } from "zod";
import {
    adminSessionCookie,
    AdminAuthConfigurationError,
    createAdminSessionToken,
    verifyAdminCredentials,
} from "../../lib/admin-auth";
import { cookies } from "next/headers";

export const runtime = "nodejs";

const loginSchema = z.object({
    email: z.string().trim().email().max(254),
    password: z.string().min(1).max(1024),
}).strict();

export async function POST(request: Request) {
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ success: false, error: "Request body must be valid JSON." }, { status: 400 });
    }

    const parsedBody = loginSchema.safeParse(body);
    if (!parsedBody.success) {
        return NextResponse.json({ success: false, error: "Enter a valid email and password." }, { status: 422 });
    }

    try {
        const authenticated = await verifyAdminCredentials(parsedBody.data.email, parsedBody.data.password);
        if (!authenticated) {
            return NextResponse.json({ success: false, error: "Invalid email or password." }, { status: 401 });
        }

        const cookieStore = await cookies();
        cookieStore.set(adminSessionCookie.name, createAdminSessionToken(), {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: adminSessionCookie.maxAge,
        });
        return NextResponse.json({ success: true });
    } catch (error) {
        if (error instanceof AdminAuthConfigurationError) {
            console.error("ADMIN AUTH CONFIGURATION ERROR:", error.message);
            return NextResponse.json(
                { success: false, error: "Admin authentication is not configured correctly." },
                { status: 503 },
            );
        }
        console.error("ADMIN LOGIN ERROR:", error);
        return NextResponse.json({ success: false, error: "Unable to sign in." }, { status: 500 });
    }
}
