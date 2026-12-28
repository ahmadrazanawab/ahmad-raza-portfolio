"use client";
import React, { useState } from "react";
import { ChevronDown, Lightbulb, MessageCircle } from "lucide-react";
import Link from "next/link";

type FAQItem = {
    question: string;
    answer: string;
};

const faqData: FAQItem[] = [
    {
        question: "What is your current role and experience?",
        answer:
            "I am a Full Stack Developer with 1+ year of professional experience. I worked at Al-Mawa International (OPC) Limited, where I developed and maintained web applications using modern frontend and backend technologies."
    },
    {
        question: "Which technologies do you work with?",
        answer:
            "My primary technologies include React.js, Next.js, TypeScript, Tailwind CSS, Node.js, Express.js, MongoDB, PostgreSQL, REST APIs, JWT authentication, Git, and GitHub."
    },
    {
        question: "Are you currently studying?",
        answer:
            "Yes. I am currently pursuing my Master of Computer Applications (MCA), 3rd Semester, from Dr. P. A. Inamdar University, Pune, while continuing to strengthen my software development and problem-solving skills."
    },
    {
        question: "Are you currently working?",
        answer:
            "I am currently not employed. My previous role as a Full Stack Developer ended in June 2026, and I am actively looking for a full-time software development opportunity."
    },
    {
        question: "What type of roles are you looking for?",
        answer:
            "I am primarily looking for full-time opportunities as a Full Stack Developer, React.js Developer, or Next.js Developer where I can contribute to real-world products and continue growing as a software engineer."
    },
    {
        question: "Are you open to remote or on-site opportunities?",
        answer:
            "Yes. I am open to remote, hybrid, and on-site full-time opportunities, depending on the role, company, and location."
    },
    {
        question: "What are you currently focusing on?",
        answer:
            "I am currently preparing for software development placements, strengthening my skills in React.js, Next.js, TypeScript, Node.js, databases, and Data Structures and Algorithms."
    },
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="relative w-full overflow-hidden bg-[#f7f8f4] px-4 py-20 sm:px-6 sm:py-24 lg:py-28">
            {/* Background Elements */}
            <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute top-20 right-1/3 w-72 h-72 bg-teal-200/20 rounded-full blur-3xl" />
                <div className="absolute bottom-20 left-1/4 w-72 h-72 bg-cyan-200/20 rounded-full blur-3xl" />
            </div>

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Header */}
                <div className="mb-12 text-center sm:mb-16">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 mb-6">
                        <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#52745e] sm:text-sm">
                            Got Questions?
                        </span>
                    </div>

                    {/* Heading */}
                    <h2 className="mb-5 text-4xl font-semibold leading-tight tracking-tight text-[#172a24] sm:text-5xl md:text-6xl">
                        Frequently Asked <span className="font-serif font-medium italic text-[#47765c]">Questions</span>
                    </h2>

                    {/* Accent Line */}
                    <div className="mx-auto mb-6 h-px w-16 bg-[#96ae98]" />

                    {/* Description */}
                    <p className="mx-auto max-w-2xl text-sm leading-7 text-[#68766d] sm:text-base">
                        Quick answers to common questions recruiters and collaborators often ask about my experience and expertise.
                    </p>
                </div>

                {/* FAQ Items */}
                <div className="space-y-3">
                    {faqData.map((item, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-2xl border border-[#e1e7df] bg-white shadow-[0_8px_24px_rgba(27,51,39,0.035)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c5d5c7] hover:shadow-[0_14px_32px_rgba(27,51,39,0.08)]"
                        >
                            {/* Gradient overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 transition-all duration-300 -z-10" />

                            {/* Question Button */}
                            <button
                                onClick={() => toggleFAQ(index)}
                                type="button"
                                aria-expanded={openIndex === index}
                                aria-controls={`faq-answer-${index}`}
                                className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors duration-300 hover:bg-[#fbfcf9] sm:p-6"
                            >
                                <div className="flex items-start gap-4 flex-1">
                                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${openIndex === index
                                        ? "bg-[#17362d]"
                                        : "bg-[#edf2eb] group-hover:bg-[#e2ecdf]"
                                        }`}>
                                        <MessageCircle className={`h-4 w-4 transition-colors duration-300 ${openIndex === index ? "text-[#d3f36b]" : "text-[#617367] group-hover:text-[#315d49]"
                                            }`} />
                                    </div>
                                    <span className="text-left text-sm font-semibold leading-6 text-[#20372d] transition-colors duration-300 group-hover:text-[#315d49] sm:text-base">
                                        {item.question}
                                    </span>
                                </div>
                                <ChevronDown
                                    className={`h-5 w-5 shrink-0 text-[#839087] transition-all duration-300 ${openIndex === index ? "rotate-180 text-[#47765c]" : "group-hover:text-[#47765c]"
                                        }`}
                                />
                            </button>

                            {/* Answer */}
                            <div
                                id={`faq-answer-${index}`}
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                                    }`}
                            >
                                <div className="border-t border-[#e8ece6] bg-[#fbfcf9] px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                                    <div className="flex gap-4">
                                        <div className="w-px shrink-0 bg-[#94b19a]" />
                                        <p className="text-sm leading-7 text-[#59675e] sm:text-base">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-14 w-full rounded-[1.75rem] border border-[#dce5d8] bg-[#eaf0e7] p-7 text-center sm:mt-16 sm:p-10">
                <div className="mb-4 flex justify-center">
                    <Lightbulb className="h-8 w-8 text-[#47765c]" />
                </div>
                <h3 className="mb-3 text-xl font-semibold tracking-tight text-[#20372d] sm:text-2xl">
                    Still have questions?
                </h3>
                <p className="mx-auto mb-6 max-w-xl text-sm leading-7 text-[#59675e] sm:text-base">
                    Feel free to reach out to me directly. I&apos;d love to discuss opportunities and answer any questions you might have.
                </p>
                <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#17362d] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#245342] hover:shadow-md sm:px-8 sm:py-3.5"
                >
                    Get In Touch
                    <ChevronDown className="h-4 w-4 rotate-180" />
                </Link>
            </div>
        </section>
    );
}