import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-[#14251f] px-4 py-12 text-[#f3f4ec] sm:px-6 sm:py-14 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.8fr_0.6fr] lg:gap-8">
                    <div>
                        <h2 className="text-2xl font-semibold tracking-tight text-white">Ahmad Raza</h2>
                        <p className="mt-2 text-sm text-[#b2c0b5]">
                            Full Stack Developer • MERN + TypeScript
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-3 text-sm font-semibold text-white">Contact</h3>
                        <address className="space-y-2 text-sm not-italic leading-6 text-[#b2c0b5]">
                            <p>📍 Pune, Maharashtra, India</p>
                            <p>
                                📧{" "}
                                <a
                                    href="mailto:ahmad.raza.dev@gmail.com"
                                    className="transition-colors hover:text-[#d3f36b]"
                                >
                                    ahmadrazanawab@gmail.com
                                </a>
                            </p>
                            <p>
                                📞{" "}
                                <a
                                    href="tel:+919123456789"
                                    className="transition-colors hover:text-[#d3f36b]"
                                >
                                    +91 9185252899
                                </a>
                            </p>
                        </address>
                    </div>

                    <nav aria-label="Footer navigation">
                        <ul className="flex flex-col gap-2 text-sm text-[#b2c0b5]">
                            <li>
                                <Link href="/" className="transition-colors hover:text-[#d3f36b]">Home</Link>
                            </li>
                            <li>
                                <Link href="/about" className="transition-colors hover:text-[#d3f36b]">About</Link>
                            </li>
                            <li>
                                <Link href="/project" className="transition-colors hover:text-[#d3f36b]">Projects</Link>
                            </li>
                            <li>
                                <Link href="/contact" className="transition-colors hover:text-[#d3f36b]">Contact</Link>
                            </li>
                             <li>
                                <Link href="/ahmad-admin/overview" className="transition-colors hover:text-[#d3f36b]">Admin Dashboard</Link>
                            </li>
                        </ul>
                    </nav>

                    <div className="flex items-start gap-3">
                        <a
                            href="https://github.com/ahmadrazanawab"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#c5d0c7] transition-all hover:-translate-y-0.5 hover:border-[#d3f36b]/50 hover:text-[#d3f36b]"
                        >
                            <FaGithub />
                        </a>
                        <a
                            href="https://linkedin.com/in/yourprofile"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#c5d0c7] transition-all hover:-translate-y-0.5 hover:border-[#d3f36b]/50 hover:text-[#d3f36b]"
                        >
                            <FaLinkedin />
                        </a>
                        <a
                            href="mailto:your.email@example.com"
                            aria-label="Email"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#c5d0c7] transition-all hover:-translate-y-0.5 hover:border-[#d3f36b]/50 hover:text-[#d3f36b]"
                        >
                            <FaEnvelope />
                        </a>
                    </div>
                </div>

                <div className="pt-6 text-center text-xs text-[#8fa095] sm:text-sm">
                    <p>
                        &copy; {new Date().getFullYear()}{" "}
                        <span className="font-medium text-[#d3f36b]">Ahmad Raza</span>. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
