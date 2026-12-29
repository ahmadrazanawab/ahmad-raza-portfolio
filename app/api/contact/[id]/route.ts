import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "../../lib/admin-auth";
import { ContactStoreError, deleteMessage, getMessageById, updateMessage } from "../../lib/contact-store";
import { contactSchema } from "../../validate-schema/contact-validate";

export const runtime = "nodejs";

const idSchema = z.string().uuid();
const noStoreHeaders = { "Cache-Control": "no-store, max-age=0" };

type RouteContext = { params: Promise<{ id: string }> };

function unauthorized() {
    return NextResponse.json(
        { success: false, error: "Unauthorized." },
        { status: 401, headers: noStoreHeaders },
    );
}

async function getAuthorizedId(context: RouteContext) {
    if (!(await isAdminAuthenticated())) {
        return { response: unauthorized() };
    }

    const { id } = await context.params;
    if (!idSchema.safeParse(id).success) {
        return {
            response: NextResponse.json(
                { success: false, error: "Invalid message ID." },
                { status: 400 },
            ),
        };
    }

    return { id };
}

export async function GET(_request: Request, context: RouteContext) {
    const authorized = await getAuthorizedId(context);
    if ("response" in authorized) {
        return authorized.response;
    }

    try {
        const message = await getMessageById(authorized.id);
        if (!message) {
            return NextResponse.json(
                { success: false, error: "Message not found." },
                { status: 404, headers: noStoreHeaders },
            );
        }
        return NextResponse.json({ success: true, data: message }, { headers: noStoreHeaders });
    } catch (error) {
        console.error("CONTACT READ ERROR:", error);
        return NextResponse.json(
            { success: false, error: "Unable to load the contact message." },
            { status: 500, headers: noStoreHeaders },
        );
    }
}

export async function PATCH(request: Request, context: RouteContext) {
    const authorized = await getAuthorizedId(context);
    if ("response" in authorized) {
        return authorized.response;
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ success: false, error: "Request body must be valid JSON." }, { status: 400 });
    }

    const parsedBody = contactSchema.safeParse(body);
    if (!parsedBody.success) {
        return NextResponse.json(
            {
                success: false,
                error: "Contact message validation failed.",
                details: parsedBody.error.flatten().fieldErrors,
            },
            { status: 422 },
        );
    }

    try {
        const message = await updateMessage(authorized.id, parsedBody.data);
        if (!message) {
            return NextResponse.json({ success: false, error: "Message not found." }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: message });
    } catch (error) {
        if (error instanceof ContactStoreError && error.code === "CORRUPT_FILE") {
            console.error("CONTACT STORE ERROR:", error);
            return NextResponse.json({ success: false, error: "Contact message storage requires repair." }, { status: 500 });
        }
        console.error("CONTACT UPDATE ERROR:", error);
        return NextResponse.json({ success: false, error: "Unable to update the contact message." }, { status: 500 });
    }
}

export async function DELETE(_request: Request, context: RouteContext) {
    const authorized = await getAuthorizedId(context);
    if ("response" in authorized) {
        return authorized.response;
    }

    try {
        const message = await deleteMessage(authorized.id);
        if (!message) {
            return NextResponse.json({ success: false, error: "Message not found." }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: message });
    } catch (error) {
        if (error instanceof ContactStoreError && error.code === "CORRUPT_FILE") {
            console.error("CONTACT STORE ERROR:", error);
            return NextResponse.json({ success: false, error: "Contact message storage requires repair." }, { status: 500 });
        }
        console.error("CONTACT DELETE ERROR:", error);
        return NextResponse.json({ success: false, error: "Unable to delete the contact message." }, { status: 500 });
    }
}
