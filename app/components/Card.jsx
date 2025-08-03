import { COLORS } from "@/app/utils/constants";

export default function Card({ title, description, image, children }) {
  return (
    <div
      className="rounded-xl p-5 max-w-sm shadow-md transition-all duration-300 hover:shadow-lg"
      style={{
        backgroundColor: COLORS.background,
        color: COLORS.textPrimary,
        border: `1px solid ${COLORS.accent}`,
        boxShadow: `0 0 8px ${COLORS.accent}33`,
      }}
    >
      {image && (
        <img
          src={image}
          alt={title}
          className="rounded-lg mb-4 w-full h-48 object-cover"
        />
      )}
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p style={{ color: COLORS.textSecondary }} className="mb-3">
        {description}
      </p>
      {children}
    </div>
  );
}
