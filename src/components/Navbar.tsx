"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import {
  FileText,
  Menu,
  X,
  ArrowUpRight,
  FolderGit2,
  Cpu,
  BrainCircuit,
  GraduationCap,
  Mail,
  Github,
  Linkedin,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";
import { FacebookIcon } from "@/components/SocialIcons";

interface NavbarProps {
  onOpenResume: () => void;
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    // { label: "About", href: "#about" },
    { label: "Projects", href: "#projects", icon: FolderGit2, color: "text-blue-500" },
    { label: "Skills", href: "#skills", icon: Cpu, color: "text-cyan-500" },
    { label: "Algorithms", href: "#algorithms", icon: BrainCircuit, color: "text-purple-500" },
    { label: "Education & Certs", href: "#education", icon: GraduationCap, color: "text-emerald-500" },
    { label: "Contact", href: "#contact", icon: Mail, color: "text-rose-500" },
  ];
  const { personal } = portfolioData;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled ? "pt-3 px-3 sm:px-6" : "pt-4 px-2 sm:px-4"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto transition-all duration-500 ${
          isScrolled
            ? "liquid-nav-float rounded-2xl px-4 sm:px-6 py-2.5"
            : "px-3 sm:px-6 py-2.5 rounded-2xl bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <Link
            href="#"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl p-1"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white font-mono font-black text-sm tracking-tight shadow-lg shadow-blue-500/20 border border-white/25 group-hover:scale-105 transition-transform overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/25 via-transparent to-violet-500/25 pointer-events-none" />
              <span className="relative z-10 bg-gradient-to-br from-white via-sky-100 to-cyan-300 bg-clip-text text-transparent">
                MZ
              </span>
              <span className="absolute top-1 right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-neutral-900 dark:text-neutral-100 text-base sm:text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Muhtasim Zarif
              </span>
              <span className="text-[11px] text-neutral-500 dark:text-neutral-400 font-mono hidden sm:inline-block">
                MERN &amp; Cross-Platform Dev
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 px-2 py-1 rounded-full liquid-pill">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3.5 py-1.5 rounded-full text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:bg-white/75 dark:hover:bg-white/10 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs & Theme Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />

            <button
              onClick={onOpenResume}
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-neutral-900 to-slate-800 text-white hover:from-blue-600 hover:to-indigo-600 dark:from-white dark:to-slate-100 dark:text-neutral-950 dark:hover:from-sky-300 dark:hover:to-blue-200 shadow-md shadow-blue-500/10 border border-white/20 transition-all duration-300 active:scale-95"
            >
              <FileText className="w-4 h-4 text-sky-400 dark:text-blue-600" />
              <span>Resume</span>
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 md:hidden rounded-full liquid-pill flex items-center justify-center text-neutral-700 dark:text-neutral-200 hover:border-blue-500/40 active:scale-95 transition-all focus:outline-none"
              aria-label="Toggle mobile navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Floating Liquid Glass Sheet */}
      {mobileMenuOpen && (
        <>
          {/* Tap-outside backdrop */}
          <div
            className="fixed inset-0 top-16 bg-slate-950/35 backdrop-blur-[2px] md:hidden -z-10"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="md:hidden mt-2.5 mx-1 rounded-3xl liquid-glass p-4 shadow-2xl space-y-3 animate-in slide-in-from-top-2 duration-200">
            {/* Sheet Header */}
            <div className="flex items-center justify-between px-2 pb-2 border-b border-neutral-200/70 dark:border-white/10">
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Navigation
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available
              </span>
            </div>

            {/* Nav Links with Icons */}
            <div className="space-y-1.5">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-white/60 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.09] border border-neutral-200/70 dark:border-white/10 text-sm font-semibold text-neutral-800 dark:text-neutral-100 transition-all active:scale-[0.99]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-neutral-100 dark:bg-white/5 border border-neutral-200/70 dark:border-white/10 flex items-center justify-center">
                        <Icon className={`w-4 h-4 ${link.color}`} />
                      </span>
                      <span>{link.label}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-neutral-400" />
                  </a>
                );
              })}
            </div>

            {/* Resume CTA + Social Pills */}
            <div className="pt-2 border-t border-neutral-200/70 dark:border-white/10 space-y-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl text-sm font-semibold bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25 border border-white/20 active:scale-[0.99] transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>View &amp; Download Resume PDF</span>
              </button>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium bg-white/60 dark:bg-white/[0.04] border border-neutral-200/70 dark:border-white/10 text-neutral-700 dark:text-neutral-200"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium bg-white/60 dark:bg-white/[0.04] border border-neutral-200/70 dark:border-white/10 text-neutral-700 dark:text-neutral-200"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-500" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personal.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium bg-white/60 dark:bg-white/[0.04] border border-neutral-200/70 dark:border-white/10 text-neutral-700 dark:text-neutral-200"
                >
                  <FacebookIcon className="w-3.5 h-3.5 text-blue-600" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
