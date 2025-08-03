import { COLORS } from "@/app/utils/constants";
export default function Button({ children, variant = "primary", onClick }) {
  const styleMap = {
    primary: {
      backgroundColor: COLORS.accent,
      color: COLORS.textPrimary,
      border: "none",
    },
    outline: {
      backgroundColor: "transparent",
      color: COLORS.accent,
      border: `1px solid ${COLORS.accent}`,
    },
  };

  return (
    <button
      style={{
        padding: "12px 24px",
        borderRadius: "8px",
        fontWeight: "600",
        fontSize: "14px",
        transition: "all 0.3s ease",
        cursor: "pointer",
        ...styleMap[variant],
      }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
