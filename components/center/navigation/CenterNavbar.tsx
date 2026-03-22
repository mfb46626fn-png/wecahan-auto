"use client";

import * as React from 'react';
import { createPortal } from 'react-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Logo } from '../../shared/ui/Logo';
import { PrimaryButton } from '../../shared/ui/PrimaryButton';
import { ContentContainer } from '../../shared/layout/ContentContainer';
import { mergeClasses } from "../../../lib/utils";
import { motion, AnimatePresence } from "framer-motion";

type CenterLocale = 'tr' | 'en';

type CenterNavbarProps = {
    className?: string;
};

const translations = {
    tr: {
        services: 'Hizmetlerimiz',
        whyUs: 'Neden Biz?',
        contact: 'İletişim',
        cta: 'Hemen Başla',
        operationalSystems: 'Operasyonel Otomasyon Sistemleri'
    },
    en: {
        services: 'Services',
        whyUs: 'Why Us?',
        contact: 'Contact',
        cta: 'Get Started',
        operationalSystems: 'Operational Automation Systems'
    }
};

export function CenterNavbar({ className }: CenterNavbarProps) {
    const [locale, setLocale] = React.useState<CenterLocale>('en');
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

    React.useEffect(() => {
        const getInitialLocale = (): CenterLocale => {
            if (typeof document !== 'undefined') {
                const cookieValue = document.cookie
                    .split('; ')
                    .find(row => row.startsWith('NEXT_LOCALE='))
                    ?.split('=')[1];
                
                if (cookieValue === 'tr' || cookieValue === 'en') {
                    return cookieValue as CenterLocale;
                }

                const browserLang = navigator.language.split('-')[0];
                if (browserLang === 'tr') return 'tr';
            }
            return 'en';
        };

        setLocale(getInitialLocale());
    }, []);

    const handleLanguageSwitch = (newLocale: CenterLocale) => {
        if (newLocale === locale) return;
        document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
        window.location.reload();
    };

    const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (!href.startsWith('/#')) return;
        
        const id = href.split('#')[1];
        if (!id) return;

        const element = document.getElementById(id);
        if (element) {
            e.preventDefault();
            element.scrollIntoView({ behavior: 'smooth' });
            window.history.pushState(null, '', href);
            setIsMenuOpen(false);
        }
    };

    const t = translations[locale];

    const navLinks = [
        { label: t.services, href: "/#what-we-automate" },
        { label: t.whyUs, href: "/why-us" },
        { label: t.contact, href: "/contact" },
    ];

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
                            <motion.a 
                                href="/" 
                                className="flex items-center"
                                animate={{ 
                                    opacity: isMenuOpen ? 0 : 1,
                                    scale: isMenuOpen ? 0.9 : 1,
                                    x: isMenuOpen ? -20 : 0,
                                    pointerEvents: isMenuOpen ? 'none' : 'auto'
                                }}
                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <Logo variant="navbar" />
                            </motion.a>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
                            {navLinks.map((link) => (
                                <a 
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => handleAnchorClick(e, link.href)}
                                    className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors relative group py-2"
                                >
                                    {link.label}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-slate-900 transition-all duration-300 group-hover:w-full" />
                                </a>
                            ))}
                        </nav>

                        {/* Desktop Actions */}
                        <div className="flex items-center gap-6 z-10">
                            <div className="hidden md:flex items-center gap-2">
                                <button 
                                    onClick={() => handleLanguageSwitch('tr')}
                                    className={mergeClasses(
                                        "text-xs tracking-wider transition-colors px-1 cursor-pointer",
                                        locale === 'tr' ? "text-slate-900 font-bold" : "text-slate-400 font-medium hover:text-slate-600"
                                    )}
                                >TR</button>
                                <span className="text-slate-200 text-[10px]">|</span>
                                <button 
                                    onClick={() => handleLanguageSwitch('en')}
                                    className={mergeClasses(
                                        "text-xs tracking-wider transition-colors px-1 cursor-pointer",
                                        locale === 'en' ? "text-slate-900 font-bold" : "text-slate-400 font-medium hover:text-slate-600"
                                    )}
                                >EN</button>
                            </div>

                            <a href="/contact" className="hidden lg:block">
                                <PrimaryButton 
                                    className="!px-5 !py-2 !text-xs font-bold uppercase tracking-wider"
                                >
                                    {t.cta}
                                </PrimaryButton>
                            </a>

                            {/* Mobile Toggle */}
                            <button 
                                className="md:hidden p-2.5 text-slate-600 hover:text-slate-900 transition-colors focus:outline-none bg-slate-50 rounded-xl border border-slate-100"
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                aria-expanded={isMenuOpen}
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
                            <div className="flex h-20 items-center justify-between px-6 border-b border-slate-50">
                                <motion.a 
                                    href="/" 
                                    onClick={() => setIsMenuOpen(false)}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2, duration: 0.4 }}
                                >
                                    <Logo variant="navbar" />
                                </motion.a>
                                <button 
                                    className="p-2.5 text-slate-400 hover:text-slate-900 transition-colors bg-slate-50 rounded-xl border border-slate-100"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            {/* Sidebar Body */}
                            <div className="flex-1 overflow-y-auto px-6 py-12 flex flex-col">
                                <div className="flex flex-col gap-4">
                                    {navLinks.map((link, i) => (
                                        <motion.a 
                                            key={link.href}
                                            href={link.href}
                                            onClick={(e) => handleAnchorClick(e, link.href)}
                                            className="group flex items-center justify-between p-5 rounded-2xl bg-slate-50/50 border border-slate-100/50 hover:bg-slate-50 hover:border-slate-200 transition-all duration-300"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.1 + (i * 0.1) }}
                                        >
                                            <span className="text-lg font-bold text-slate-900 tracking-tight">{link.label}</span>
                                            <div className="h-10 w-10 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-sm group-hover:bg-slate-900 group-hover:text-white transition-all duration-300">
                                                <ArrowRight size={18} />
                                            </div>
                                        </motion.a>
                                    ))}
                                </div>

                                <div className="mt-auto pb-10 space-y-8">
                                    {/* Language Switch Mobile */}
                                    <div className="flex items-center gap-4 px-2">
                                        <button 
                                            onClick={() => handleLanguageSwitch('tr')}
                                            className={mergeClasses(
                                                "text-sm tracking-widest transition-colors font-black",
                                                locale === 'tr' ? "text-slate-900 underline underline-offset-8 decoration-2" : "text-slate-300"
                                            )}
                                        >TÜRKÇE</button>
                                        <span className="text-slate-100">|</span>
                                        <button 
                                            onClick={() => handleLanguageSwitch('en')}
                                            className={mergeClasses(
                                                "text-sm tracking-widest transition-colors font-black",
                                                locale === 'en' ? "text-slate-900 underline underline-offset-8 decoration-2" : "text-slate-300"
                                            )}
                                        >ENGLISH</button>
                                    </div>

                                    <div className="space-y-4">
                                        <PrimaryButton 
                                            className="w-full !py-5 !text-base font-bold uppercase tracking-widest shadow-xl shadow-black/5"
                                            onClick={() => {
                                                setIsMenuOpen(false);
                                                window.location.href = '/contact';
                                            }}
                                        >
                                            {t.cta}
                                        </PrimaryButton>
                                        <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
                                            {t.operationalSystems}
                                        </p>
                                    </div>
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
