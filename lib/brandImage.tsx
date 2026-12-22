/*
 * Drawings for the generated icons and share image (app/icon.tsx, app/apple-icon.tsx,
 * app/opengraph-image.tsx). Our own simple mark, not the reference's artwork:
 * an "F" on navy with a gold flight path.
 */

const navy = "#0F2742";
const gold = "#BF9F62";

/** Square mark: navy tile, white F, gold arc. `size` is the image size in px. */
export function BrandMark({ size, rounded = true }: { size: number; rounded?: boolean }) {
  const u = size / 100;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: navy,
        borderRadius: rounded ? 22 * u : 0,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 14 * u,
          top: 12 * u,
          width: 72 * u,
          height: 72 * u,
          borderTop: `${5 * u}px solid ${gold}`,
          borderRadius: "50%",
          transform: "rotate(-20deg)",
        }}
      />
      <div style={{ color: "#fff", fontSize: 64 * u, fontWeight: 700, lineHeight: 1, marginTop: 8 * u }}>F</div>
    </div>
  );
}
