"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Home, User, Zap, FolderOpen } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const pathname = usePathname();

    const navLinks = [
        { label: "Home", to: "/", icon: Home },
        { label: "About", to: "/about", icon: User },
        { label: "Skills", to: "/skills", icon: Zap },
        { label: "Project", to: "/project", icon: FolderOpen },
    ];

    const handleNavClick = () => {
        setIsSidebarOpen(false);
    };

    return (
        <>
            <nav className="fixed inset-x-0 top-0 z-50 border-b border-[#20342d]/10 bg-[#f7f8f4]/90 backdrop-blur-xl">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-[4.5rem] items-center justify-between sm:h-20">
                        <Link href="/" className="group flex items-center gap-3" aria-label="Ahmad Raza home">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17362d] text-sm font-bold tracking-tight text-[#d3f36b] shadow-sm transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                                AR
                            </span>
                            <span className="text-lg font-semibold tracking-tight text-[#172a24] sm:text-xl">
                                Ahmad Raza
                            </span>
                        </Link>

                        <ul className="hidden items-center gap-1 md:flex">
                            {navLinks.map(({ label, to }) => {
                                const isActive = pathname === to;
                                return (
                                    <li key={to}>
                                        <Link
                                            href={to}
                                            className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                                                isActive
                                                    ? "bg-[#e6eddf] text-[#173c30]"
                                                    : "text-[#56635b] hover:bg-[#edf0e9] hover:text-[#173c30]"
                                            }`}
                                            aria-current={isActive ? "page" : undefined}
                                        >
                                            {label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>

                        <div className="flex items-center gap-3">
                            <Link
                                href="/contact"
                                className="hidden items-center gap-2 rounded-full bg-[#17362d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#245342] hover:shadow-md sm:inline-flex"
                            >
                                Get In Touch
                                <span aria-hidden="true">↗</span>
                            </Link>
                            <button
                                type="button"
                                onClick={() => setIsSidebarOpen(true)}
                                aria-label="Open menu"
                                aria-expanded={isSidebarOpen}
                                aria-controls="mobile-navigation"
                                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#20342d]/10 text-[#17362d] transition-colors hover:bg-[#e9eee7] md:hidden"
                            >
                                <Menu className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <div
                id="mobile-navigation"
                aria-hidden={!isSidebarOpen}
                inert={!isSidebarOpen}
                className={`fixed inset-y-0 right-0 z-[60] flex w-[min(22rem,88vw)] flex-col border-l border-[#20342d]/10 bg-[#f7f8f4] shadow-2xl transition-all duration-300 ease-out ${
                    isSidebarOpen ? "visible translate-x-0" : "invisible translate-x-full"
                }`}
            >
                <div className="flex items-center justify-between border-b border-[#20342d]/10 px-6 py-5">
                    <h3 className="text-lg font-semibold text-[#172a24]">Menu</h3>
                    <button
                        type="button"
                        onClick={() => setIsSidebarOpen(false)}
                        aria-label="Close menu"
                        className="flex h-10 w-10 items-center justify-center rounded-full text-[#34483f] transition-colors hover:bg-[#e9eee7]"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <ul className="flex flex-col gap-2 p-5">
                    {navLinks.map(({ label, to, icon: Icon }) => {
                        const isActive = pathname === to;
                        return (
                            <li key={to}>
                                <Link
                                    href={to}
                                    onClick={handleNavClick}
                                    aria-current={isActive ? "page" : undefined}
                                    className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-colors ${
                                        isActive
                                            ? "bg-[#e6eddf] text-[#173c30]"
                                            : "text-[#56635b] hover:bg-[#edf0e9] hover:text-[#173c30]"
                                    }`}
                                >
                                    <Icon className="h-5 w-5" />
                                    {label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                <div className="mt-auto border-t border-[#20342d]/10 p-5">
                    <Link
                        href="/contact"
                        onClick={handleNavClick}
                        className="block rounded-xl bg-[#17362d] px-4 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#245342]"
                    >
                        Get In Touch
                    </Link>
                </div>
            </div>

            {isSidebarOpen && (
                <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setIsSidebarOpen(false)}
                    className="fixed inset-0 z-[55] cursor-default bg-[#10211d]/35 backdrop-blur-[2px] md:hidden"
                />
            )}
        </>
    );
};

export default Navbar;
