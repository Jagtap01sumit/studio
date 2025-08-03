"use client";
import { COLORS } from "@/app/utils/constants";
import Home from "@/app/pages/Home";
import ReelSection from "./sections/ReelSection";
import Navbar from "@/app/sections/Navbar";
import FAQSection from "@/app/sections/FAQSection";
import Footer from "@/app/sections/Footer";
export default function HeroSection() {
  return (
    <div
      style={{
        backgroundColor: COLORS.background,
        color: COLORS.textPrimary,
        padding: "3rem",
      }}
    >
      <Navbar />
      <Home />
      <ReelSection />
      <FAQSection />
      <Footer />
    </div>
  );
}
