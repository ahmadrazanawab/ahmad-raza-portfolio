"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <div className="min-h-screen bg-[#f7f8f4]">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-[#f7f8f4] px-4 pb-8 pt-28 sm:px-6 sm:pb-10 sm:pt-32 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <h1 className="mb-3 text-3xl font-semibold tracking-tight text-[#172a24] sm:text-5xl lg:text-6xl">
                            Full Stack Developer
                        </h1>
                        <p className="mx-auto max-w-3xl text-base leading-7 text-[#68766d] sm:text-lg">
                            Crafting scalable web applications with modern technologies and a passion for clean, efficient code
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main Content */}
            <section className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
                <div className="mx-auto max-w-6xl">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10"
                    >
                        {/* Left Column - About */}
                        <motion.div variants={itemVariants} className="space-y-8 lg:col-span-2">
                            <div>
                                <h2 className="mb-6 text-2xl font-semibold tracking-tight text-[#20372d] sm:text-3xl">
                                    About Me
                                </h2>

                                <div className="space-y-4 leading-7 text-[#59675e]">
                                    <p className="text-base sm:text-lg">
                                        I&apos;m a{" "}
                                        <span className="font-semibold text-cyan-700">
                                            Full Stack Developer
                                        </span>{" "}
                                        with around{" "}
                                        <span className="font-semibold text-cyan-700">
                                            1 year of professional experience
                                        </span>
                                        , having worked on real-world web applications using React.js,
                                        Next.js, TypeScript, Node.js, Express.js, MongoDB, PostgreSQL,
                                        and Tailwind CSS.
                                    </p>

                                    <p className="text-base sm:text-lg">
                                        During my professional experience, I worked on full-stack
                                        applications involving{" "}
                                        <span className="font-semibold text-blue-700">
                                            REST APIs, authentication, role-based access, database
                                            integration, file uploads, and responsive web interfaces.
                                        </span>{" "}
                                        I have also built multiple projects that strengthened my
                                        practical frontend and backend development skills.
                                    </p>

                                    <p className="text-base sm:text-lg">
                                        I am currently pursuing my{" "}
                                        <span className="font-semibold text-purple-700">
                                            Master of Computer Applications (MCA), 2nd Year, 3rd
                                            Semester
                                        </span>{" "}
                                        at Dr. P. A. Inamdar University, Pune. Alongside my academics,
                                        I am strengthening my skills in{" "}
                                        <span className="font-semibold text-purple-700">
                                            Data Structures & Algorithms, problem solving, databases,
                                            and software engineering.
                                        </span>
                                    </p>

                                    <p className="text-base sm:text-lg">
                                        I am currently{" "}
                                        <span className="font-semibold text-pink-600">
                                            looking for a full-time software development opportunity
                                        </span>{" "}
                                        where I can apply my skills, contribute to real-world projects,
                                        learn from experienced professionals, and grow as a Full Stack
                                        Engineer.
                                    </p>
                                </div>
                            </div>

                            {/* Technical Expertise */}
                            <div>
                                <h3 className="mb-6 text-xl font-semibold tracking-tight text-[#20372d] sm:text-2xl">Technical Expertise</h3>
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="rounded-2xl border border-[#e1e7df] bg-white p-5 shadow-[0_8px_24px_rgba(27,51,39,0.035)] sm:p-6">
                                        <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#52745e]">Frontend</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {["React.js", "Next.js", "TypeScript", "TailwindCSS", "Framer Motion"].map((skill) => (
                                                <span key={skill} className="rounded-lg border border-[#e5e9e2] bg-[#f8faf6] px-3 py-1.5 text-xs font-medium text-[#59675e] sm:text-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="rounded-2xl border border-[#e1e7df] bg-white p-5 shadow-[0_8px_24px_rgba(27,51,39,0.035)] sm:p-6">
                                        <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#52745e]">Backend</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {["Node.js", "Express.js", "MongoDB", "PostgreSQL", "REST APIs"].map((skill) => (
                                                <span key={skill} className="rounded-lg border border-[#e5e9e2] bg-[#f8faf6] px-3 py-1.5 text-xs font-medium text-[#59675e] sm:text-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="rounded-2xl border border-[#e1e7df] bg-white p-5 shadow-[0_8px_24px_rgba(27,51,39,0.035)] sm:p-6">
                                        <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#52745e]">Tools & Platforms</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {["Git", "GitHub", "Cloudinary", "Vercel", "Postman"].map((skill) => (
                                                <span key={skill} className="rounded-lg border border-[#e5e9e2] bg-[#f8faf6] px-3 py-1.5 text-xs font-medium text-[#59675e] sm:text-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="rounded-2xl border border-[#e1e7df] bg-white p-5 shadow-[0_8px_24px_rgba(27,51,39,0.035)] sm:p-6">
                                        <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#52745e]">Practices</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {["Responsive Design", "RESTful APIs", "Version Control", "Agile", "Code Review"].map((skill) => (
                                                <span key={skill} className="rounded-lg border border-[#e5e9e2] bg-[#f8faf6] px-3 py-1.5 text-xs font-medium text-[#59675e] sm:text-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column - Highlights */}
                        <motion.div variants={itemVariants} className="space-y-4">
                            {/* Experience Card */}
                            <div className="rounded-2xl border border-[#dce5d8] bg-[#eaf0e7] p-5 shadow-[0_8px_24px_rgba(27,51,39,0.035)] sm:p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#47765c]">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-semibold text-[#20372d]">Experience</h3>
                                </div>
                                <ul className="space-y-3 text-sm leading-6 text-[#59675e]">
                                    <li className="flex gap-2">
                                        <span className="text-teal-600 font-bold">•</span>
                                        <span>Around 1 year of professional Full Stack Development experience</span>
                                    </li>

                                    <li className="flex gap-2">
                                        <span className="text-teal-600 font-bold">•</span>
                                        <span>Built and contributed to full-stack web applications using modern technologies</span>
                                    </li>

                                    <li className="flex gap-2">
                                        <span className="text-teal-600 font-bold">•</span>
                                        <span>Developed responsive interfaces using React.js, Next.js, TypeScript, and Tailwind CSS</span>
                                    </li>

                                    <li className="flex gap-2">
                                        <span className="text-teal-600 font-bold">•</span>
                                        <span>Developed REST APIs with authentication, validation, database integration, and role-based access</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Core Values Card */}
                            <div className="rounded-2xl border border-[#e1e7df] bg-white p-5 shadow-[0_8px_24px_rgba(27,51,39,0.035)] sm:p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#20372d]">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-semibold text-[#20372d]">Core Values</h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {["Clean Code", "User-Centric", "Performance", "Accessibility", "Collaboration", "Continuous Learning"].map((value) => (
                                        <span key={value} className="rounded-full border border-[#e1e7df] bg-[#f8faf6] px-3 py-1.5 text-xs font-medium text-[#59675e]">
                                            {value}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Currently Learning Card */}
                            <div className="rounded-2xl border border-[#e1e7df] bg-white p-5 shadow-[0_8px_24px_rgba(27,51,39,0.035)] sm:p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6f8f76]">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-semibold text-[#20372d]">Currently Learning</h3>
                                </div>
                                <ul className="space-y-2 text-sm leading-6 text-[#59675e]">
                                    <li className="flex gap-2">
                                        <span className="text-blue-600">→</span>
                                        <span>Advanced TypeScript patterns and generics</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-blue-600">→</span>
                                        <span>Next.js performance optimization techniques</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-blue-600">→</span>
                                        <span>Database indexing and query optimization</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-blue-600">→</span>
                                        <span>Testing with Vitest and Jest</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-blue-600">→</span>
                                        <span>CI/CD pipelines and DevOps fundamentals</span>
                                    </li>
                                </ul>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Stats Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="mt-14 grid grid-cols-2 gap-4 lg:mt-16 lg:grid-cols-4"
                    >
                        {[
                            { number: "1+", label: "Year Experience" },
                            { number: "20+", label: "Projects Built" },
                            { number: "10+", label: "Technologies Used" },
                            { number: "Open", label: "To Opportunities" }
                        ].map((stat, index) => (
                            <div key={index} className="rounded-2xl border border-[#e1e7df] bg-white p-4 text-center shadow-[0_8px_24px_rgba(27,51,39,0.035)] sm:p-6">
                                <div className="mb-2 text-3xl font-semibold tracking-tight text-[#47765c] sm:text-4xl">{stat.number}</div>
                                <div className="text-xs font-medium text-[#68766d] sm:text-sm">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>

                    {/* CTA Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.6 }}
                        className="mt-14 rounded-[1.75rem] bg-[#17362d] p-7 text-center shadow-[0_24px_70px_rgba(23,54,45,0.16)] sm:mt-16 sm:p-12"
                    >
                        <h2 className="mb-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                            Let&apos;s Build Something Amazing Together
                        </h2>
                        <p className="mx-auto mb-8 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="/project"
                                className="inline-flex items-center justify-center rounded-full bg-[#d3f36b] px-7 py-3.5 text-sm font-semibold text-[#17362d] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#def895]"
                            >
                                View My Projects
                            </a>
                            <a
                                href="/contact"
                                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                            >
                                Get In Touch
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}