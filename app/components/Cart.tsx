"use client";

import Image, { StaticImageData } from "next/image";
import React, { ReactElement, useState } from "react";

import js from "./assist/js.webp";
import nextjs from "./assist/nextjs2.png";
import nodejs from "./assist/nodejs.jpg";
import git from "./assist/git.webp";
import reactjs from "./assist/reactjs.jpg";
import typescript from "./assist/ts.jpeg";
import tailwind from "./assist/tailwind.jpg";
import postgreSQL from "./assist/postgres.png";
import mongodb from "./assist/mongodb.png";
import express from "./assist/expressjs.png";

interface ImySkills {
    title: string;
    description: string;
    icon?: ReactElement;
    img: StaticImageData;
    category: string;
}

const SkillsPage = () => {
    const mySkills: ImySkills[] = [
        {
            title: "JavaScript",
            description:
                "Building interactive applications using ES6+ features, asynchronous programming, DOM manipulation, and seamless API integration across frontend and backend environments.",
            img: js,
            category: "Core",
        },
        {
            title: "TypeScript",
            description:
                "Leveraging static typing, interfaces, generics, and advanced type systems to build scalable, maintainable, and error-resistant applications.",
            img: typescript,
            category: "Core",
        },
        {
            title: "React.js",
            description:
                "Crafting dynamic, performant user interfaces with hooks, context API, component composition, state management, and modern React patterns.",
            img: reactjs,
            category: "Frontend",
        },
        {
            title: "Next.js",
            description:
                "Developing production-ready applications with server-side rendering, static site generation, API routes, dynamic routing, and optimal performance strategies.",
            img: nextjs,
            category: "Frontend",
        },
        {
            title: "Tailwind CSS",
            description:
                "Designing responsive, accessible, and visually appealing interfaces using utility-first CSS, custom themes, animations, and mobile-first principles.",
            img: tailwind,
            category: "Frontend",
        },
        {
            title: "Node.js",
            description:
                "Building high-performance server-side applications with event-driven architecture, asynchronous I/O, middleware, and RESTful API design patterns.",
            img: nodejs,
            category: "Backend",
        },
        {
            title: "Express.js",
            description:
                "Creating robust backend systems with routing, middleware chains, authentication, authorization, error handling, and security best practices.",
            img: express,
            category: "Backend",
        },
        {
            title: "MongoDB",
            description:
                "Designing flexible NoSQL database schemas with Mongoose ODM, implementing aggregation pipelines, indexing strategies, and cloud deployment via Atlas.",
            img: mongodb,
            category: "Database",
        },
        {
            title: "PostgreSQL",
            description:
                "Architecting relational database systems with complex queries, transactions, joins, normalization, and performance optimization using indexes and query planning.",
            img: postgreSQL,
            category: "Database",
        },
        {
            title: "Git & GitHub",
            description:
                "Managing version control workflows with branching strategies, pull requests, code reviews, collaborative development, and CI/CD pipeline integration.",
            img: git,
            category: "Tools",
        },
    ];

    const categories = ["All", "Core", "Frontend", "Backend", "Database", "Tools"];
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredSkills =
        activeCategory === "All"
            ? mySkills
            : mySkills.filter((skill) => skill.category === activeCategory);

    return (
        <section className="min-h-screen bg-[#f7f8f4]">
            {/* Hero */}
            <div className="border-b border-white/10 bg-[#14251f] px-4 pb-14 pt-28 sm:pb-16 sm:pt-32">
                <div className="mx-auto max-w-7xl text-center">
                    <h1 className="mb-5 text-4xl font-semibold tracking-tight text-[#f4f4ec] sm:text-5xl lg:text-6xl">
                        Technical Skills & Expertise
                    </h1>
                    <p className="mx-auto max-w-3xl text-base leading-7 text-[#b2c0b5] sm:text-lg">
                        A comprehensive showcase of technologies and tools I use to build
                        modern, scalable web applications
                    </p>

                    {/* Filters */}
                    <div className="mt-8 flex flex-wrap justify-center gap-2.5">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                aria-pressed={activeCategory === category}
                                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 sm:px-5 sm:py-2.5 ${activeCategory === category
                                        ? "border-[#d3f36b] bg-[#d3f36b] text-[#17362d] shadow-sm"
                                        : "border-white/15 bg-white/[0.06] text-white/80 hover:border-white/30 hover:bg-white/[0.12]"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Skills Grid */}
            <div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredSkills.map(({ title, description, img, category }) => (
                        <div
                            key={title}
                            className="group overflow-hidden rounded-2xl border border-[#e1e7df] bg-white shadow-[0_8px_24px_rgba(27,51,39,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c5d5c7] hover:shadow-[0_20px_40px_rgba(27,51,39,0.1)]"
                        >
                            <div className="relative h-44 w-full overflow-hidden bg-[#e8eee7] sm:h-48">
                                <Image
                                    src={img}
                                    alt={title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <span className="absolute right-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1 text-xs font-semibold text-[#315d49] shadow-sm backdrop-blur">
                                    {category}
                                </span>
                            </div>

                            <div className="p-5 sm:p-6">
                                <h3 className="text-lg font-semibold tracking-tight text-[#20372d] transition-colors group-hover:text-[#47765c] sm:text-xl">
                                    {title}
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-[#68766d]">{description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredSkills.length === 0 && (
                    <p className="mt-16 text-center text-sm text-[#68766d]">
                        No skills found in this category.
                    </p>
                )}
            </div>
        </section>
    );
};

export default SkillsPage;
