import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./Brand";

export const EditorialCanvas: React.FC<{
  showGrid?: boolean;
  children: React.ReactNode;
}> = ({ showGrid = true, children }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.navy,
        color: BRAND.ivory,
        fontFamily: BRAND.fontSans,
        overflow: "hidden",
      }}
    >
      {showGrid && (
        <svg
          width={1920}
          height={1080}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {Array.from({ length: 23 }).map((_, i) => (
            <line
              key={`vx-${i}`}
              x1={(i + 1) * 80}
              y1={0}
              x2={(i + 1) * 80}
              y2={1080}
              stroke={BRAND.grid}
              strokeWidth={1}
            />
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={`hy-${i}`}
              x1={0}
              y1={(i + 1) * 80}
              x2={1920}
              y2={(i + 1) * 80}
              stroke={BRAND.grid}
              strokeWidth={1}
            />
          ))}
        </svg>
      )}
      <div
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          top: 68,
          height: 2,
          backgroundColor: BRAND.gold,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          bottom: 70,
          height: 2,
          backgroundColor: "#463E2A",
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

export const EditorialHeader: React.FC<{
  kicker: string;
  title: string;
  tag?: string;
}> = ({ kicker, title, tag }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 } });
  const opacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        top: 86,
        left: 96,
        right: 96,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        opacity,
        transform: `translateY(${(1 - enter) * 14}px)`,
      }}
    >
      <div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: BRAND.gold,
            letterSpacing: 1.2,
            textTransform: "uppercase",
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            color: BRAND.ivory,
            marginTop: 6,
            lineHeight: 1.15,
          }}
        >
          {title}
        </div>
      </div>
      {tag && (
        <div
          style={{
            backgroundColor: "#2E2414",
            border: `2px solid ${BRAND.gold}`,
            borderRadius: 8,
            padding: "8px 20px",
            fontSize: 20,
            fontWeight: 700,
            color: BRAND.goldSoft,
            whiteSpace: "nowrap",
            marginTop: 4,
          }}
        >
          {tag}
        </div>
      )}
    </div>
  );
};

export const EditorialFooter: React.FC<{ sourceText: string }> = ({ sourceText }) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 24,
        left: 96,
        right: 96,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ fontSize: 21, color: BRAND.muted }}>{sourceText}</div>
      <div style={{ fontSize: 20, fontWeight: 700, color: BRAND.gold, letterSpacing: 1 }}>
        THE INDIAN BREAKDOWN
      </div>
    </div>
  );
};

export const formatINR = (n: number): string => {
  const neg = n < 0;
  const abs = Math.round(Math.abs(n));
  const s = abs.toString();
  if (s.length <= 3) return `${neg ? "-" : ""}₹${s}`;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${neg ? "-" : ""}₹${rest},${last3}`;
};

export const useEaseOut = (delayFrames = 0, durationFrames = 18): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    durationInFrames: durationFrames,
    config: { damping: 200 },
  });
};
