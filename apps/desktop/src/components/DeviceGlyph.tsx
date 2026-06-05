import type { DeviceTypeId } from "@shared/contracts";

export function DeviceGlyph({ type }: { type: DeviceTypeId }) {
  if (type === "localems") {
    return (
      <svg viewBox="0 0 120 120" className="desktop-glyph">
        <circle cx="60" cy="60" r="46" className="glyph-ring" />
        <rect x="35" y="42" width="50" height="36" rx="10" className="glyph-stroke" />
        <path d="M46 60h10l6-10 8 18 5-8h9" className="glyph-path" />
        <path d="M44 84h32" className="glyph-stroke" />
        <path d="M52 40v-8M68 40v-8M84 50h8" className="glyph-stroke" />
      </svg>
    );
  }

  if (type === "bms") {
    return (
      <svg viewBox="0 0 120 120" className="desktop-glyph">
        <circle cx="60" cy="60" r="46" className="glyph-ring" />
        <rect x="40" y="40" width="36" height="40" rx="8" className="glyph-stroke" />
        <path d="M54 48v24M62 56l-8 8 8 8" className="glyph-path" />
        <path d="M76 50h6v20h-6" className="glyph-stroke" />
        <path d="M52 34h12" className="glyph-stroke" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className="desktop-glyph">
      <circle cx="60" cy="60" r="46" className="glyph-ring" />
      <rect x="42" y="42" width="36" height="36" rx="8" className="glyph-stroke" />
      <path d="M50 62h20M56 54h8M56 70h8" className="glyph-path" />
      <path d="M58 34v8M58 78v8M34 60h8M78 60h8" className="glyph-stroke" />
      <path d="M86 42l-6 6M40 80l-6 6M80 80l6 6M40 40l-6-6" className="glyph-stroke" />
    </svg>
  );
}
