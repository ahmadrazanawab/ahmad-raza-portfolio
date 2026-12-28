"use client";

import axios from "axios";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await axios.post("/api/admin/login", { email, password });
            router.replace("/ahmad-admin/overview");
        } catch (requestError) {
            setError(
                axios.isAxiosError(requestError)
                    ? requestError.response?.data?.error || "Unable to sign in."
                    : "Unable to sign in.",
            );
            setSubmitting(false);
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#f7f8f4] px-4 py-24">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md rounded-3xl border border-[#e1e7df] bg-white p-7 shadow-[0_20px_60px_rgba(23,54,45,0.1)] sm:p-9"
            >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#47765c]">Admin</p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#20372d]">Sign in</h1>
                <p className="mt-2 text-sm leading-6 text-[#68766d]">Sign in to manage contact messages.</p>

                <label className="mt-7 block text-sm font-medium text-[#3d5148]">
                    Email
                    <input
                        required
                        type="email"
                        autoComplete="username"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#dce5d8] px-4 py-3 outline-none focus:border-[#47765c]"
                    />
                </label>

                <label className="mt-4 block text-sm font-medium text-[#3d5148]">
                    Password
                    <input
                        required
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#dce5d8] px-4 py-3 outline-none focus:border-[#47765c]"
                    />
                </label>

                {error && <p role="alert" className="mt-4 text-sm text-[#a9483f]">{error}</p>}

                <button
                    type="submit"
                    disabled={submitting}
                    className="mt-6 w-full rounded-full bg-[#17362d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285444] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {submitting ? "Signing in..." : "Sign in"}
                </button>
            </form>
        </main>
    );
}
