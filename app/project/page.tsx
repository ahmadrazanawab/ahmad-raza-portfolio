'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import {
    Github,
    Code2,
    ArrowUpRight,
    Zap,
} from 'lucide-react'

interface Project {
    title: string
    icon: string
    description: string
    tech: string[]
    liveLink: string
    githubLink?: string
    category: 'Personal' | 'Client' | 'Company'
    featured?: boolean
}

const projects: Project[] = [
    {
        title: 'AI-Powered E-Commerce Platform',
        icon: '🛒',
        category: 'Personal',
        featured: true,
        tech: [
            'Next.js',
            'TypeScript',
            'Tailwind CSS',
            'PostgreSQL',
            'Drizzle ORM',
            'Neon',
            'TanStack Query',
            'React Hook Form'
        ],
        description:
            'Full-stack e-commerce platform with role-based access for customers, vendors, and admins. Includes secure authentication, product management, shopping cart, checkout, COD orders, and vendor approval workflows.',
        liveLink: 'https://ai-powered-ecommerce-ten.vercel.app/user',
        githubLink: 'https://github.com/ahmadrazanawab/ai-powered-ecommerce',
    },
    {
        title: 'College Event Management System',
        icon: '🎓',
        category: 'Personal',
        featured: true,
        tech: ['Next.js', 'TypeScript', 'MongoDB', 'JWT', 'Zod', 'Tailwind'],
        description:
            'Full-stack event management platform with role-based access for admins and students. Includes secure JWT authentication, event CRUD, registrations, and scalable MongoDB backend.',
        liveLink: 'https://eventify-one-livid.vercel.app/',
        githubLink: 'https://github.com/ahmadrazanawab/eventify',
    },
    {
        title: 'iNotebook – Note App',
        icon: '📦',
        category: 'Personal',
        featured: true,
        tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT'],
        description:
            'Secure MERN-based note-taking app with full CRUD, authentication, protected routes, and clean MVC backend architecture.',
        liveLink: 'https://ahmad-raza-notes-app.netlify.app',
        githubLink: 'https://github.com/ahmadrazanawab/notes-app',
    },
    {
        title: 'Life Style Home Decor',
        icon: '🛋️',
        category: 'Client',
        tech: ['Next.js', 'TypeScript', 'MERN', 'Tailwind CSS'],
        description:
            'Client portfolio website for a home decor brand featuring a modern UI, responsive layout, and optimized performance.',
        liveLink: 'https://www.lifestylehomedecor.in/',
    },
    {
        title: 'Nithin Hardware',
        icon: '🔩',
        category: 'Client',
        tech: ['Next.js', 'TypeScript', 'MERN', 'Tailwind CSS'],
        description:
            'Business website developed for a hardware company with clean design, fast loading, and mobile-first responsiveness.',
        liveLink: 'https://www.nitinhardware.in/',
    },
    {
        title: 'Al‑Mawa International',
        icon: '🏢',
        category: 'Company',
        tech: ['Next.js', 'TypeScript', 'MERN', 'Tailwind CSS'],
        description:
            'Official company website for Al‑Mawa International showcasing services, brand identity, and a fully responsive professional layout.',
        liveLink: 'https://www.al-mawa.international/',
    },
]

const categoryColors: Record<string, { bg: string; border: string; text: string }> = {
    Personal: { bg: 'bg-[#edf1e9]', border: 'border-[#d5dfd1]', text: 'text-[#49654f]' },
    Client: { bg: 'bg-[#eaf2ed]', border: 'border-[#d0e0d4]', text: 'text-[#426b52]' },
    Company: { bg: 'bg-[#efeee6]', border: 'border-[#dfddce]', text: 'text-[#686346]' },
}

export default function ProjectsSection() {
    const [selectedCategory, setSelectedCategory] = useState<'All' | 'Personal' | 'Client' | 'Company'>('All')

    const filteredProjects =
        selectedCategory === 'All'
            ? projects
            : projects.filter((p) => p.category === selectedCategory)

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    }

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: 'easeOut' },
        },
    }

    return (
        <section className="relative w-full overflow-hidden bg-[#f7f8f4] px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-32 lg:px-8 lg:pb-28">
            {/* Background decorations */}
            <div className="pointer-events-none absolute inset-0">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.55 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2 }}
                    className="absolute right-1/4 top-40 h-80 w-80 rounded-full bg-[#dce9d8] blur-3xl"
                />
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.45 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2 }}
                    className="absolute bottom-32 left-1/3 h-96 w-96 rounded-full bg-[#e8e8d9] blur-3xl"
                />
            </div>

            <div className="relative mx-auto max-w-7xl">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 text-center sm:mb-14"
                >
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d6e0d4] bg-white/70 px-4 py-2">
                        <Zap size={16} className="text-[#52745e]" />
                        <span className="text-xs font-semibold text-[#52745e] sm:text-sm">
                            My Work
                        </span>
                    </div>

                    <h2 className="mb-4 text-4xl font-semibold tracking-tight text-[#172a24] sm:text-5xl lg:text-6xl">
                        🚀 Projects &{' '}
                        <span className="font-serif font-medium italic text-[#47765c]">
                            Work
                        </span>
                    </h2>

                    <p className="mx-auto max-w-2xl text-sm leading-7 text-[#68766d] sm:text-base">
                        A curated collection of personal projects, client work, and company websites built
                        with modern full-stack technologies.
                    </p>
                </motion.div>

                {/* Filter Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="mb-12 flex flex-wrap justify-center gap-2.5 sm:mb-14"
                >
                    {(['All', 'Personal', 'Client', 'Company'] as const).map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            aria-pressed={selectedCategory === category}
                            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${selectedCategory === category
                                ? 'border-[#17362d] bg-[#17362d] text-white shadow-sm'
                                : 'border-[#dce3da] bg-white/70 text-[#59675e] hover:border-[#9bb8a1] hover:bg-white hover:text-[#17362d]'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </motion.div>

                {/* Projects Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        key={selectedCategory}
                        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {filteredProjects.map((project) => {
                            const colors = categoryColors[project.category]

                            return (
                                <motion.div
                                    key={project.title}
                                    variants={itemVariants}
                                    className="group relative h-full"
                                >
                                    {/* Glow effect */}
                                    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#9fbf91] to-[#b4c4a0] opacity-0 blur-xl transition-all duration-300 group-hover:opacity-25" />

                                    {/* Card */}
                                    <div className="relative flex h-full flex-col rounded-2xl border border-[#e1e7df] bg-white p-5 shadow-[0_8px_24px_rgba(27,51,39,0.04)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#c5d5c7] group-hover:shadow-[0_20px_40px_rgba(27,51,39,0.1)] sm:p-7">
                                        {/* Featured Badge */}
                                        {project.featured && (
                                            <motion.div
                                                className="absolute -top-3 right-5 inline-flex items-center gap-1 rounded-full border border-[#d7dfb4] bg-[#f0f3db] px-3 py-1 text-xs font-semibold text-[#5f673e]"
                                            >
                                                ⭐ Featured
                                            </motion.div>
                                        )}

                                        {/* Header */}
                                        <div className="mb-5 flex items-start justify-between gap-2">
                                            <div className="flex min-w-0 flex-1 items-start gap-3">
                                                <span className="mt-0.5 text-2xl sm:text-3xl">{project.icon}</span>
                                                <div className="min-w-0 flex-1">
                                                    <h3 className="text-base font-semibold leading-snug tracking-tight text-[#20372d] sm:text-lg">
                                                        {project.title}
                                                    </h3>
                                                </div>
                                            </div>
                                            <div
                                                className={`ml-1 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold ${colors.bg} ${colors.border} ${colors.text}`}
                                            >
                                                {project.category}
                                            </div>
                                        </div>

                                        {/* Description */}
                                        <p className="mb-5 flex-1 text-sm leading-6 text-[#68766d]">
                                            {project.description}
                                        </p>

                                        {/* Tech Stack */}
                                        <div className="mb-5 flex flex-wrap gap-1.5">
                                            {project.tech.map((tech) => (
                                                <motion.span
                                                    key={tech}
                                                    className="rounded-md border border-[#e5e9e2] bg-[#f7f8f4] px-2.5 py-1.5 text-[11px] font-medium text-[#59675e]"
                                                >
                                                    {tech}
                                                </motion.span>
                                            ))}
                                        </div>

                                        {/* Links */}
                                        <div className="flex items-center gap-5 border-t border-[#edf0eb] pt-4">
                                            <Link
                                                href={project.liveLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group/link inline-flex items-center gap-2 text-sm font-semibold text-[#426b52] transition-colors hover:text-[#17362d]"
                                            >
                                                Live Demo
                                                <ArrowUpRight
                                                    size={16}
                                                    className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform"
                                                />
                                            </Link>

                                            {project.githubLink && (
                                                <Link
                                                    href={project.githubLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group/link inline-flex items-center gap-2 text-sm font-semibold text-[#68766d] transition-colors hover:text-[#20372d]"
                                                >
                                                    Code
                                                    <Github
                                                        size={16}
                                                        className="group-hover/link:scale-110 transition-transform"
                                                    />
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </motion.div>
                </AnimatePresence>

                {/* Empty State */}
                {filteredProjects.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="py-12 text-center"
                    >
                        <Code2 size={48} className="mx-auto mb-4 text-[#a3b0a5]" />
                        <p className="text-[#68766d]">No projects found in this category.</p>
                    </motion.div>
                )}
            </div>
        </section>
    )
}
