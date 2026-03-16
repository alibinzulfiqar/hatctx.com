"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  {
    label: "About",
    children: [
      { label: "About us", href: "/about", desc: "Our mission & history" },
      { label: "Contact us", href: "/staff", desc: "Get in touch" },
      { label: "Careers", href: "/careers", desc: "Join our team" },
      { label: "Board", href: "/board", desc: "Board of Commissioners" },
      { label: "Our staff", href: "/staff", desc: "Meet the team" },
      { label: "News", href: "/news", desc: "Latest updates" },
    ],
  },
  {
    label: "Applicants",
    children: [
      { label: "Waitlists", href: "/waitlists", desc: "Check waitlist status" },
      { label: "Housing programs", href: "/housing", desc: "Explore all programs" },
      { label: "Our properties", href: "/housing/properties", desc: "Browse locations" },
      { label: "Porting in", href: "/assistance/porting-in", desc: "Transfer your voucher" },
      { label: "Rental assistance", href: "/assistance", desc: "Financial support" },
      { label: "Homelessness programs", href: "/assistance/homelessness-assistance", desc: "Support services" },
    ],
  },
  {
    label: "Residents",
    children: [
      { label: "Pay your rent", href: "/housing/resident-services/pay", desc: "Online payment portal" },
      { label: "Resident Spotlight", href: "/resident-spotlight", desc: "Community stories" },
      { label: "Events", href: "/events", desc: "Upcoming activities" },
      { label: "FSS Program", href: "/housing/fss", desc: "Family Self-Sufficiency" },
      { label: "Resident Advisory Board", href: "/housing/resident-advisory-board", desc: "Your voice matters" },
      { label: "Resources", href: "/resources", desc: "Helpful resources" },
      { label: "All services", href: "/housing/resident-services", desc: "Complete service list" },
    ],
  },
  {
    label: "Moving to Work",
    href: "/moving-to-work",
  },
  {
    label: "Landlords",
    children: [
      { label: "Landlord information", href: "/assistance/landlords", desc: "Partner with us" },
      { label: "FAQs", href: "/assistance/faqs", desc: "Common questions" },
      { label: "Landlord documents", href: "/documents/landlords", desc: "Forms & documents" },
    ],
  },
  {
    label: "Doing Business",
    children: [
      { label: "Partnerships", href: "/development", desc: "Development opportunities" },
      { label: "Requests for Proposals", href: "/requests-for-proposals", desc: "Current RFPs" },
      { label: "TCFC", href: "/development/tcfc", desc: "Facilities Corporation" },
      { label: "TCDC", href: "/development/tcdc", desc: "Development Corporation" },
    ],
  },
  {
    label: "More",
    children: [
      { label: "Forms", href: "/forms", desc: "Downloadable forms" },
      { label: "Policy changes", href: "/policy-changes", desc: "Recent updates" },
      { label: "All documents", href: "/documents", desc: "Document library" },
      { label: "Affiliates", href: "/affordable-housing-affiliates", desc: "Partner organizations" },
    ],
  },
];

/* ─── Hover Dropdown ─── */
function DesktopDropdown({
  items,
  isOpen,
}: {
  items: { label: string; href: string; desc?: string }[];
  isOpen: boolean;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 rounded-2xl overflow-hidden z-50 glass shadow-xl shadow-primary/8 border border-white/60"
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />
          <div className="p-2">
            {items.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                className="group flex flex-col gap-0.5 px-4 py-3 rounded-xl text-text hover:bg-accent/5 transition-all duration-200"
              >
                <span className="text-sm font-medium group-hover:text-accent transition-colors">
                  {item.label}
                </span>
                {item.desc && (
                  <span className="text-xs text-text-light group-hover:text-text-muted transition-colors">
                    {item.desc}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = useCallback((label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setHoveredDropdown(label);
  }, []);

  const handleMouseLeave = useCallback(() => {
    timeoutRef.current = setTimeout(() => setHoveredDropdown(null), 150);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "glass shadow-lg shadow-primary/5"
          : "bg-white/80 backdrop-blur-md"
      )}
    >
      {/* Animated top accent bar */}
      <div className="h-[2px] bg-gradient-to-r from-primary via-accent to-accent-light" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 group">
            <Image
              src="/images/hatc-logo-text.svg"
              alt="Housing Authority of Travis County"
              width={200}
              height={48}
              className="h-10 lg:h-11 w-auto transition-transform duration-300 group-hover:scale-[1.02]"
              priority
            />
          </Link>

          {/* Desktop Nav — hover-based dropdowns */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => {
              if (item.href) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="relative px-3.5 py-2 text-[13px] font-semibold tracking-wide text-text-muted hover:text-primary transition-colors rounded-lg group"
                  >
                    {item.label}
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-accent rounded-full transition-all duration-300 group-hover:w-3/4" />
                  </Link>
                );
              }
              const isOpen = hoveredDropdown === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    className={cn(
                      "relative flex items-center gap-1 px-3.5 py-2 text-[13px] font-semibold tracking-wide rounded-lg transition-all duration-300 group",
                      isOpen
                        ? "text-accent"
                        : "text-text-muted hover:text-primary"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "w-3 h-3 transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                    />
                    <span
                      className={cn(
                        "absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] bg-accent rounded-full transition-all duration-300",
                        isOpen ? "w-3/4" : "w-0 group-hover:w-3/4"
                      )}
                    />
                  </button>
                  {item.children && (
                    <DesktopDropdown items={item.children} isOpen={isOpen} />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Mobile toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2.5 rounded-xl text-text-muted hover:text-primary hover:bg-surface-alt transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="lg:hidden overflow-hidden border-t border-border-light/50"
          >
            <div className="glass">
              <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1 max-h-[75vh] overflow-y-auto">
                {navItems.map((item) => {
                  if (item.href) {
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-4 py-3 text-sm font-medium text-text-muted hover:text-accent hover:bg-accent/5 rounded-xl transition-all"
                      >
                        {item.label}
                      </Link>
                    );
                  }
                  return (
                    <MobileDropdown
                      key={item.label}
                      label={item.label}
                      items={item.children!}
                      onClose={() => setMobileOpen(false)}
                    />
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileDropdown({
  label,
  items,
  onClose,
}: {
  label: string;
  items: { label: string; href: string; desc?: string }[];
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all",
          open ? "text-accent bg-accent/5" : "text-text-muted hover:text-accent hover:bg-accent/5"
        )}
      >
        {label}
        <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pl-4 py-1 space-y-0.5">
              {items.map((child) => (
                <Link
                  key={child.href + child.label}
                  href={child.href}
                  onClick={onClose}
                  className="block px-4 py-2.5 text-sm text-text-muted hover:text-accent hover:bg-accent/5 rounded-xl transition-all"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
