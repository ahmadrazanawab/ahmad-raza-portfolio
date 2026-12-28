"use client";
import React, { useState } from 'react';
import { SubmitHandler, useForm, useFormState } from 'react-hook-form';
import { contactSchema, contactInput } from '../api/validate-schema/contact-validate';
import axios from 'axios';
import { zodResolver } from '@hookform/resolvers/zod';

const Page = () => {
    const { register, handleSubmit, reset, control } = useForm<contactInput>({ resolver: zodResolver(contactSchema) });
    const { errors, isSubmitting } = useFormState<contactInput>({ control });
    const [message, setMessage] = useState<string>("");
    const [submissionError, setSubmissionError] = useState<string>("");

    const handleContactForm: SubmitHandler<contactInput> = async (data: contactInput) => {
        setMessage("");
        setSubmissionError("");
        try {
            const response = await axios.post('/api/contact', data);
            if (response.data?.success === true) {
                setMessage("Message sent successfully!");
                setTimeout(() => {
                    setMessage("");
                }, 3000);
                reset();
            } else {
                setSubmissionError("Unable to send your message. Please try again.");
            }
        } catch (error) {
            const errorMessage =
                axios.isAxiosError(error) && typeof error.response?.data?.error === "string"
                    ? error.response.data.error
                    : "Unable to send your message. Please try again.";
            setSubmissionError(errorMessage);
        }
    }

    return (
        <div className="min-h-screen bg-[#f7f8f4]">
            {/* Hero Section */}
            <section className="bg-[#14251f] px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
                <div className="mx-auto max-w-7xl text-center">
                    <h1 className="mb-5 text-3xl font-semibold tracking-tight text-[#f4f4ec] sm:text-5xl lg:text-6xl">
                        Let&apos;s Work Together
                    </h1>
                    <p className="mx-auto max-w-3xl text-sm leading-7 text-[#b2c0b5] sm:text-lg">
                        Have a project in mind? I&apos;m always open to discussing new opportunities, creative ideas, or ways to be part of your vision.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-5 lg:gap-8">
                        {/* Left Side - Contact Info */}
                        <div className="space-y-4 lg:col-span-2">
                            {/* Introduction */}
                            <div className="rounded-2xl border border-[#e1e7df] bg-white p-5 shadow-[0_8px_24px_rgba(27,51,39,0.035)] sm:p-7">
                                <h2 className="mb-4 text-2xl font-semibold tracking-tight text-[#20372d] sm:text-3xl">
                                    Get In Touch
                                </h2>
                                <p className="mb-4 text-sm leading-7 text-[#68766d] sm:text-base">
                                    I&apos;dm always excited to connect with fellow developers, potential clients, and anyone interested in building something amazing together.
                                </p>
                                <p className="text-sm leading-7 text-[#68766d] sm:text-base">
                                    Whether you have a project proposal, a question about my work, or just want to say hello, feel free to reach out. I typically respond within 24-48 hours.
                                </p>
                            </div>

                            {/* Contact Details */}
                            <div className="rounded-2xl border border-[#dce5d8] bg-[#eaf0e7] p-5 shadow-[0_8px_24px_rgba(27,51,39,0.035)] sm:p-7">
                                <h3 className="mb-5 text-lg font-semibold tracking-tight text-[#20372d] sm:text-xl">Contact Information</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#47765c]">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="mb-1 text-sm font-semibold text-[#20372d]">Location</h4>
                                            <p className="text-sm text-[#68766d]">Pune, Maharashtra, India</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#47765c]">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="mb-1 text-sm font-semibold text-[#20372d]">Email</h4>
                                            <a href="mailto:ahmadrazanawab@gmail.com" className="break-all text-sm text-[#426b52] transition-colors hover:text-[#17362d]">
                                                ahmadrazanawab@gmail.com
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#47765c]">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="mb-1 text-sm font-semibold text-[#20372d]">Phone</h4>
                                            <p className="text-sm text-[#68766d]">+91 7870752899</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Availability */}
                            <div className="rounded-2xl border border-[#e1e7df] bg-white p-5 shadow-[0_8px_24px_rgba(27,51,39,0.035)] sm:p-7">
                                <h3 className="mb-4 text-lg font-semibold tracking-tight text-[#20372d] sm:text-xl">Availability</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                        <span className="text-sm font-medium text-[#59675e]">Available for freelance projects</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                        <span className="text-sm font-medium text-[#59675e]">Open to full-time opportunities</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                        <span className="text-sm font-medium text-[#59675e]">Interested in collaborations</span>
                                    </div>
                                </div>
                                <div className="mt-5 border-t border-[#e8ece6] pt-5">
                                    <p className="text-sm leading-6 text-[#68766d]">
                                        <span className="font-semibold">Response Time:</span> I typically respond to inquiries within 24-48 hours during business days.
                                    </p>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="rounded-2xl border border-[#e1e7df] bg-white p-5 shadow-[0_8px_24px_rgba(27,51,39,0.035)] sm:p-7">
                                <h3 className="mb-4 text-lg font-semibold tracking-tight text-[#20372d] sm:text-xl">Connect With Me</h3>
                                <div className="flex flex-wrap gap-3">
                                    <a href="https://github.com/ahmadrazanawab" className="group flex items-center gap-2 rounded-full border border-[#e1e7df] bg-[#fbfcf9] px-4 py-2.5 transition-all hover:border-[#9bb8a1] hover:bg-[#edf3eb]">
                                        <svg className="w-5 h-5 text-gray-600 group-hover:text-teal-600" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        <span className="text-sm font-medium text-gray-700 group-hover:text-teal-600">GitHub</span>
                                    </a>
                                    <a href="https://www.linkedin.com/feed/" className="group flex items-center gap-2 rounded-full border border-[#e1e7df] bg-[#fbfcf9] px-4 py-2.5 transition-all hover:border-[#9bb8a1] hover:bg-[#edf3eb]">
                                        <svg className="w-5 h-5 text-gray-600 group-hover:text-teal-600" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                        </svg>
                                        <span className="text-sm font-medium text-gray-700 group-hover:text-teal-600">LinkedIn</span>
                                    </a>
                                    <a href="#" className="group flex items-center gap-2 rounded-full border border-[#e1e7df] bg-[#fbfcf9] px-4 py-2.5 transition-all hover:border-[#9bb8a1] hover:bg-[#edf3eb]">
                                        <svg className="w-5 h-5 text-gray-600 group-hover:text-teal-600" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                        </svg>
                                        <span className="text-sm font-medium text-gray-700 group-hover:text-teal-600">Twitter</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Contact Form */}
                        <div className="lg:col-span-3">
                            <div className="rounded-2xl border border-[#e1e7df] bg-white p-5 shadow-[0_12px_36px_rgba(27,51,39,0.055)] sm:p-8 lg:p-10">
                                <div className="mb-8">
                                    <h2 className="mb-3 text-2xl font-semibold tracking-tight text-[#20372d] sm:text-3xl">
                                        Send Me a Message
                                    </h2>
                                    <p className="text-sm leading-6 text-[#68766d] sm:text-base">
                                        Fill out the form below and I&apos;ll get back to you as soon as possible.
                                    </p>
                                </div>
                             
                                    <form onSubmit={handleSubmit(handleContactForm)} className="space-y-6">
                                        <div>
                                            <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-[#34483f]">
                                                Full Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="fullName"
                                                {...register("name", {
                                                    required: "Name is required.",
                                                    minLength: {
                                                        value: 3,
                                                        message: "Name must be at least 3 characters.",
                                                    },
                                                })}
                                                className="w-full rounded-xl border border-[#dce3da] bg-[#fbfcf9] px-4 py-3.5 text-sm text-[#20372d] placeholder:text-[#98a39a] transition-all focus:border-[#88a58e] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#dce9d8]"
                                                placeholder="John Doe"
                                            />
                                            {errors.name && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                                    </svg>
                                                    {errors.name.message}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-[#34483f]">
                                                Subject <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="subject"
                                                {...register("subject")}
                                                className="w-full rounded-xl border border-[#dce3da] bg-[#fbfcf9] px-4 py-3.5 text-sm text-[#20372d] placeholder:text-[#98a39a] transition-all focus:border-[#88a58e] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#dce9d8]"
                                                placeholder="Project Inquiry"
                                            />
                                            {errors.subject && (
                                                <p className="mt-2 flex items-center gap-1 text-sm text-red-600">
                                                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                                    </svg>
                                                    {errors.subject.message}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#34483f]">
                                                Email Address <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="email"
                                                {...register("email", {
                                                    required: "Email is required.",
                                                })}
                                                className="w-full rounded-xl border border-[#dce3da] bg-[#fbfcf9] px-4 py-3.5 text-sm text-[#20372d] placeholder:text-[#98a39a] transition-all focus:border-[#88a58e] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#dce9d8]"
                                                placeholder="john@example.com"
                                            />
                                            {errors.email && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                                    </svg>
                                                    {errors.email.message}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-[#34483f]">
                                                Phone Number <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="phone"
                                                {...register("phone", {
                                                    required: "Phone number is required.",
                                                    pattern: {
                                                        value: /^[6-9]\d{9}$/,
                                                        message: "Enter a valid 10-digit Indian phone number",
                                                    },
                                                })}
                                                className="w-full rounded-xl border border-[#dce3da] bg-[#fbfcf9] px-4 py-3.5 text-sm text-[#20372d] placeholder:text-[#98a39a] transition-all focus:border-[#88a58e] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#dce9d8]"
                                                placeholder="9123456789"
                                            />
                                            {errors.phone && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                                    </svg>
                                                    {errors.phone.message}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label htmlFor="message" className="mb-2 block text-sm font-semibold text-[#34483f]">
                                                Your Message <span className="text-red-500">*</span>
                                            </label>
                                            <textarea
                                                id="message"
                                                {...register("message", {
                                                    required: "Message is required.",
                                                    minLength: {
                                                        value: 5,
                                                        message: "Message must be at least 5 characters.",
                                                    },
                                                    maxLength: {
                                                        value: 100,
                                                        message: "Message cannot exceed 100 characters.",
                                                    },
                                                })}
                                                rows={6}
                                                className="min-h-[160px] w-full resize-none rounded-xl border border-[#dce3da] bg-[#fbfcf9] px-4 py-3.5 text-sm text-[#20372d] placeholder:text-[#98a39a] transition-all focus:border-[#88a58e] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#dce9d8]"
                                                placeholder="Tell me about your project or inquiry..."
                                            />
                                            {errors.message && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                                    </svg>
                                                    {errors.message.message}
                                                </p>
                                            )}
                                        </div>

                                        {message && (
                                            <div role="status" className="flex items-center gap-3 rounded-xl border border-[#cfe0ce] bg-[#edf5eb] p-4">
                                                <svg className="h-5 w-5 shrink-0 text-[#47765c]" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <p className="text-sm font-medium text-[#315d49]">{message}</p>
                                            </div>
                                        )}

                                        {submissionError && (
                                            <div role="alert" className="rounded-xl border border-[#f1d5d2] bg-[#fff7f6] p-4 text-sm font-medium text-[#a9483f]">
                                                {submissionError}
                                            </div>
                                        )}

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#17362d] px-6 py-4 font-semibold text-white shadow-[0_12px_28px_rgba(23,54,45,0.16)] transition-all hover:-translate-y-0.5 hover:bg-[#245342] hover:shadow-[0_16px_34px_rgba(23,54,45,0.2)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    Send Message
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                    </svg>
                                                </>
                                            )}
                                        </button>
                                    </form>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Page;
