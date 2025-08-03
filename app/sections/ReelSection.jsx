import { REELS } from "@/app/utils/reels";
import ReelCard from "@/app/components/ReelCard";

export default function ReelSection() {
  return (
    <section className="flex flex-1 gap-6 flex-wrap justify-center">
      <div className="flex md:grid md:grid-cols-3 gap-4 overflow-x-auto md:overflow-visible scrollbar-hide px-1 snap-x snap-mandatory">
        {REELS.map((reel) => (
          <div
            key={reel.id}
            className="shrink-0 md:shrink snap-start snap-always sm:m-5 md:m-0"
          >
            <ReelCard
              videoUrl={reel.videoUrl}
              caption={reel.caption}
              instaLink={reel.instaUrl}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
