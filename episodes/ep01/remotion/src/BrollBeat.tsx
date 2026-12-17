import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND } from "./Brand";
import { formatINR } from "./EditorialLayout";

interface BrollBeatProps {
  visual: string;
  motion: string;
  overlay: string;
  durationInFrames: number;
  isFirst?: boolean;
  isLast?: boolean;
}

const HUD_CONFIG: Record<
  string,
  { leftTag?: string; rightTitle?: string; rightVal?: string; accent?: string; alert?: boolean }
> = {
  sc02_tag: {
    leftTag: "OFFICIAL CONTEXT  •  MoSPI PLFS 2025",
    rightTitle: "SURVEY AVERAGE (MALE / FEMALE)",
    rightVal: "₹24,217 / ₹18,353",
    accent: BRAND.gold,
  },
  fict_badge: {
    leftTag: "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE",
    rightTitle: "TAKE-HOME SALARY",
    rightVal: "₹1,00,000",
    accent: BRAND.teal,
  },
  fict_emi: {
    leftTag: "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE",
    rightTitle: "LOAN EMIs COMMITTED",
    rightVal: "- ₹48,000",
    accent: BRAND.alert,
    alert: true,
  },
  fict_house: {
    leftTag: "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE",
    rightTitle: "REMAINING AFTER EMIs",
    rightVal: "₹52,000",
    accent: BRAND.gold,
  },
  fict_fam: {
    leftTag: "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE",
    rightTitle: "TOTAL MONTHLY EXPENSES",
    rightVal: "₹98,000",
    accent: BRAND.alert,
    alert: true,
  },
  fict_shock: {
    leftTag: "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE",
    rightTitle: "AFTER ₹15,000 SHOCK",
    rightVal: "- ₹13,000 GAP",
    accent: BRAND.alert,
    alert: true,
  },
  sc04_tag: {
    leftTag: "MoSPI CPI NOV 2026 (PROVISIONAL)",
    rightTitle: "RETAIL / FOOD INFLATION",
    rightVal: "6.17% / 9.04%",
    accent: BRAND.alert,
  },
  sc04_basket: {
    leftTag: "ILLUSTRATIVE FOOD BASKET (+9.04%)",
    rightTitle: "₹10,000  →",
    rightVal: "₹10,904",
    accent: BRAND.alert,
    alert: true,
  },
  sc05_tag: {
    leftTag: "RBI FINANCIAL STABILITY REPORT (JUN 2026)",
    rightTitle: "NON-HOUSING BORROWINGS",
    rightVal: "58.4%",
    accent: BRAND.gold,
  },
  sc06_tag: {
    leftTag: "CONCEPTUAL EXAMPLE  •  LIFESTYLE INFLATION",
    rightTitle: "SURPLUS CHANGE",
    rightVal: "₹0",
    accent: BRAND.gold,
  },
  sc07_tag: {
    leftTag: "RBI CREDIT CARD DIRECTIONS (OCT 2026)",
    rightTitle: "ILLUSTRATIVE BILL",
    rightVal: "₹20,000 DUE",
    accent: BRAND.alert,
  },
  sc08_tag: {
    leftTag: "MoSPI HCES 2023–24  •  URBAN MPCE",
    rightTitle: "FOOD / NON-FOOD",
    rightVal: "39.7% / 60.3%",
    accent: BRAND.teal,
  },
  sc09_tag: {
    leftTag: "FICTIONAL COMPARISON  •  INCOME vs FLEXIBILITY",
    rightTitle: "BUFFER A vs BUFFER B",
    rightVal: "₹2k vs ₹15k",
    accent: BRAND.teal,
  },
};

export const BrollBeat: React.FC<BrollBeatProps> = ({
  visual,
  motion,
  overlay,
  durationInFrames,
  isFirst = false,
  isLast = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Smooth Ken Burns motion (1.0 -> 1.07)
  let scale = 1.03;
  let tx = 0;
  if (motion === "zoom_in") {
    scale = interpolate(progress, [0, 1], [1.0, 1.07]);
  } else if (motion === "zoom_out") {
    scale = interpolate(progress, [0, 1], [1.07, 1.0]);
  } else if (motion === "pan_right") {
    scale = 1.08;
    tx = interpolate(progress, [0, 1], [-24, 24]);
  } else if (motion === "pan_left") {
    scale = 1.08;
    tx = interpolate(progress, [0, 1], [24, -24]);
  }

  // Smooth entrance/exit fade
  const fadeInOp = isFirst
    ? interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" })
    : interpolate(frame, [0, 8], [0.85, 1], { extrapolateRight: "clamp" });
  const fadeOutOp = isLast
    ? interpolate(frame, [Math.max(0, durationInFrames - 24), durationInFrames], [1, 0], {
        extrapolateLeft: "clamp",
      })
    : 1;

  const hudSpring = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 200 } });
  const hud = HUD_CONFIG[overlay];

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navy, opacity: Math.min(fadeInOp, fadeOutOp) }}>
      <Img
        src={staticFile(visual)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translateX(${tx}px)`,
        }}
      />
      {/* Cinematic documentary vignette + top scrim for crisp HUD contrast */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(11,18,33,0.05) 45%, rgba(11,18,33,0.68) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 220,
          background: "linear-gradient(180deg, rgba(11,18,33,0.72) 0%, rgba(11,18,33,0) 100%)",
        }}
      />

      {/* Special SC01 Hook Overlays */}
      {overlay === "toast_credit" && <NotificationToast />}
      {overlay === "bal_100k" && <BalanceChip title="AVAILABLE BALANCE" value="₹1,00,000" accent={BRAND.teal} />}
      {overlay === "deductions" && <DeductionsCascade />}
      {overlay === "bal_2k" && (
        <BalanceChip title="MONTH-END BALANCE" value="₹2,000" accent={BRAND.alert} alert />
      )}
      {overlay === "sc09_quote" && <ClosingQuoteOverlay />}

      {/* Standard Editorial HUD Pill */}
      {hud && (
        <div
          style={{
            position: "absolute",
            top: 52,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            opacity: hudSpring,
            transform: `translateY(${(1 - hudSpring) * -12}px)`,
          }}
        >
          {hud.leftTag ? (
            <div
              style={{
                backgroundColor: "rgba(14, 24, 44, 0.90)",
                border: `2px solid ${BRAND.gold}`,
                borderRadius: 10,
                padding: "10px 22px",
                fontSize: 20,
                fontWeight: 700,
                color: BRAND.goldSoft,
                letterSpacing: 0.6,
              }}
            >
              {hud.leftTag}
            </div>
          ) : (
            <div />
          )}

          {hud.rightTitle && hud.rightVal && (
            <div
              style={{
                backgroundColor: hud.alert ? "rgba(42, 20, 26, 0.92)" : "rgba(14, 24, 44, 0.92)",
                border: `2px solid ${hud.accent ?? BRAND.gold}`,
                borderRadius: 14,
                padding: "14px 28px",
                minWidth: 340,
              }}
            >
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: hud.alert ? BRAND.alert : BRAND.muted,
                  letterSpacing: 0.8,
                }}
              >
                {hud.rightTitle}
              </div>
              <div
                style={{
                  fontSize: 38,
                  fontWeight: 700,
                  color: hud.alert ? BRAND.ivory : hud.accent ?? BRAND.goldSoft,
                  marginTop: 4,
                }}
              >
                {hud.rightVal}
              </div>
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};

const NotificationToast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Appears around 2.0s (frame 60) synced with notification chime
  const p = spring({ frame: Math.max(0, frame - 56), fps, config: { damping: 180 } });
  const visible = frame >= 56;
  if (!visible) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: 64,
        left: "50%",
        transform: `translate(-50%, ${(1 - p) * -40}px)`,
        opacity: p,
        backgroundColor: "rgba(15, 25, 45, 0.95)",
        border: `2px solid ${BRAND.teal}`,
        borderRadius: 18,
        padding: "20px 36px",
        display: "flex",
        alignItems: "center",
        gap: 24,
        boxShadow: "0 18px 45px rgba(0,0,0,0.5)",
      }}
    >
      <div
        style={{
          width: 14,
          height: 54,
          borderRadius: 7,
          backgroundColor: BRAND.teal,
        }}
      />
      <div>
        <div style={{ fontSize: 18, fontWeight: 700, color: BRAND.teal, letterSpacing: 1 }}>
          SALARY CREDITED  •  01ST OF MONTH (FICTIONAL EXAMPLE)
        </div>
        <div style={{ fontSize: 42, fontWeight: 700, color: BRAND.ivory, marginTop: 4 }}>
          + ₹1,00,000
        </div>
      </div>
    </div>
  );
};

const BalanceChip: React.FC<{
  title: string;
  value: string;
  accent: string;
  alert?: boolean;
}> = ({ title, value, accent, alert = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 200 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 52,
        left: 72,
        right: 72,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        opacity: p,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(14, 24, 44, 0.90)",
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 10,
          padding: "10px 22px",
          fontSize: 20,
          fontWeight: 700,
          color: BRAND.goldSoft,
        }}
      >
        FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE
      </div>
      <div
        style={{
          backgroundColor: alert ? "rgba(44, 20, 26, 0.94)" : "rgba(14, 24, 44, 0.92)",
          border: `2px solid ${accent}`,
          borderRadius: 14,
          padding: "16px 30px",
          transform: `scale(${0.94 + 0.06 * p})`,
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 700, color: alert ? BRAND.alert : BRAND.muted }}>
          {title}
        </div>
        <div style={{ fontSize: 44, fontWeight: 700, color: alert ? BRAND.ivory : accent, marginTop: 4 }}>
          {value}
        </div>
      </div>
    </div>
  );
};

const DeductionsCascade: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = [
    { label: "Home Loan EMI", amt: "- ₹28,000", delay: 8, val: 28000 },
    { label: "Car Loan EMI", amt: "- ₹12,000", delay: 28, val: 12000 },
    { label: "School Fees", amt: "- ₹8,000", delay: 48, val: 8000 },
    { label: "Household & Other", amt: "- ₹50,000", delay: 68, val: 50000 },
  ];
  let deducted = 0;
  for (const it of items) {
    const p = interpolate(frame, [it.delay, it.delay + 18], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    deducted += it.val * p;
  }
  const rem = Math.max(2000, Math.round(100000 - deducted));

  return (
    <AbsoluteFill>
      <BalanceChip title="REMAINING BALANCE" value={formatINR(rem)} accent={rem < 20000 ? BRAND.alert : BRAND.goldSoft} alert={rem < 20000} />
      <div
        style={{
          position: "absolute",
          top: 195,
          right: 72,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {items.map((it) => {
          const p = spring({ frame: Math.max(0, frame - it.delay), fps, config: { damping: 200 } });
          if (frame < it.delay) return null;
          return (
            <div
              key={it.label}
              style={{
                opacity: p,
                transform: `translateX(${(1 - p) * 32}px)`,
                backgroundColor: "rgba(18, 29, 51, 0.94)",
                borderLeft: `5px solid ${BRAND.alert}`,
                borderRadius: 10,
                padding: "12px 24px",
                display: "flex",
                justifyContent: "space-between",
                width: 420,
              }}
            >
              <span style={{ fontSize: 24, fontWeight: 600, color: BRAND.ivory }}>{it.label}</span>
              <span style={{ fontSize: 24, fontWeight: 700, color: BRAND.alert }}>{it.amt}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const ClosingQuoteOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 200 } });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(11, 18, 33, 0.62)",
      }}
    >
      <div
        style={{
          opacity: p,
          transform: `translateY(${(1 - p) * 20}px)`,
          maxWidth: 1320,
          textAlign: "center",
          padding: "48px 64px",
          backgroundColor: "rgba(18, 29, 51, 0.90)",
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 18,
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 700, color: BRAND.gold, letterSpacing: 1.4 }}>
          THE REAL MEASURE
        </div>
        <div style={{ fontSize: 48, fontWeight: 700, color: BRAND.ivory, marginTop: 18, lineHeight: 1.3 }}>
          “Paisa kamana zaroori hai —
          <br />
          <span style={{ color: BRAND.goldSoft }}>lekin paiso ki tension se azaad hona bhi utna hi zaroori hai.”</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
