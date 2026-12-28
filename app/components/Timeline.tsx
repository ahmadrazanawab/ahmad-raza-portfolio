"use client";

import React, { useState } from "react";
import { Calendar, Briefcase, BookOpen, Award } from "lucide-react";

type TimelineItem = {
    year: string;
    title: string;
    org: string;
    desc: string;
    type: "work" | "education";
    icon: React.ElementType;
};

const timelineData: TimelineItem[] = [
    {
        year: "May 2025 – June 2026",
        title: "Full Stack Developer",
        org: "Al-Mawa International (OPC) Limited",
        desc: "Worked as a Full Stack Developer, developing and maintaining web applications using React.js, Next.js, TypeScript, Tailwind CSS, Node.js, Express.js, MongoDB, and REST APIs.",
        type: "work",
        icon: Briefcase,
    },
    {
        year: "2024 – Present",
        title: "Master of Computer Applications (MCA)",
        org: "Dr. P. A. Inamdar University, Pune",
        desc: "Currently pursuing MCA and strengthening skills in software development, databases, data structures, system design, and modern web technologies.",
        type: "education",
        icon: BookOpen,
    },
    {
        year: "2020 – 2023",
        title: "Bachelor of Computer Applications (BCA)",
        org: "Abeda Inamdar Senior College, Pune",
        desc: "Completed BCA with a foundation in programming, database management, data structures, web development, and software engineering.",
        type: "education",
        icon: Award,
    },
    {
        year: "2018 – 2020",
        title: "Higher Secondary (12th)",
        org: "Anglo Urdu Boy's High School & Junior College, Pune",
        desc: "Completed Higher Secondary education with a foundation in mathematics, computer science, and general academic studies.",
        type: "education",
        icon: Award,
    },
    {
        year: "2018",
        title: "Secondary School (10th)",
        org: "Insan High School, Kishanganj, Bihar",
        desc: "Completed secondary education and built a strong foundation for higher studies.",
        type: "education",
        icon: Award,
    },
];
export default function Timeline() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section className="w-full bg-[#14251f] px-4 py-20 sm:px-6 sm:py-24 lg:py-28">
            <div className="mx-auto max-w-5xl">
                {/* Header */}
                <div className="mb-14 text-center sm:mb-16">
                    <h2 className="mb-4 text-3xl font-semibold tracking-tight text-[#f4f4ec] md:text-5xl">
                        Experience & Education
                    </h2>
                    <p className="mx-auto max-w-2xl text-base leading-7 text-[#b2c0b5] sm:text-lg">
                        A comprehensive overview of my professional journey and educational background
                    </p>
                    <div className="mx-auto mt-6 h-px w-20 bg-[#b8d985]" />
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-[#98bf84]/80 via-[#658d77]/50 to-transparent md:left-1/2 md:-translate-x-1/2" />

                    {/* Timeline Items */}
                    <div className="space-y-8 sm:space-y-10">
                        {timelineData.map((item, index) => {
                            const Icon = item.icon;
                            const isLeft = index % 2 === 0;

                            return (
                                <div
                                    key={index}
                                    className="relative"
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                >
                                    {/* Dot */}
                                    <div                                     className="absolute left-5 top-5 z-20 flex h-10 w-10 -translate-x-1/2 items-center justify-center md:left-1/2 md:h-12 md:w-12">
                                        <div
                                            className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.type === "work"
                                                    ? "from-[#91b875] to-[#547d60]"
                                                    : "from-[#648d79] to-[#355d4c]"
                                                } flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#14251f] shadow-[0_0_0_1px_rgba(191,216,167,0.28)] transition-all duration-300 md:h-12 md:w-12 ${hoveredIndex === index ? "scale-110 shadow-[0_0_0_5px_rgba(191,216,167,0.12)]" : ""
                                                }`}
                                        >
                                            <Icon className="h-4 w-4 text-white md:h-5 md:w-5" />
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div
                                        className={`ml-12 md:ml-0 md:w-1/2 ${isLeft
                                                ? "md:pr-10 md:text-right"
                                                : "md:ml-auto md:pl-12"
                                            }`}
                                    >
                                        <div
                                            className={`rounded-2xl border bg-white/[0.045] p-5 backdrop-blur-sm transition-all duration-300 sm:p-7 ${item.type === "work"
                                                    ? "border-[#9dbb87]/35"
                                                    : "border-white/10"
                                                } ${hoveredIndex === index
                                                    ? "border-[#b8d985]/55 bg-white/[0.075] shadow-[0_20px_50px_rgba(0,0,0,0.18)]"
                                                    : "shadow-[0_12px_30px_rgba(0,0,0,0.12)]"
                                                }`}
                                        >
                                            {/* Year */}
                                            <div className="mb-3 flex items-center gap-2">
                                                <Calendar className="h-4 w-4 text-[#b8d985]" />
                                                <span className="rounded-full border border-[#b8d985]/20 bg-[#b8d985]/10 px-3 py-1 text-xs font-semibold text-[#c8dfa6]">
                                                    {item.year}
                                                </span>
                                            </div>

                                            <h3 className="mb-2 text-lg font-semibold tracking-tight text-[#f4f4ec] sm:text-xl">
                                                {item.title}
                                            </h3>

                                            <p className="mb-3 text-sm font-medium text-[#c0cdc2]">
                                                {item.org}
                                            </p>

                                            <p className="text-sm leading-7 text-[#aebbb0]">
                                                {item.desc}
                                            </p>

                                            {/* Accent line */}
                                            <div
                                                className={`mt-5 h-px transition-all duration-300 ${hoveredIndex === index ? "w-full" : "w-0"
                                                    } bg-gradient-to-r ${item.type === "work"
                                                        ? "from-[#b8d985] to-transparent"
                                                        : "from-[#739c80] to-transparent"
                                                    }`}
                                            />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
