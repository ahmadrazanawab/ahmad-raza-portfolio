import { createHmac } from "node:crypto";
import { cookies } from "next/headers";

const sessionCookieName = "portfolio-admin-session";
const sessionDurationSeconds = 8 * 60 * 60;

interface AdminConfiguration {
    email: string;
    password: string;
    sessionSecret: string;
}

interface AdminSession {
    sub: string;
    exp: number;
}

export class AdminAuthConfigurationError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "AdminAuthConfigurationError";
    }
}

function getAdminConfiguration(): AdminConfiguration {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    const sessionSecret = process.env.SESSION_SECRET;

    if (!email || !password || !sessionSecret || sessionSecret.length < 32) {
        throw new AdminAuthConfigurationError(
            "Set ADMIN_EMAIL, ADMIN_PASSWORD, and a SESSION_SECRET of at least 32 characters.",
        );
    }

    return { email, password, sessionSecret };
}

function signPayload(payload: string, secret: string): string {
    return createHmac("sha256", secret).update(payload).digest("base64url");
}

export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
    const configuration = getAdminConfiguration();
    return email.trim().toLowerCase() === configuration.email && password === configuration.password;
}

export function createAdminSessionToken(): string {
    const configuration = getAdminConfiguration();
    const payload = Buffer.from(
        JSON.stringify({
            sub: configuration.email,
            exp: Math.floor(Date.now() / 1000) + sessionDurationSeconds,
        } satisfies AdminSession),
    ).toString("base64url");

    return `${payload}.${signPayload(payload, configuration.sessionSecret)}`;
}

export async function isAdminAuthenticated(): Promise<boolean> {
    let configuration: AdminConfiguration;
    try {
        configuration = getAdminConfiguration();
    } catch (error) {
        if (error instanceof AdminAuthConfigurationError) {
            return false;
        }
        throw error;
    }

    const token = (await cookies()).get(sessionCookieName)?.value;
    if (!token) {
        return false;
    }

    const [payload, signature, extra] = token.split(".");
    if (!payload || !signature || extra !== undefined) {
        return false;
    }

    const expectedSignature = signPayload(payload, configuration.sessionSecret);
    if (signature !== expectedSignature) {
        return false;
    }

    try {
        const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as AdminSession;
        return session.sub === configuration.email && Number.isInteger(session.exp) && session.exp > Date.now() / 1000;
    } catch {
        return false;
    }
}

export const adminSessionCookie = {
    name: sessionCookieName,
    maxAge: sessionDurationSeconds,
};
