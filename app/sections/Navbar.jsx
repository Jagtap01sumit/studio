"use client";
import Link from "next/link";
import { useState } from "react";
import { COLORS } from "@/app/utils/constants";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Reels", href: "/reels" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className="w-full z-50 fixed top-0 left-0 px-6 md:px-16 py-4 flex items-center justify-between"
      style={{ backgroundColor: COLORS.background }}
    >
      {/* Logo */}
      <Link href="/">
        <span className="text-2xl font-bold" style={{ color: COLORS.cta }}>
          Autofocusstudio
        </span>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm font-medium hover:text-[var(--accent)] transition"
            style={{ color: COLORS.textSecondary }}
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/book"
          className="px-5 py-2 rounded-full text-black text-sm font-semibold"
          style={{ backgroundColor: COLORS.cta }}
        >
          Book a Shoot
        </Link>
      </div>

      {/* Mobile Nav Toggle */}
      <div className="md:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)} className="text-white">
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-black p-6 flex flex-col gap-4 md:hidden shadow-md border-t border-[color:var(--accent)]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white text-sm font-medium"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            className="mt-2 px-5 py-2 bg-[color:var(--cta)] text-black rounded-full text-center font-semibold"
          >
            Book a Shoot
          </Link>
        </div>
      )}
    </nav>
  );
}
