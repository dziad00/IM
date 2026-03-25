"use client";

interface Props {
  content: string;
  primaryLabel: string;
  secondaryLabel: string;
  onPrimary: () => void;
  onSecondary: () => void;
}

export default function MatcherTooltip({ content, primaryLabel, secondaryLabel, onPrimary, onSecondary }: Props) {
  return (
    // drop-shadow on the wrapper so the shadow follows the card + arrow as one shape
    <div style={{ position: "relative", width: 301, filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.12))" }}>
      {/* Card */}
      <div
        className="rounded-xl flex flex-col gap-3"
        style={{
          background: "#fff",
          border: "1px solid #EBECED",
          padding: 16,
        }}
      >
        <p className="text-[13px] leading-[20px]" style={{ color: "#1a1a2e" }}>
          {content}
        </p>

        <div className="flex gap-2">
          <button
            onClick={onSecondary}
            className="flex-1 text-[13px] font-semibold py-1.5 rounded-lg"
            style={{ border: "1.5px solid #EBECED", color: "#455065", background: "#fff" }}
          >
            {secondaryLabel}
          </button>
          <button
            onClick={onPrimary}
            className="flex-1 text-[13px] font-semibold py-1.5 rounded-lg text-white"
            style={{ background: "#204ECF" }}
          >
            {primaryLabel}
          </button>
        </div>
      </div>

      {/* Arrow — border layer (matches card border colour) */}
      <div style={{
        position: "absolute",
        right: -10,
        top: 16,
        width: 0,
        height: 0,
        borderTop: "9px solid transparent",
        borderBottom: "9px solid transparent",
        borderLeft: "9px solid #EBECED",
      }} />
      {/* Arrow — fill layer (matches card background, sits 1px inside border layer) */}
      <div style={{
        position: "absolute",
        right: -9,
        top: 17,
        width: 0,
        height: 0,
        borderTop: "8px solid transparent",
        borderBottom: "8px solid transparent",
        borderLeft: "8px solid #fff",
      }} />
    </div>
  );
}
