import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "../lib/admin-auth";
import { createMessage, ContactStoreError, listMessages } from "../lib/contact-store";
import { contactSchema } from "../validate-schema/contact-validate";

export const runtime = "nodejs";

const noStoreHeaders = { "Cache-Control": "no-store, max-age=0" };

export async function GET() {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json(
            { success: false, error: "Unauthorized." },
            { status: 401, headers: noStoreHeaders },
        );
    }

    try {
        const messages = await listMessages();
        return NextResponse.json({ success: true, data: messages }, { headers: noStoreHeaders });
    } catch (error) {
        console.error("CONTACT LIST ERROR:", error);
        return NextResponse.json(
            { success: false, error: "Unable to load contact messages." },
            { status: 500, headers: noStoreHeaders },
        );
    }
}

export async function POST(request: Request) {
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            { success: false, error: "Request body must be valid JSON." },
            { status: 400 },
        );
    }

    const parsedBody = contactSchema.safeParse(body);
    if (!parsedBody.success) {
        return NextResponse.json(
            {
                success: false,
                error: "Contact form validation failed.",
                details: parsedBody.error.flatten().fieldErrors,
            },
            { status: 422 },
        );
    }

    try {
        const message = await createMessage(parsedBody.data);
        return NextResponse.json({ success: true, data: message }, { status: 201 });
    } catch (error) {
        if (error instanceof ContactStoreError && error.code === "CORRUPT_FILE") {
            console.error("CONTACT STORE ERROR:", error);
            return NextResponse.json(
                { success: false, error: "Contact message storage requires repair." },
                { status: 500 },
            );
        }

        console.error("CONTACT SUBMISSION ERROR:", error);
        return NextResponse.json(
            { success: false, error: "Unable to save the contact message." },
            { status: 500 },
        );
    }
}
