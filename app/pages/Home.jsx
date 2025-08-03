"use client";
import Image from "next/image";
import { COLORS } from "@/app/utils/constants";
import Card from "@/app/components/Card";
import Tag from "@/app/components/Tag";
import Button from "@/app/components/Button";

export default function Home() {
  return (
    <div
      className="min-h-screen w-full px-6 md:px-16 py-12"
      style={{ backgroundColor: COLORS.background, color: COLORS.textPrimary }}
    >
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT SECTION */}
        <div>
          {/* <div className="flex flex-wrap gap-3 mb-6">
            <Image src="/badges/iso.png" alt="ISO" width={60} height={60} />
            <Image
              src="/badges/clutch1.png"
              alt="Clutch"
              width={60}
              height={60}
            />
            <Image
              src="/badges/clutch2.png"
              alt="Clutch"
              width={60}
              height={60}
            />
          </div> */}

          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            <span className="text-[color:var(--cta)]">10x</span> Your Brand
            Reach <br />
            with Visual Storytelling
          </h1>
          <p className="text-lg text-[color:var(--textSecondary)] mb-6 max-w-lg">
            We help creators, brands, and teams build a visual identity with
            pro-level content.
          </p>

          <Button variant="primary">Book a Shoot</Button>
        </div>

        {/* RIGHT SECTION – Case Study Style */}
        <div
          className="rounded-xl bg-black border border-[color:var(--accent)] p-6 shadow-xl"
          style={{ backgroundColor: "#111" }}
        >
          <p className="text-sm text-[color:var(--cta)] mb-2">
            ✨ Our Recent Work
          </p>
          <h3 className="text-2xl font-bold mb-4">X – Model Shoot</h3>
          <p className="text-sm mb-4 text-[color:var(--textSecondary)]">
            “The street-style shoot by your team went viral on Instagram within
            2 days. Lighting, vibe, and direction was 🔥 — my next collab is
            already in plan!”
          </p>

          <div className="flex flex-wrap gap-4 text-sm font-medium mt-6">
            <div className="bg-[#222] px-4 py-2 rounded-xl text-center">
              <p className="text-cta">Views</p>
              <p className="text-white text-lg font-semibold">68.2K</p>
            </div>
            <div className="bg-[#222] px-4 py-2 rounded-xl text-center">
              <p className="text-cta">Saves</p>
              <p className="text-white text-lg font-semibold">12.1K</p>
            </div>
            <div className="bg-[#222] px-4 py-2 rounded-xl text-center">
              <p className="text-cta">Bookings</p>
              <p className="text-white text-lg font-semibold">37</p>
            </div>
          </div>

          <Button variant="secondary" className="mt-6">
            Check This Shoot →
          </Button>
        </div>
      </div>

      {/* Optional Reels Section */}
      <div className="my-16">
        <h2 className="text-2xl font-semibold mb-6">Latest Reels</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <Card
            title="Model Shoot – X"
            description="Street-style fashion editorial in Mumbai"
            image="/imgs/model.jpg"
          >
            <Tag text="Fashion" />
          </Card>
        </div>
      </div>
    </div>
  );
}
