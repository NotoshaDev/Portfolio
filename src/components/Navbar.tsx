"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X, Home, Briefcase, User, Mail, Zap } from "lucide-react";
import { useState, useEffect } from "react";

const navItems = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/proyectos", label: "Proyectos", icon: Briefcase },
  { href: "/sobre-mi", label: "Sobre Mí", icon: User },
  { href: "/contacto", label: "Contacto", icon: Mail },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled 
          ? "bg-terminal-bg/80 backdrop-blur-md border-b border-terminal-border/50 shadow-lg shadow-terminal-green/5" 
          : "bg-terminal-bg/50 backdrop-blur-sm border-b border-terminal-border/30"
      )}
    >
      <div className="w-full px-4 md:px-8">
        <div className="flex h-16 items-center max-w-7xl mx-auto">
          {/* Logo */}
          <Link 
            href="/" 
            className="group flex items-center gap-2 text-lg md:text-xl font-bold tracking-tight"
          >
            <span className="text-terminal-green group-hover:rotate-180 transition-transform duration-500">
              <Zap size={20} fill="currentColor" />
            </span>
            <span className="text-terminal-fg group-hover:text-terminal-green transition-colors duration-300">
              NotoshaDev
            </span>
            <span className="text-terminal-green animate-pulse">_</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12 ml-auto">
            <div className="flex items-center gap-3">
              {navItems.slice(0, -1).map((item, index) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative px-4 py-2 text-sm transition-colors duration-300 group flex items-center gap-2",
                      pathname === item.href
                        ? "text-terminal-fg"
                        : "text-terminal-muted hover:text-terminal-fg"
                    )}
                  >
                    <Icon size={16} className="group-hover:scale-110 transition-transform" />
                    <span className="hidden lg:inline">
                      <span className="text-terminal-green text-xs mr-1">0{index + 1}.</span>
                      {item.label}
                    </span>
                    <span className="lg:hidden">{item.label}</span>
                    {/* Underline animation */}
                    <span 
                      className={cn(
                        "absolute bottom-0 left-0 h-0.5 bg-terminal-green transition-all duration-300",
                        pathname === item.href 
                          ? "w-full" 
                          : "w-0 group-hover:w-full"
                      )}
                    />
                  </Link>
                );
              })}
            </div>
            
            {/* CTA Button */}
            <Link
              href="/contacto"
              className="relative px-5 py-2 bg-terminal-green/10 text-terminal-green border border-terminal-green/30 rounded-full text-sm font-medium hover:bg-terminal-green hover:text-terminal-bg transition-all duration-300 hover:scale-105 group overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Mail size={16} />
                Hablemos
              </span>
              {/* Glow effect */}
              <span className="absolute inset-0 bg-terminal-green/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className={cn(
              "md:hidden p-2 rounded transition-all duration-300",
              isOpen 
                ? "text-terminal-green bg-terminal-green/10 rotate-90" 
                : "text-terminal-muted hover:text-terminal-green hover:bg-terminal-green/5"
            )}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isOpen 
              ? "max-h-96 opacity-100 border-t border-terminal-border/30" 
              : "max-h-0 opacity-0"
          )}
        >
          <div className="py-4 space-y-1">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 text-sm rounded transition-all duration-300",
                    pathname === item.href
                      ? "text-terminal-fg bg-terminal-green/10 border-l-2 border-terminal-green"
                      : "text-terminal-muted hover:text-terminal-fg hover:bg-terminal-green/5 hover:translate-x-1"
                  )}
                  style={{
                    transitionDelay: isOpen ? `${index * 50}ms` : "0ms"
                  }}
                >
                  <Icon size={18} />
                  <span className="text-terminal-green text-xs">0{index + 1}.</span>
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
