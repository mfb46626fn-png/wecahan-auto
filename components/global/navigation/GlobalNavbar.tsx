"use client";

import * as React from 'react';
import { createPortal } from 'react-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '../../shared/ui/Logo';
import { PrimaryButton } from '../../shared/ui/PrimaryButton';
import { ContentContainer } from '../../shared/layout/ContentContainer';
import { mergeClasses } from "../../../lib/utils";
import { motion, AnimatePresence } from "framer-motion";

type GlobalNavbarProps = {
    className?: string;
};

export function GlobalNavbar({ className }: GlobalNavbarProps) {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [isScrolled, setIsScrolled] = React.useState(false);
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when menu is open
    React.useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        };
    }, [isMenuOpen]);

    const navLinks = [
        { href: "/accounting-firms", label: "Accounting Firms" },
        { href: "/services", label: "Services" },
        { href: "/pricing", label: "Pricing" },
        { href: "/use-cases", label: "Use Cases" },
        { href: "/contact", label: "Contact" },
    ];

    const ctaConfig = {
        label: "Book a Discovery Call",
        href: "/book-a-call"
    };

    return (
        <>
            <header 
                className={mergeClasses(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                    isScrolled ? "py-2" : "py-4",
                    className
                )}
            >
                <ContentContainer size="xl">
                    <div 
                        className={mergeClasses(
                            "relative flex items-center justify-between px-6 py-2 rounded-2xl transition-all duration-500",
                            isScrolled 
                                ? "bg-white/80 backdrop-blur-xl shadow-lg border border-white/20" 
                                : "bg-transparent border border-transparent"
                        )}
                    >
                        {/* Navbar Logo */}
                        <div className="flex items-center z-10">
                            <motion.div
                                animate={{ 
                                    opacity: isMenuOpen ? 0 : 1,
                                    scale: isMenuOpen ? 0.9 : 1,
                                    x: isMenuOpen ? -20 : 0,
                                    pointerEvents: isMenuOpen ? 'none' : 'auto'
                                }}
                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <Link href="/" className="flex items-center">
                                    <Logo variant="navbar" />
                                </Link>
                            </motion.div>
                        </div>

                        {/* Desktop Navigation Links - Centered */}
                        <nav className="hidden absolute left-1/2 -translate-x-1/2 items-center gap-4 lg:gap-8 md:flex whitespace-nowrap">
                            {navLinks.map((link, idx) => (
                                <Link 
                                    key={idx}
                                    href={link.href} 
                                    className="text-[13px] font-bold text-neutral-500 transition-colors hover:text-neutral-900 relative group py-2"
                                >
                                    {link.label}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-900 transition-all duration-300 group-hover:w-full" />
                                </Link>
                            ))}
                        </nav>

                        {/* CTA Area */}
                        <div className="flex items-center gap-3 relative z-10">
                            <Link href={ctaConfig.href} className="hidden lg:block">
                                <PrimaryButton className="!px-5 !py-2.5 !text-[11px] font-bold whitespace-nowrap uppercase tracking-widest shadow-lg shadow-black/5">
                                    {ctaConfig.label}
                                </PrimaryButton>
                            </Link>

                            {/* Mobile Toggle Button */}
                            <button 
                                className="md:hidden p-2.5 text-neutral-600 hover:text-neutral-900 transition-colors focus:outline-none bg-neutral-50 rounded-xl border border-neutral-100"
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                aria-expanded={isMenuOpen}
                                aria-label="Toggle menu"
                            >
                                <motion.div
                                    animate={{ rotate: isMenuOpen ? 90 : 0 }}
                                    transition={{ duration: 0.3, ease: "anticipate" }}
                                >
                                    {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                                </motion.div>
                            </button>
                        </div>
                    </div>
                </ContentContainer>
            </header>

            {/* Mobile Sidebar - Powered by Portal */}
            {mounted && createPortal(
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div 
                            className="fixed inset-0 bg-white z-[999] flex flex-col h-[100dvh] md:hidden"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        >
                            {/* Sidebar Header */}
                            <div className="flex h-20 items-center justify-between px-6 border-b border-neutral-50">
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2, duration: 0.4 }}
                                >
                                    <Link href="/" onClick={() => setIsMenuOpen(false)}>
                                        <Logo variant="navbar" />
                                    </Link>
                                </motion.div>
                                <button 
                                    className="p-2.5 text-neutral-400 hover:text-neutral-900 transition-colors bg-neutral-50 rounded-xl border border-neutral-100"
                                    onClick={() => setIsMenuOpen(false)}
                                    aria-label="Close menu"
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            {/* Sidebar Body - Scrollable */}
                            <div className="flex-1 overflow-y-auto px-6 py-12 flex flex-col">
                                <div className="flex flex-col gap-4">
                                    {navLinks.map((link, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.1 + (idx * 0.1) }}
                                        >
                                            <Link 
                                                href={link.href}
                                                onClick={() => setIsMenuOpen(false)}
                                                className="group flex items-center justify-between p-5 rounded-2xl bg-neutral-50/50 border border-neutral-100/50 hover:bg-neutral-50 hover:border-neutral-200 transition-all duration-300"
                                            >
                                                <span className="text-lg font-bold text-neutral-900 tracking-tight">{link.label}</span>
                                                <div className="h-10 w-10 rounded-full bg-white border border-neutral-100 flex items-center justify-center shadow-sm group-hover:bg-neutral-900 group-hover:text-white transition-all duration-300">
                                                    <ArrowRight size={18} />
                                                </div>
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Sidebar Footer - Sticky at bottom */}
                                <div className="mt-auto pb-10 space-y-4">
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.5 }}
                                    >
                                        <Link href={ctaConfig.href} onClick={() => setIsMenuOpen(false)} className="block w-full">
                                            <PrimaryButton 
                                                className="w-full !py-5 !text-base font-bold uppercase tracking-widest shadow-xl shadow-black/5"
                                            >
                                                {ctaConfig.label}
                                            </PrimaryButton>
                                        </Link>
                                    </motion.div>
                                    <p className="text-center text-[10px] font-black text-neutral-400 uppercase tracking-[0.3em]">
                                        Operational Automation Systems
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
}
