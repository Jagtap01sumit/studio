import { COLORS } from "@/app/utils/constants";

export default function ReelCard({ videoUrl, caption, instaLink }) {
  return (
    <div className="relative aspect-[9/11] w-[245px] rounded-xl overflow-hidden shadow-lg group bg-black">
      <video
        src={videoUrl}
        muted
        loop
        playsInline
        preload="auto"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        onMouseOver={(e) => {
          e.currentTarget.muted = true;
          e.currentTarget.play();
        }}
        onMouseOut={(e) => {
          e.currentTarget.pause();
          e.currentTarget.currentTime = 0; // Optional: reset to start
        }}
      />

      {caption && (
        <div className="absolute bottom-0 w-full bg-black/50 text-white text-xs p-2">
          {caption}
        </div>
      )}

      {instaLink && (
        <a
          href={instaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-2 right-2 bg-white text-black text-[10px] px-2 py-1 rounded-full shadow-md hover:bg-brand-cta"
        >
          Watch on IG
        </a>
      )}
    </div>
  );
}
