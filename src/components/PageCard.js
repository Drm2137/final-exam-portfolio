function PageCard({ theme, title, subtitle, centered = false, children }) {
  const isDark = theme === "dark";

  return (
    <div
      style={{
        background: isDark ? "rgba(15,17,32,0.9)" : "#ffffff",
        borderRadius: "14px",
        padding: "48px 40px",
        border: isDark
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid #e5e7eb",
        boxShadow: isDark
          ? "0 0 60px rgba(120,120,255,0.15)"
          : "0 10px 30px rgba(0,0,0,0.08)",
        color: isDark ? "#eaeaf0" : "#1f2937",
        textAlign: centered ? "center" : "left"
      }}
    >
      {title && (
        <h2
          style={{
            color: isDark ? "#7dd3fc" : "#2563eb",
            marginBottom: "12px"
          }}
        >
          {title}
        </h2>
      )}

      {subtitle && (
        <p
          style={{
            color: isDark ? "#b6b8d6" : "#4b5563",
            marginBottom: "24px"
          }}
        >
          {subtitle}
        </p>
      )}

      {children}
    </div>
  );
}

export default PageCard;
