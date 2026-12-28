"use client";

import React, { useState } from "react";
import { User, Code2, Target, Zap, BookOpen, Lightbulb } from "lucide-react";

export default function AboutSection() {
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);


    const highlights = [
        {
            id: 1,
            icon: User,
            title: "Professional Experience",
            desc: "1+ year of professional experience as a Full Stack Developer, working with modern web technologies and real-world applications.",
            color: "from-cyan-500 to-blue-500",
        },
        {
            id: 2,
            icon: Code2,
            title: "Full Stack Skills",
            desc: "React.js, Next.js, TypeScript, Tailwind CSS, Node.js, Express.js, MongoDB, PostgreSQL, REST APIs, Git & GitHub.",
            color: "from-blue-500 to-purple-500",
        },
        {
            id: 3,
            icon: Target,
            title: "Currently Seeking",
            desc: "Open to full-time software development opportunities where I can contribute my skills, learn continuously, and grow as a Full Stack Developer.",
            color: "from-purple-500 to-pink-500",
        },
    ];
    // const skills = [
    //     { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    //     { category: "Backend", items: ["Node.js", "Express", "MongoDB", "REST APIs"] },
    //     { category: "Tools", items: ["Git", "GitHub", "VS Code", "Figma"] },
    // ];

    const skills = [
        {
            category: "Frontend",
            items: [
                "HTML5",
                "CSS3",
                "JavaScript",
                "React.js",
                "Next.js",
                "TypeScript",
                "Tailwind CSS",
                "shadcn/ui",
                "Redux Toolkit",
                "React Hook Form",
                "Zod",
            ],
        },
        {
            category: "Backend",
            items: [
                "Node.js",
                "Express.js",
                "REST APIs",
                "JWT Authentication",
                "Role-Based Access Control",
                "Nodemailer",
                "Cloudinary",
            ],
        },
        {
            category: "Databases",
            items: [
                "MongoDB",
                "MongoDB Atlas",
                "Mongoose",
                "PostgreSQL",
                "Prisma",
                "MySQL",
            ],
        },
        {
            category: "State & Data",
            items: [
                "Redux Toolkit",
                "Context API",
                "TanStack Query",
                "Axios",
                "SWR",
            ],
        },
        {
            category: "Tools & Development",
            items: [
                "Git",
                "GitHub",
                "VS Code",
                "Postman",
                "npm",
                "Vite",
                "ESLint",
                "Prettier",
            ],
        },
        {
            category: "Deployment & Services",
            items: [
                "Vercel",
                "GitHub",
                "MongoDB Atlas",
                "Neon",
                "Cloudinary",
            ],
        },
        {
            category: "Programming & CS",
            items: [
                "JavaScript",
                "TypeScript",
                "Java",
                "Python",
                "OOP",
                "Data Structures & Algorithms",
                "Problem Solving",
            ],
        },
    ];
    return (
        <section className="relative w-full bg-white px-4 py-20 sm:px-6 sm:py-24 lg:py-28">
            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <div className="mb-14 text-center sm:mb-16">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#52745e] sm:text-sm">
                        Know me better
                    </span>
                    <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[#172a24] sm:text-5xl">
                        About <span className="font-serif font-medium italic text-[#47765c]">Me</span>
                    </h2>
                    <div className="mx-auto mt-5 h-px w-16 bg-[#96ae98]" />
                </div>

                {/* Content */}
                <div className="mb-16 grid gap-6 lg:grid-cols-3 lg:gap-8">
                    {/* Left */}
                    <div className="space-y-4 lg:col-span-2">
                        {[
                            {
                                icon: Lightbulb,
                                text: (
                                    <>
                                        I am a passionate{" "}
                                        <span className="font-semibold text-cyan-700">
                                            Full Stack Developer
                                        </span>{" "}
                                        with{" "}
                                        <span className="font-semibold text-cyan-700">
                                            1+ year of professional experience
                                        </span>{" "}
                                        at Al-Mawa International (OPC) Limited, where I worked on
                                        scalable and user-friendly web applications.
                                    </>
                                ),
                            },
                            {
                                icon: Code2,
                                text: (
                                    <>
                                        My core tech stack includes{" "}
                                        <span className="font-semibold text-blue-700">
                                            React.js, Next.js, TypeScript, and Tailwind CSS
                                        </span>{" "}
                                        for frontend development, along with{" "}
                                        <span className="font-semibold text-cyan-700">
                                            Node.js, Express.js, MongoDB, and PostgreSQL
                                        </span>{" "}
                                        for backend development.
                                    </>
                                ),
                            },
                            {
                                icon: BookOpen,
                                text: (
                                    <>
                                        I am currently pursuing my{" "}
                                        <span className="font-semibold text-purple-700">
                                            MCA (3rd Semester)
                                        </span>{" "}
                                        from Dr. P. A. Inamdar University, while continuously
                                        strengthening my development and problem-solving skills.
                                    </>
                                ),
                            },
                            {
                                icon: Zap,
                                text: (
                                    <>
                                        I am currently{" "}
                                        <span className="font-semibold text-pink-600">
                                            looking for a full-time software development opportunity
                                        </span>{" "}
                                        where I can contribute my skills, gain experience, and grow
                                        as a full-stack engineer.
                                    </>
                                ),
                            },
                        ].map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={i}
                                    className="flex gap-4 rounded-2xl border border-[#e1e7df] bg-[#fbfcf9] p-5 shadow-[0_8px_24px_rgba(27,51,39,0.035)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c5d5c7] hover:shadow-[0_14px_32px_rgba(27,51,39,0.08)] sm:p-6"
                                >
                                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e8efe7]">
                                        <Icon className="h-5 w-5 text-[#47765c]" />
                                    </span>
                                    <p className="text-sm leading-7 text-[#59675e] sm:text-base">{item.text}</p>
                                </div>
                            );
                        })}
                    </div>

                    {/* Right Highlights */}
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                        {highlights.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.id}
                                    onMouseEnter={() => setHoveredCard(item.id)}
                                    onMouseLeave={() => setHoveredCard(null)}
                                    className="group relative overflow-hidden rounded-2xl border border-[#e1e7df] bg-white p-5 shadow-[0_8px_24px_rgba(27,51,39,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c5d5c7] hover:shadow-[0_18px_38px_rgba(27,51,39,0.1)] sm:p-6"
                                >
                                    <div
                                        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} shadow-sm`}
                                    >
                                        <Icon className="h-5 w-5 text-white" />
                                    </div>

                                    <h3 className="mb-2 text-base font-semibold tracking-tight text-[#20372d] sm:text-lg">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm leading-6 text-[#68766d]">{item.desc}</p>

                                    <div
                                        className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${item.color} transition-all duration-300`}
                                        style={{ width: hoveredCard === item.id ? "100%" : "0%" }}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Skills */}
                <div className="border-t border-[#e1e7df] pt-12 sm:pt-14">
                    <h3 className="mb-9 text-center text-2xl font-semibold tracking-tight text-[#20372d] sm:mb-10">
                        Technical Skills
                    </h3>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {skills.map((group, i) => (
                            <div
                                key={i}
                                className="rounded-2xl border border-[#e1e7df] bg-[#fbfcf9] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#c5d5c7] hover:shadow-[0_14px_32px_rgba(27,51,39,0.07)] sm:p-6"
                            >
                                <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#365642]">{group.category}</h4>
                                <div className="flex flex-wrap gap-2">
                                    {group.items.map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-lg border border-[#e5e9e2] bg-white px-3 py-1.5 text-xs font-medium text-[#59675e] transition-colors hover:border-[#b8cdbb] hover:bg-[#edf3eb] hover:text-[#315d49] sm:text-sm"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
