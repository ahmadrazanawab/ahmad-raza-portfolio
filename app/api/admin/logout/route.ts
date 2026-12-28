import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { adminSessionCookie } from "../../lib/admin-auth";

export const runtime = "nodejs";

export async function POST() {
    const cookieStore = await cookies();
    cookieStore.set(adminSessionCookie.name, "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
    });
    return NextResponse.json({ success: true });
}
