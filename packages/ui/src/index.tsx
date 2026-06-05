import type { PropsWithChildren } from "react";

export function Panel({
  title,
  children
}: PropsWithChildren<{ title: string }>) {
  return (
    <section
      style={{
        border: "1px solid rgba(148, 163, 184, 0.18)",
        borderRadius: "20px",
        padding: "22px",
        background: "rgba(15, 23, 42, 0.72)",
        boxShadow: "0 18px 60px rgba(15, 23, 42, 0.35)",
        backdropFilter: "blur(12px)"
      }}
    >
      <h2
        style={{
          margin: "0 0 16px",
          fontSize: "18px",
          color: "#f8fafc"
        }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
