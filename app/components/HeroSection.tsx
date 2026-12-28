import { ArrowRight, ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

const HeroSection = () => {
    const skills = [
        "TypeScript",
        "Next.js",
        "React",
        "Node.js",
        "MongoDB",
        "TailwindCSS",
    ];

    const stats = [
        { value: "1+ Year", label: "Professional Experience", icon: "💼" },
        { value: "20+", label: "Projects Built", icon: "🚀" },
        { value: "Open", label: "To Opportunities", icon: "✨" },
    ];

    return (
        <section className="relative isolate overflow-hidden bg-[#f7f8f4] px-4 pb-14 pt-28 sm:px-6 sm:pb-20 sm:pt-36 lg:px-8 lg:pb-24">
            <div className="pointer-events-none absolute -right-36 -top-32 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#dce9d8]/60 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-48 -left-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#e7e6d5]/60 blur-3xl" />

            <div className="mx-auto max-w-7xl">
                <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
                    <div className="max-w-3xl">
                        <div className="mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#d6e0d4] bg-white/70 px-4 py-2">
                            <span className="h-2 w-2 rounded-full bg-[#75a87b] shadow-[0_0_0_4px_rgba(117,168,123,0.12)]" />
                            <span className="min-w-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#456b57] sm:text-sm">
                                Welcome to my portfolio
                            </span>
                        </div>

                        <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.055em] text-[#172a24] sm:text-6xl lg:text-7xl">
                            Hi, I&apos;m{" "}
                            <span className="font-serif font-medium italic text-[#47765c]">
                                Ahmad Raza
                            </span>
                        </h1>

                        <h2 className="mt-7 max-w-2xl text-xl font-medium leading-snug tracking-tight text-[#3d5148] sm:text-2xl lg:text-[1.75rem]">
                            Full Stack Developer & Creative Problem Solver
                        </h2>

                        <div className="mt-5 max-w-xl space-y-2 text-base leading-7 text-[#65736a] sm:text-lg">
                            <p>
                                Building modern, scalable web applications with cutting-edge technologies.
                            </p>
                            <p>
                                Specializing in <span className="font-semibold text-[#294c3c]">MERN Stack</span>,{" "}
                                <span className="font-semibold text-[#294c3c]">Next.js</span>, and{" "}
                                <span className="font-semibold text-[#294c3c]">TypeScript</span>.
                            </p>
                        </div>

                        <div className="mt-7 flex flex-wrap gap-2">
                            {skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="rounded-full border border-[#dbe2d9] bg-white/80 px-3.5 py-2 text-xs font-medium text-[#46584e] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9bb8a1] hover:bg-white sm:text-sm"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>

                        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                            <a
                                href="/resume/Md_Ahmad_Raza_Resume_28-12-2026.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#17362d] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(23,54,45,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#245342] hover:shadow-[0_16px_34px_rgba(23,54,45,0.2)]"
                            >
                                View Resume
                                <ArrowRight className="h-4 w-4" />
                            </a>
                            <Link
                                href="/project"
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#cbd6cc] bg-white/70 px-6 py-3 text-sm font-semibold text-[#294c3c] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8aa992] hover:bg-white"
                            >
                                See Projects
                                <ExternalLink className="h-4 w-4" />
                            </Link>
                        </div>

                        <div className="mt-8 flex items-center gap-3">
                            <a
                                href="https://github.com/ahmadrazanawab/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8e0d7] bg-white/70 text-[#42584b] transition-all hover:-translate-y-0.5 hover:border-[#87a891] hover:text-[#17362d]"
                            >
                                <Github className="h-[18px] w-[18px]" />
                            </a>
                            <a
                                href="https://www.linkedin.com/feed/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8e0d7] bg-white/70 text-[#42584b] transition-all hover:-translate-y-0.5 hover:border-[#87a891] hover:text-[#17362d]"
                            >
                                <Linkedin className="h-[18px] w-[18px]" />
                            </a>
                            <a
                                href="mailto:ahmadrazanawab@gmail.com"
                                aria-label="Email"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8e0d7] bg-white/70 text-[#42584b] transition-all hover:-translate-y-0.5 hover:border-[#87a891] hover:text-[#17362d]"
                            >
                                <Mail className="h-[18px] w-[18px]" />
                            </a>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
                        <div className="absolute -inset-4 rounded-[2rem] bg-[#dfe8dc]/70 blur-2xl" />
                        <div className="relative overflow-hidden rounded-[1.75rem] bg-[#17362d] p-6 text-white shadow-[0_30px_90px_rgba(23,54,45,0.2)] sm:p-8">
                            <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-white/10" />
                            <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border border-white/10" />
                            <div className="relative">
                                <div className="flex items-center justify-between border-b border-white/10 pb-5" aria-hidden="true">
                                    <div className="flex items-center gap-2">
                                        <span className="h-2.5 w-2.5 rounded-full bg-[#d3f36b]" />
                                        <span className="h-2 w-2 rounded-full bg-white/25" />
                                    </div>
                                    <span className="h-1 w-12 rounded-full bg-white/20" />
                                </div>

                                <div className="grid grid-cols-3 divide-x divide-white/10 py-8 sm:py-10">
                                    {stats.map((stat) => (
                                        <div key={stat.label} className="px-3 first:pl-0 last:pr-0">
                                            <span className="text-lg" aria-hidden="true">{stat.icon}</span>
                                            <p className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                                                {stat.value}
                                            </p>
                                            <p className="mt-1 text-[11px] leading-4 text-white/55 sm:text-xs">
                                                {stat.label}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 flex flex-col gap-3 border-t border-[#dce2d9] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-[#68766d]">Interested in working together?</p>
                    <a
                        href="mailto:contact@example.com"
                        className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#315d49] transition-colors hover:text-[#17362d]"
                    >
                        Get in Touch
                        <ArrowRight className="h-4 w-4" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
