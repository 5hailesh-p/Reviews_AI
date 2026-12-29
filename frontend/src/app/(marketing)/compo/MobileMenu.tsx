
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import ToggleMode from "./ui/ToggleMode";

// interface navLinks = [
//   { label: "Home", href: "/" },
//   { label: "About", href: "/about" },
//   { label: "How It Works", href: "/how-it-works" },
//   { label: "Pricing", href: "/pricing" },
//   { label: "Contact", href: "/contact" },
// ];

export default function MobileMenu({ navLinks }: any) {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    return (
        <div className="flex items-center gap-3 md:hidden">

            <ToggleMode />

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                className="flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
                {isOpen ? <X size={21} /> : <Menu size={21} />}
            </button>

            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 top-20 z-40 bg-black/30 md:hidden"
                        onClick={closeMenu}
                        aria-hidden="true"
                    />

                    {/* Mobile Menu */}
                    <div
                        id="mobile-menu"
                        className="absolute left-0 right-0 top-full z-50 border-b border-border bg-background px-6 py-5 shadow-lg"
                    >

                        <div className="flex flex-col gap-1">

                            {navLinks.map((link:any) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={closeMenu}
                                    className="rounded-xl px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                                >
                                    {link.label}
                                </Link>
                            ))}

                        </div>

                        {/* Auth Buttons */}
                        <div className="mt-5 flex flex-col gap-3 border-t border-border pt-5">

                            <Link
                                href="/login"
                                onClick={closeMenu}
                                className="flex h-11 items-center justify-center rounded-xl border border-border bg-card text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                            >
                                Sign in
                            </Link>

                            <Link
                                href="/register"
                                onClick={closeMenu}
                                className="flex h-11 items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
                            >
                                Get Started
                            </Link>

                        </div>

                    </div>
                </>
            )}

        </div>
    );
}
