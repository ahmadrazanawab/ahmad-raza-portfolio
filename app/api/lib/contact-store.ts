import { randomUUID } from "node:crypto";
import { mkdir, open, readFile, rename, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { z } from "zod";
import type { contactInput } from "../validate-schema/contact-validate";

const contactMessageSchema = z.object({
    id: z.string().uuid(),
    name: z.string(),
    email: z.string().email(),
    phone: z.string(),
    subject: z.string(),
    message: z.string(),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
}).strict();

const messageFileSchema = z.object({
    messages: z.array(contactMessageSchema),
}).strict();

export type ContactMessage = z.infer<typeof contactMessageSchema>;

type StoreErrorCode = "CORRUPT_FILE" | "LOCK_TIMEOUT";

export class ContactStoreError extends Error {
    constructor(message: string, public readonly code: StoreErrorCode) {
        super(message);
        this.name = "ContactStoreError";
    }
}

const dataFile = resolve(process.cwd(), "data", "messages.json");
const dataDirectory = dirname(dataFile);
const lockFile = join(dataDirectory, "messages.json.lock");
const lockTimeoutMs = 5_000;

const hasErrorCode = (error: unknown, code: string): boolean =>
    error instanceof Error && "code" in error && error.code === code;

const delay = (milliseconds: number) =>
    new Promise((resolve) => setTimeout(resolve, milliseconds));

async function acquireLock(): Promise<string> {
    await mkdir(dataDirectory, { recursive: true, mode: 0o700 });
    const token = randomUUID();
    const startedAt = Date.now();

    while (Date.now() - startedAt < lockTimeoutMs) {
        let handle;
        try {
            handle = await open(lockFile, "wx", 0o600);
            await handle.writeFile(token, "utf8");
            await handle.sync();
            await handle.close();
            return token;
        } catch (error) {
            if (handle) {
                await handle.close();
                await rm(lockFile, { force: true });
                throw error;
            }
            if (!hasErrorCode(error, "EEXIST")) {
                throw error;
            }

            await delay(25);
        }
    }

    throw new ContactStoreError("Timed out waiting for the contact message store.", "LOCK_TIMEOUT");
}

async function releaseLock(token: string): Promise<void> {
    try {
        const existingToken = await readFile(lockFile, "utf8");
        if (existingToken === token) {
            await rm(lockFile);
        }
    } catch (error) {
        if (!hasErrorCode(error, "ENOENT")) {
            throw error;
        }
    }
}

async function withStoreLock<T>(operation: () => Promise<T>): Promise<T> {
    const token = await acquireLock();
    try {
        return await operation();
    } finally {
        await releaseLock(token);
    }
}

async function writeMessages(messages: ContactMessage[]): Promise<void> {
    await mkdir(dirname(dataFile), { recursive: true, mode: 0o700 });
    const temporaryFile = join(dataDirectory, `messages.${randomUUID()}.tmp`);
    let handle;

    try {
        handle = await open(temporaryFile, "wx", 0o600);
        await handle.writeFile(`${JSON.stringify({ messages }, null, 2)}\n`, "utf8");
        await handle.sync();
        await handle.close();
        handle = undefined;
        await rename(temporaryFile, dataFile);
    } catch (error) {
        if (handle) {
            await handle.close();
        }
        await rm(temporaryFile, { force: true });
        throw error;
    }
}

async function readMessages(): Promise<ContactMessage[]> {
    let content: string;
    try {
        content = await readFile(dataFile, "utf8");
    } catch (error) {
        if (!hasErrorCode(error, "ENOENT")) {
            throw error;
        }

        await writeMessages([]);
        return [];
    }

    let parsedJson: unknown;
    try {
        parsedJson = JSON.parse(content);
    } catch {
        throw new ContactStoreError(
            "The contact message file contains malformed JSON and was not changed.",
            "CORRUPT_FILE",
        );
    }

    const parsedFile = messageFileSchema.safeParse(parsedJson);
    if (!parsedFile.success) {
        throw new ContactStoreError(
            "The contact message file has an invalid structure and was not changed.",
            "CORRUPT_FILE",
        );
    }

    return parsedFile.data.messages;
}

export async function listMessages(): Promise<ContactMessage[]> {
    return withStoreLock(readMessages);
}

export async function getMessageById(id: string): Promise<ContactMessage | null> {
    return withStoreLock(async () => {
        const messages = await readMessages();
        return messages.find((message) => message.id === id) ?? null;
    });
}

export async function createMessage(input: contactInput): Promise<ContactMessage> {
    return withStoreLock(async () => {
        const messages = await readMessages();
        const now = new Date().toISOString();
        const message: ContactMessage = {
            id: randomUUID(),
            ...input,
            createdAt: now,
            updatedAt: now,
        };
        await writeMessages([...messages, message]);
        return message;
    });
}

export async function updateMessage(
    id: string,
    input: contactInput,
): Promise<ContactMessage | null> {
    return withStoreLock(async () => {
        const messages = await readMessages();
        const index = messages.findIndex((message) => message.id === id);
        if (index === -1) {
            return null;
        }

        const updatedMessage: ContactMessage = {
            ...messages[index],
            ...input,
            updatedAt: new Date().toISOString(),
        };
        const updatedMessages = [...messages];
        updatedMessages[index] = updatedMessage;
        await writeMessages(updatedMessages);
        return updatedMessage;
    });
}

export async function deleteMessage(id: string): Promise<ContactMessage | null> {
    return withStoreLock(async () => {
        const messages = await readMessages();
        const message = messages.find((item) => item.id === id);
        if (!message) {
            return null;
        }

        await writeMessages(messages.filter((item) => item.id !== id));
        return message;
    });
}
