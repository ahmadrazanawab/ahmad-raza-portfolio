"use client";

import axios from "axios";
import React, { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Message {
    id: string;
    name: string;
    phone: string;
    email: string;
    subject: string;
    message: string;
}

type MessageForm = Omit<Message, "id">;

const emptyForm: MessageForm = {
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
};

const Page = () => {
    const router = useRouter();
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [notice, setNotice] = useState("");
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editForm, setEditForm] = useState<MessageForm>(emptyForm);

    useEffect(() => {
        const getAllMessages = async () => {
            try {
                const response = await axios.get("/api/contact");
                setMessages(response.data.data);
            } catch (error) {
                if (axios.isAxiosError(error) && error.response?.status === 401) {
                    router.replace("/ahmad-admin/login");
                    return;
                }
                setLoadError("Unable to load contact messages. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        void getAllMessages();
    }, [router]);

    const beginEdit = (message: Message) => {
        setEditingId(message.id);
        setEditForm({
            name: message.name,
            email: message.email,
            phone: message.phone,
            subject: message.subject,
            message: message.message,
        });
        setNotice("");
    };

    const handleUpdateMessage = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!editingId) {
            return;
        }

        try {
            const response = await axios.patch(`/api/contact/${editingId}`, editForm);
            setMessages((current) =>
                current.map((message) => message.id === editingId ? response.data.data : message),
            );
            setEditingId(null);
            setNotice("Message updated.");
        } catch (error) {
            setNotice(
                axios.isAxiosError(error)
                    ? error.response?.data?.error || "Unable to update the message."
                    : "Unable to update the message.",
            );
        }
    };

    const handleDeleteMessage = async (id: string) => {
        if (!window.confirm("Delete this contact message? This cannot be undone.")) {
            return;
        }

        try {
            await axios.delete(`/api/contact/${id}`);
            setMessages((current) => current.filter((message) => message.id !== id));
            setNotice("Message deleted.");
        } catch (error) {
            setNotice(
                axios.isAxiosError(error)
                    ? error.response?.data?.error || "Unable to delete the message."
                    : "Unable to delete the message.",
            );
        }
    };

    const handleLogout = async () => {
        try {
            await axios.post("/api/admin/logout");
            router.replace("/ahmad-admin/login");
        } catch {
            setNotice("Unable to sign out. Please try again.");
        }
    };

    return (
        <div className="min-h-screen bg-[#f7f8f4] px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 flex items-center justify-between gap-4 rounded-[1.75rem] bg-[#17362d] p-6 shadow-[0_20px_60px_rgba(23,54,45,0.12)] sm:mb-10 sm:p-9">
                    <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#c5dbb9] sm:text-sm">
                            Admin Dashboard
                        </p>
                        <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4ec] sm:text-4xl lg:text-5xl">
                            Contact Messages
                        </h1>
                        <p className="mt-3 text-sm leading-6 text-white/70 sm:text-base">
                            View and manage messages received from your website.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="shrink-0 rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                        Sign out
                    </button>
                </div>

                {notice && (
                    <p role="status" aria-live="polite" className="mb-5 rounded-xl bg-white p-4 text-sm text-[#20372d]">
                        {notice}
                    </p>
                )}

                {loading ? (
                    <div className="rounded-2xl border border-[#e1e7df] bg-white p-8 text-center text-[#68766d]">
                        Loading messages...
                    </div>
                ) : loadError ? (
                    <div role="alert" className="rounded-2xl border border-[#e1e7df] bg-white p-8 text-center text-[#a9483f]">
                        {loadError}
                    </div>
                ) : messages.length === 0 ? (
                    <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-[#e1e7df] bg-white p-8 shadow-[0_8px_24px_rgba(27,51,39,0.035)]">
                        <div className="text-center">
                            <h2 className="text-xl font-semibold tracking-tight text-[#20372d]">No messages found</h2>
                            <p className="mt-2 text-sm text-[#68766d]">You don&apos;t have any contact messages yet.</p>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {messages.map((message) => (
                            <article
                                key={message.id}
                                className="group flex flex-col rounded-2xl border border-[#e1e7df] bg-white p-5 shadow-[0_8px_24px_rgba(27,51,39,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#c5d5c7] hover:shadow-[0_18px_38px_rgba(27,51,39,0.1)] sm:p-6"
                            >
                                {editingId === message.id ? (
                                    <form onSubmit={handleUpdateMessage} className="flex flex-1 flex-col gap-3">
                                        {([
                                            ["name", "Name"],
                                            ["email", "Email"],
                                            ["phone", "Phone"],
                                            ["subject", "Subject"],
                                        ] as const).map(([field, label]) => (
                                            <label key={field} className="text-xs font-semibold text-[#68766d]">
                                                {label}
                                                <input
                                                    required
                                                    value={editForm[field]}
                                                    onChange={(event) => setEditForm({ ...editForm, [field]: event.target.value })}
                                                    className="mt-1 w-full rounded-lg border border-[#dce5d8] px-3 py-2 text-sm font-normal text-[#20372d]"
                                                />
                                            </label>
                                        ))}
                                        <label className="text-xs font-semibold text-[#68766d]">
                                            Message
                                            <textarea
                                                required
                                                rows={5}
                                                value={editForm.message}
                                                onChange={(event) => setEditForm({ ...editForm, message: event.target.value })}
                                                className="mt-1 w-full rounded-lg border border-[#dce5d8] px-3 py-2 text-sm font-normal text-[#20372d]"
                                            />
                                        </label>
                                        <div className="mt-auto flex gap-2 pt-2">
                                            <button type="submit" className="flex-1 rounded-full bg-[#17362d] px-4 py-2.5 text-sm font-semibold text-white">
                                                Save
                                            </button>
                                            <button type="button" onClick={() => setEditingId(null)} className="rounded-full border border-[#dce5d8] px-4 py-2.5 text-sm font-semibold text-[#3d5148]">
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <>
                                        <div className="mb-5 flex items-start justify-between gap-3">
                                            <div className="min-w-0">
                                                <h2 className="truncate text-lg font-semibold tracking-tight text-[#20372d] sm:text-xl">
                                                    {message.name}
                                                </h2>
                                                <p className="mt-1 truncate text-sm text-[#3d5148]">{message.email}</p>
                                                <p className="mt-2 text-xs text-[#8a968c]">{message.subject}</p>
                                            </div>
                                            <span className="shrink-0 rounded-full border border-[#dce5d8] bg-[#edf3eb] px-3 py-1 text-xs font-medium text-[#47765c]">
                                                New
                                            </span>
                                        </div>

                                        <div className="mb-4 rounded-xl border border-[#edf0eb] bg-[#f8faf6] p-3">
                                            <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#87948a]">
                                                Phone
                                            </p>
                                            <p className="text-sm text-[#3d5148]">{message.phone}</p>
                                        </div>

                                        <div className="flex-1 rounded-xl border border-[#edf0eb] bg-[#f8faf6] p-4">
                                            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#87948a]">
                                                Message
                                            </p>
                                            <p className="break-words text-sm leading-6 text-[#59675e]">{message.message}</p>
                                        </div>

                                        <div className="mt-5 flex gap-2 border-t border-[#edf0eb] pt-4">
                                            <button
                                                type="button"
                                                onClick={() => beginEdit(message)}
                                                className="flex-1 rounded-full border border-[#dce5d8] px-4 py-2.5 text-sm font-semibold text-[#3d5148] transition hover:bg-[#edf3eb]"
                                            >
                                                Update
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => void handleDeleteMessage(message.id)}
                                                className="flex-1 rounded-full border border-[#f1d5d2] bg-[#fff7f6] px-4 py-2.5 text-sm font-semibold text-[#a9483f] transition hover:border-[#b64038] hover:bg-[#b64038] hover:text-white"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </>
                                )}
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Page;
