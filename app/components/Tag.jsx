import { COLORS } from "@/app/utils/constants";
export default function Tag({ text }) {
  return (
    <span
      className="text-xs font-semibold uppercase px-3 py-1 rounded-full"
      style={{
        backgroundColor: COLORS.cta,
        color: COLORS.background,
      }}
    >
      {text}
    </span>
  );
}
