"use client";
import Link from "next/link";
import { COLORS } from "@/app/utils/constants";
import { FiInstagram, FiMail, FiPhone } from "react-icons/fi";

export default function Footer() {
  return (
    <footer
      className="pt-12 pb-6 px-6 md:px-16 mt-16"
      style={{
        backgroundColor: COLORS.cardBackground,
        color: COLORS.textPrimary,
      }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 border-b pb-8 border-[color:var(--border)]">
        {/* BRAND */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-[color:var(--cta)]">
            Autofocusstudio
          </h2>
          <p className="text-sm text-[color:var(--textSecondary)]">
            Visual storytelling that elevates your brand. From shoots to SEO —
            we do it all.
          </p>
        </div>

        {/* NAV LINKS */}
        <div>
          <h4 className="text-md font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-[color:var(--textSecondary)]">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/services">Services</Link>
            </li>
            <li>
              <Link href="/portfolio">Portfolio</Link>
            </li>
            <li>
              <Link href="/reels">Reels</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-md font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-[color:var(--textSecondary)]">
            <li className="flex items-center gap-2">
              <FiMail /> hello@shotcraft.agency
            </li>
            <li className="flex items-center gap-2">
              <FiPhone /> +91-98765-43210
            </li>
            <li className="flex items-center gap-2">
              <FiInstagram />{" "}
              <a
                href="https://instagram.com/Autofocusstudio.co.in"
                target="_blank"
              >
                @Autofocusstudio.co.in
              </a>
            </li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h4 className="text-md font-semibold mb-3">Stay Updated</h4>
          <form className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-2 rounded bg-[#332C46] border border-gray-600 text-sm text-white"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[color:var(--cta)] text-black rounded font-semibold text-sm"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="mt-6 text-center text-xs text-[color:var(--textSecondary)]">
        © {new Date().getFullYear()} Autofocusstudio Agency. All rights
        reserved.
      </div>
    </footer>
  );
}
