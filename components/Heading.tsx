
"use client";

import { useState } from "react";
import Image from "next/image";

export default function Heading() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navItems = [
        { name: "Home", href: "#home" },
        { name: "Wedding Party", href: "#wedding-party" },
        { name: "Schedule", href: "#schedule" },
        { name: "Gallery", href: "#gallery" },
        { name: "Registry", href: "#registry" },
        { name: "FAQs", href: "#faqs" },
        { name: "RSVP", href: "#rsvp" },
    ];

    return (
        <nav className="w-full bg-light shadow-sm relative z-50 ">
            <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between font-fancy text-dark1">

                {/* Logo / Couple Names */}
                <a
                    href="#home"
                    className="flex items-center gap-3 text-xl md:text-5xl tracking-wide font-cursive"
                >
                    <Image
                        src="/images/flowers.png"
                        alt="Wedding flowers"
                        width={55}
                        height={55}
                        className="w-12 h-12 md:w-14 md:h-14 object-cover rounded-full"
                        priority
                    />
                    <span>James & Amy</span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-5">
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="text-md hover:text-rose-500 transition-colors duration-200 whitespace-nowrap"
                        >
                            {item.name}
                        </a>
                    ))}
                </div>

                {/* Mobile Hamburger */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="lg:hidden p-2 text-gray-800 focus:outline-none"
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    {menuOpen ? (
                        <svg
                            className="w-7 h-7"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    ) : (
                        <svg
                            className="w-7 h-7"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <div
                    id="mobile-navigation"
                    className="lg:hidden bg-white border-t border-gray-100 shadow-md"
                >
                    <div className="flex flex-col px-6 py-3">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="py-3 text-gray-700 hover:text-rose-500 border-b border-gray-100 last:border-0 transition-colors"
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
