import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./Brand";
import { EditorialCanvas, EditorialFooter, EditorialHeader } from "./EditorialLayout";

export const RbiDebtDonutScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const arcP = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 200 } });
  const cardP = spring({ frame: Math.max(0, frame - 32), fps, config: { damping: 200 } });

  const r = 175;
  const circ = 2 * Math.PI * r;
  const targetLen = circ * 0.584 * arcP;

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="RBI FINANCIAL STABILITY REPORT (30 JUNE 2026)"
        title="Borrowing Composition vs Macro Debt Ratio"
        tag="OFFICIAL DATA (S5)"
      />

      {/* Animated Donut Card */}
      <div
        style={{
          position: "absolute",
          top: 240,
          left: 96,
          width: 880,
          height: 620,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 16,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.gold, marginBottom: 16 }}>
          Household Borrowings Mix (As of March 2026)
        </div>
        <div style={{ position: "relative", width: 440, height: 440 }}>
          <svg width={440} height={440} viewBox="0 0 440 440">
            <circle cx={220} cy={220} r={r} fill="none" stroke={BRAND.teal} strokeWidth={58} />
            <circle
              cx={220}
              cy={220}
              r={r}
              fill="none"
              stroke={BRAND.alert}
              strokeWidth={58}
              strokeDasharray={`${targetLen} ${circ}`}
              transform="rotate(-90 220 220)"
            />
          </svg>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 68, fontWeight: 700, color: BRAND.alert }}>
              {(58.4 * arcP).toFixed(1)}%
            </div>
            <div style={{ fontSize: 22, color: BRAND.ivory, marginTop: 4 }}>
              Non-Housing
              <br />
              Retail Loans
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 36, marginTop: 10, fontSize: 22 }}>
          <span style={{ color: BRAND.alert, fontWeight: 700 }}>■ 58.4% Non-Housing Retail</span>
          <span style={{ color: BRAND.teal, fontWeight: 700 }}>■ 41.6% Housing / Other</span>
        </div>
      </div>

      {/* Right Metrics Card */}
      <div
        style={{
          position: "absolute",
          top: 240,
          left: 1020,
          right: 96,
          height: 620,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 16,
          padding: "44px 46px",
          boxSizing: "border-box",
          opacity: cardP,
          transform: `translateX(${(1 - cardP) * 24}px)`,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.gold }}>TWO DISTINCT METRICS</div>
        <div style={{ fontSize: 74, fontWeight: 700, color: BRAND.goldSoft, marginTop: 22 }}>
          45.5% of GDP
        </div>
        <div style={{ fontSize: 25, color: BRAND.ivory, marginTop: 14, lineHeight: 1.45 }}>
          Household debt as of end-September 2025
          <br />
          <span style={{ color: BRAND.muted }}>(Macro country-level ratio — NOT family EMI %)</span>
        </div>
        <div style={{ height: 2, backgroundColor: BRAND.grid, margin: "36px 0" }} />
        <div style={{ fontSize: 62, fontWeight: 700, color: BRAND.alert }}>58.4% of Borrowings</div>
        <div style={{ fontSize: 25, color: BRAND.ivory, marginTop: 14, lineHeight: 1.45 }}>
          Non-housing retail loans as of March 2026
          <br />
          <span style={{ color: BRAND.muted }}>(Vehicle, personal, durables, credit-card credit)</span>
        </div>
      </div>

      <EditorialFooter sourceText="Source (S5): RBI FSR, 30 June 2026, Ch. I, §I.2.5, paras 1.64–1.65. Separate denominators: borrowings share vs GDP." />
    </EditorialCanvas>
  );
};

export const EmiCalendarScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const daysHdr = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const locks: Record<number, { lbl: string; col: string; delay: number }> = {
    1: { lbl: "SALARY IN", col: BRAND.teal, delay: 10 },
    5: { lbl: "HOME EMI", col: BRAND.alert, delay: 32 },
    10: { lbl: "CAR EMI", col: BRAND.alert, delay: 50 },
    15: { lbl: "PERSONAL", col: BRAND.alert, delay: 68 },
    20: { lbl: "BILLS", col: BRAND.gold, delay: 86 },
    28: { lbl: "BUFFER?", col: BRAND.muted, delay: 104 },
  };
  const takeaways = [
    "1. Day 01 salary lands.",
    "2. Days 05–15 auto-debit fixed EMIs first.",
    "3. Utilities, groceries & school fees follow.",
    "4. One loan looks small; stacked EMIs remove flexibility.",
  ];

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="PRE-COMMITTED CASH FLOW"
        title="How EMIs Lock Your Month Before It Begins"
        tag="ILLUSTRATIVE CALENDAR"
      />
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 96,
          width: 1144,
          height: 700,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 16,
          padding: "30px 42px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 25, fontWeight: 700, color: BRAND.goldSoft, marginBottom: 18 }}>
          ILLUSTRATIVE MONTHLY AUTO-DEBIT CALENDAR
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 12, marginBottom: 10 }}>
          {daysHdr.map((d) => (
            <div key={d} style={{ fontSize: 19, fontWeight: 700, color: BRAND.muted, paddingLeft: 8 }}>
              {d}
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 12 }}>
          {Array.from({ length: 30 }).map((_, idx) => {
            const day = idx + 1;
            const info = locks[day];
            const lit = info ? frame >= info.delay : false;
            const lp = info ? spring({ frame: Math.max(0, frame - info.delay), fps, config: { damping: 200 } }) : 0;
            const bg =
              lit && info?.col === BRAND.alert
                ? "#2C181C"
                : lit && info?.col === BRAND.teal
                  ? "#122C26"
                  : BRAND.navyElev;
            const bd = lit && info ? info.col : BRAND.grid;
            return (
              <div
                key={day}
                style={{
                  height: 88,
                  borderRadius: 8,
                  backgroundColor: bg,
                  border: `${lit && info ? 2 : 1}px solid ${bd}`,
                  padding: "8px 12px",
                  boxSizing: "border-box",
                  transform: lit && info ? `scale(${0.96 + 0.04 * lp})` : "scale(1)",
                }}
              >
                <div style={{ fontSize: 21, fontWeight: 700, color: BRAND.ivory }}>
                  {day.toString().padStart(2, "0")}
                </div>
                {info && (
                  <div
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: info.col,
                      marginTop: 6,
                      opacity: lit ? lp : 0.25,
                    }}
                  >
                    {info.lbl}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 220,
          left: 1280,
          right: 96,
          height: 700,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.alert}`,
          borderRadius: 16,
          padding: "36px 38px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.alert }}>WHY IT SQUEEZES</div>
        <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 36 }}>
          {takeaways.map((t, i) => {
            const tp = spring({ frame: Math.max(0, frame - (16 + i * 28)), fps, config: { damping: 200 } });
            return (
              <div
                key={t}
                style={{
                  fontSize: 27,
                  color: BRAND.ivory,
                  lineHeight: 1.4,
                  opacity: tp,
                  transform: `translateY(${(1 - tp) * 14}px)`,
                }}
              >
                {t}
              </div>
            );
          })}
        </div>
      </div>

      <EditorialFooter sourceText="Source context (S5): RBI Financial Stability Report, 30 June 2026. Illustrative EMI schedule only." />
    </EditorialCanvas>
  );
};

export const LifestyleStaircaseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lineP = interpolate(frame, [10, 95], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cardP = spring({ frame: Math.max(0, frame - 105), fps, config: { damping: 200 } });

  const ptsInc = [
    { x: 180, y: 295, lbl: "₹50k", yr: "Year 1" },
    { x: 580, y: 230, lbl: "₹60k", yr: "Year 2" },
    { x: 980, y: 140, lbl: "₹75k", yr: "Year 3" },
    { x: 1380, y: 55, lbl: "₹90k", yr: "Year 4" },
  ];
  const ptsSpd = [
    { x: 180, y: 330, lbl: "₹45k" },
    { x: 580, y: 265, lbl: "₹55k" },
    { x: 980, y: 175, lbl: "₹70k" },
    { x: 1380, y: 90, lbl: "₹85k" },
  ];

  const pathInc = ptsInc.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const pathSpd = ptsSpd.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const totalLen = 1400;

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="CONCEPTUAL EXAMPLE  •  INCOME vs FIXED UPGRADES"
        title="Why Raises Often Leave Zero Extra Savings"
        tag="CONCEPTUAL EXAMPLE"
      />
      {/* Chart Panel */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 96,
          right: 96,
          height: 430,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 16,
          padding: "24px 36px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", gap: 40, fontSize: 22, fontWeight: 700, marginBottom: 6 }}>
          <span style={{ color: BRAND.teal }}>● Monthly Income</span>
          <span style={{ color: BRAND.alert }}>● Recurring Lifestyle Spend</span>
          <span style={{ color: BRAND.goldSoft }}>■ Monthly Buffer Stays Flat (₹5k)</span>
        </div>
        <svg width="100%" height={345} viewBox="0 0 1560 410">
          {[80, 165, 250, 335].map((gy) => (
            <line key={gy} x1={90} y1={gy} x2={1470} y2={gy} stroke={BRAND.grid} strokeDasharray="6 6" />
          ))}
          <polygon
            points="180,295 580,230 980,140 1380,55 1380,90 980,175 580,265 180,330"
            fill={BRAND.gold}
            opacity={0.18 * lineP}
          />
          <path
            d={pathInc}
            fill="none"
            stroke={BRAND.teal}
            strokeWidth={5}
            strokeDasharray={totalLen}
            strokeDashoffset={totalLen * (1 - lineP)}
          />
          <path
            d={pathSpd}
            fill="none"
            stroke={BRAND.alert}
            strokeWidth={5}
            strokeDasharray={totalLen}
            strokeDashoffset={totalLen * (1 - lineP)}
          />
          {ptsInc.map((p, i) => {
            const visible = lineP >= i / 3.4;
            if (!visible) return null;
            return (
              <g key={p.yr}>
                <circle cx={p.x} cy={p.y} r={8} fill={BRAND.teal} />
                <text x={p.x} y={p.y - 16} fill={BRAND.teal} fontSize={22} fontWeight="bold" textAnchor="middle">
                  {p.lbl}
                </text>
                <circle cx={ptsSpd[i].x} cy={ptsSpd[i].y} r={8} fill={BRAND.alert} />
                <text x={ptsSpd[i].x} y={ptsSpd[i].y + 32} fill={BRAND.alert} fontSize={22} fontWeight="bold" textAnchor="middle">
                  {ptsSpd[i].lbl}
                </text>
                <text x={p.x} y={392} fill={BRAND.ivory} fontSize={23} fontWeight="bold" textAnchor="middle">
                  {p.yr}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom 3 Concept Cards */}
      <div
        style={{
          position: "absolute",
          top: 685,
          left: 96,
          right: 96,
          display: "flex",
          gap: 36,
          opacity: cardP,
          transform: `translateY(${(1 - cardP) * 18}px)`,
        }}
      >
        {[
          { hdr: "SALARY INCREMENT", val: "+₹10,000", sub: "Higher income on paper", col: BRAND.teal },
          { hdr: "RECURRING UPGRADES", val: "+₹10,000", sub: "Upgraded phone, dining, EMIs", col: BRAND.alert },
          { hdr: "NET SURPLUS CHANGE", val: "₹0", sub: "Financial flexibility stays flat", col: BRAND.goldSoft },
        ].map((c) => (
          <div
            key={c.hdr}
            style={{
              flex: 1,
              height: 245,
              backgroundColor: BRAND.navyCard,
              border: `2px solid ${c.col}`,
              borderRadius: 14,
              padding: "26px 34px",
              boxSizing: "border-box",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, color: BRAND.muted }}>{c.hdr}</div>
            <div style={{ fontSize: 64, fontWeight: 700, color: c.col, marginTop: 10 }}>{c.val}</div>
            <div style={{ fontSize: 24, color: BRAND.ivory, marginTop: 12 }}>{c.sub}</div>
          </div>
        ))}
      </div>

      <EditorialFooter sourceText="Conceptual example only — not a statistical survey of Indian household spending growth." />
    </EditorialCanvas>
  );
};

export const CreditCardIllusionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftP = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 200 } });
  const fullP = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 200 } });
  const minP = spring({ frame: Math.max(0, frame - 60), fps, config: { damping: 200 } });

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="RBI CREDIT CARD CONDUCT DIRECTIONS"
        title="The Minimum-Due Illusion"
        tag="ILLUSTRATIVE STATEMENT"
      />
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 96,
          width: 724,
          height: 660,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 16,
          padding: "38px 44px",
          boxSizing: "border-box",
          opacity: leftP,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.gold }}>ILLUSTRATIVE STATEMENT</div>
        <div style={{ fontSize: 28, color: BRAND.muted, marginTop: 30 }}>Total Amount Due</div>
        <div style={{ fontSize: 92, fontWeight: 700, color: BRAND.ivory, marginTop: 8 }}>₹20,000</div>
        <div style={{ height: 2, backgroundColor: BRAND.grid, margin: "34px 0" }} />
        <div style={{ fontSize: 34, fontWeight: 700, color: BRAND.goldSoft }}>Credit Limit ≠ Income</div>
        <div style={{ fontSize: 26, color: BRAND.ivory, marginTop: 22, lineHeight: 1.5 }}>
          Paying only the Minimum Amount Due avoids a late-fee default status, but does NOT make the
          remaining balance interest-free.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 230,
          left: 860,
          right: 96,
          height: 310,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.teal}`,
          borderRadius: 16,
          padding: "32px 40px",
          boxSizing: "border-box",
          opacity: fullP,
          transform: `translateY(${(1 - fullP) * 16}px)`,
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.teal }}>PAY FULL ₹20,000 BY DUE DATE</div>
        <div style={{ fontSize: 25, color: BRAND.ivory, marginTop: 20, lineHeight: 1.6 }}>
          • Preserves interest-free credit period (per issuer terms)
          <br />• Zero revolving finance interest carried forward
          <br />• Clean next-cycle cash flow
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 580,
          left: 860,
          right: 96,
          height: 310,
          backgroundColor: "#2C161A",
          border: `3px solid ${BRAND.alert}`,
          borderRadius: 16,
          padding: "32px 40px",
          boxSizing: "border-box",
          opacity: minP,
          transform: `translateY(${(1 - minP) * 16}px)`,
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.alert }}>PAY MINIMUM DUE ONLY</div>
        <div style={{ fontSize: 25, color: BRAND.ivory, marginTop: 20, lineHeight: 1.6 }}>
          • Remaining unpaid balance keeps accruing interest
          <br />• Interest-free grace period can be lost while balance stays pending
          <br />• Repayment stretches across months (issuer terms & rates apply)
        </div>
      </div>

      <EditorialFooter sourceText="Source (S6): RBI Credit Card and Debit Card Master Directions, 2025 (updated 1 Oct 2026), Ch. II. Exact rates vary by issuer." />
    </EditorialCanvas>
  );
};

export const BillingCycleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const boxes = [
    {
      hdr: "CYCLE 1: DAYS 1–30",
      mid: "₹20,000 Spent",
      desc: "Statement generated. Grace period active only if full ₹20,000 is paid.",
      col: BRAND.gold,
      delay: 8,
    },
    {
      hdr: "DUE DATE ACTION",
      mid: "Paid Minimum Due",
      desc: "Late penalty avoided, BUT remaining balance carries forward unpaid.",
      col: BRAND.alert,
      delay: 42,
    },
    {
      hdr: "NEXT CYCLE IMPACT",
      mid: "Grace Period Lost",
      desc: "Interest accrues on unpaid balance & new purchases (per issuer terms).",
      col: BRAND.alert,
      delay: 82,
    },
  ];
  const noteP = spring({ frame: Math.max(0, frame - 110), fps, config: { damping: 200 } });

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="EDITOR-CREATED CYCLE SEQUENCE  •  SOURCE S6"
        title="How Minimum Due Breaks Your Interest-Free Period"
        tag="ILLUSTRATIVE CYCLE"
      />
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 96,
          right: 96,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {boxes.map((b, i) => {
          const p = spring({ frame: Math.max(0, frame - b.delay), fps, config: { damping: 200 } });
          return (
            <React.Fragment key={b.hdr}>
              <div
                style={{
                  width: 536,
                  height: 490,
                  backgroundColor: BRAND.navyCard,
                  border: `3px solid ${b.col}`,
                  borderRadius: 16,
                  padding: "36px 34px",
                  boxSizing: "border-box",
                  opacity: p,
                  transform: `translateY(${(1 - p) * 20}px)`,
                }}
              >
                <div style={{ fontSize: 23, fontWeight: 700, color: b.col }}>{b.hdr}</div>
                <div style={{ fontSize: 40, fontWeight: 700, color: BRAND.ivory, marginTop: 28 }}>
                  {b.mid}
                </div>
                <div style={{ height: 2, backgroundColor: BRAND.grid, margin: "28px 0" }} />
                <div style={{ fontSize: 26, color: BRAND.muted, lineHeight: 1.5 }}>{b.desc}</div>
              </div>
              {i < 2 && <div style={{ fontSize: 44, fontWeight: 700, color: BRAND.gold, opacity: p }}>→</div>}
            </React.Fragment>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          top: 800,
          left: 96,
          right: 96,
          height: 115,
          backgroundColor: "#162138",
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 14,
          display: "flex",
          alignItems: "center",
          padding: "0 40px",
          fontSize: 26,
          fontWeight: 700,
          color: BRAND.ivory,
          opacity: noteP,
        }}
      >
        Key Principle: Credit limit availability ≠ financial affordability. Exact rates/terms depend on your card issuer.
      </div>

      <EditorialFooter sourceText="Source (S6): RBI Credit Card & Debit Card Directions (updated 1 Oct 2026), Ch. II." />
    </EditorialCanvas>
  );
};

export const HcesConsumptionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const numP = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 200 } });
  const barP = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 200 } });

  const cats = [
    { name: "Transport & Conveyance", pct: "~8.5%" },
    { name: "Education", pct: "~6.0%" },
    { name: "Medical & Healthcare", pct: "~5.9%" },
  ];

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="MoSPI HCES 2023–24 CONSUMPTION SURVEY"
        title="Not Every Squeeze Is Overspending"
        tag="OFFICIAL SURVEY DATA"
      />
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 96,
          width: 724,
          height: 650,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 16,
          padding: "38px 44px",
          boxSizing: "border-box",
          opacity: numP,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.gold }}>URBAN AVERAGE MPCE (2023–24)</div>
        <div style={{ fontSize: 108, fontWeight: 700, color: BRAND.goldSoft, marginTop: 14 }}>
          ₹{Math.round(6996 * numP).toLocaleString("en-IN")}
        </div>
        <div style={{ fontSize: 26, color: BRAND.ivory }}>per person / month (nominal)</div>
        <div style={{ height: 2, backgroundColor: BRAND.grid, margin: "30px 0" }} />
        <div style={{ fontSize: 30, fontWeight: 700, color: BRAND.muted }}>
          Rural Average MPCE: ₹4,122
        </div>
        <div style={{ fontSize: 24, color: BRAND.ivory, marginTop: 26, lineHeight: 1.55 }}>
          <strong>Important Boundary:</strong>
          <br />Consumption expenditure is NOT salary. It excludes EMIs, debt repayment, savings &
          investments.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 230,
          left: 860,
          right: 96,
          height: 650,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.teal}`,
          borderRadius: 16,
          padding: "38px 44px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.teal }}>URBAN CONSUMPTION SHARE</div>
        <div
          style={{
            marginTop: 26,
            height: 78,
            backgroundColor: BRAND.navyElev,
            borderRadius: 10,
            overflow: "hidden",
            display: "flex",
          }}
        >
          <div style={{ width: `${39.68 * barP}%`, backgroundColor: BRAND.gold }} />
          <div style={{ width: `${60.32 * barP}%`, backgroundColor: BRAND.teal }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontSize: 28, fontWeight: 700 }}>
          <span style={{ color: BRAND.goldSoft }}>Food: 39.68%</span>
          <span style={{ color: BRAND.teal }}>Non-Food: 60.32%</span>
        </div>

        <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.ivory, marginTop: 44 }}>
          Selected Urban Non-Food Category Shares (S3):
        </div>
        <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 18 }}>
          {cats.map((c, idx) => {
            const cp = spring({ frame: Math.max(0, frame - (60 + idx * 14)), fps, config: { damping: 200 } });
            return (
              <div
                key={c.name}
                style={{
                  height: 72,
                  backgroundColor: BRAND.navyElev,
                  borderRadius: 10,
                  padding: "0 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: cp,
                  transform: `translateX(${(1 - cp) * 18}px)`,
                }}
              >
                <span style={{ fontSize: 26, fontWeight: 600, color: BRAND.ivory }}>{c.name}</span>
                <span style={{ fontSize: 28, fontWeight: 700, color: BRAND.goldSoft }}>{c.pct}</span>
              </div>
            );
          })}
        </div>
      </div>

      <EditorialFooter sourceText="Sources (S2, S3): MoSPI HCES 2023–24 FactSheet (Stmt 1, p. 4) & Final Report (Ch. 3, Table 3.19). Excludes free welfare imputed value." />
    </EditorialCanvas>
  );
};

export const RealityPillarsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cards = [
    {
      k: "SINGLE EARNER LOAD",
      v: "Multiple Dependents",
      desc: "When one monthly salary supports parents, spouse and children, emergency buffer shrinks fast.",
      col: BRAND.gold,
      delay: 8,
    },
    {
      k: "EDUCATION SHARE",
      v: "~6.0% Urban Spend (S3)",
      desc: "School fees, books and commute are recurring non-negotiable family commitments.",
      col: BRAND.teal,
      delay: 24,
    },
    {
      k: "HEALTHCARE SHARE",
      v: "~5.9% Urban Spend (S3)",
      desc: "Medical events and insurance costs hit hardest when emergency reserves are thin.",
      col: BRAND.alert,
      delay: 40,
    },
    {
      k: "TRANSPORT & RENT",
      v: "~8.5% Transport (S3)",
      desc: "Urban commuting, housing rent and utilities consume a large share of non-food spend.",
      col: BRAND.goldSoft,
      delay: 56,
    },
  ];

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="STRUCTURAL HOUSEHOLD PRESSURES  •  HCES 2023–24"
        title="Essential Costs Beyond Lifestyle Choices"
        tag="OFFICIAL SURVEY (S2, S3)"
      />
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 96,
          right: 96,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 38,
        }}
      >
        {cards.map((c) => {
          const p = spring({ frame: Math.max(0, frame - c.delay), fps, config: { damping: 200 } });
          return (
            <div
              key={c.k}
              style={{
                height: 310,
                backgroundColor: BRAND.navyCard,
                border: `2px solid ${c.col}`,
                borderRadius: 16,
                padding: "32px 38px",
                boxSizing: "border-box",
                opacity: p,
                transform: `translateY(${(1 - p) * 20}px)`,
              }}
            >
              <div style={{ fontSize: 23, fontWeight: 700, color: c.col }}>{c.k}</div>
              <div style={{ fontSize: 38, fontWeight: 700, color: BRAND.ivory, marginTop: 14 }}>{c.v}</div>
              <div style={{ fontSize: 25, color: BRAND.muted, marginTop: 18, lineHeight: 1.45 }}>
                {c.desc}
              </div>
            </div>
          );
        })}
      </div>
      <EditorialFooter sourceText="Sources: MoSPI HCES 2023–24 (S2 & S3). Excludes imputed value of free welfare goods." />
    </EditorialCanvas>
  );
};

export const FinalWaterfallScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const barA = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 200 } });
  const barB = spring({ frame: Math.max(0, frame - 52), fps, config: { damping: 200 } });

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="FICTIONAL COMPARISON  •  SURPLUS vs HEADLINE PAY"
        title="₹70,000 With Cushion Can Beat ₹1,00,000 Locked In EMIs"
        tag="FICTIONAL ILLUSTRATION"
      />
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 140,
          right: 140,
          height: 690,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 16,
          padding: "36px 80px",
          boxSizing: "border-box",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "flex-end",
        }}
      >
        {/* Household A */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 420 }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.alert, marginBottom: 14, opacity: barA }}>
            Buffer: ₹2,000 (2%)
          </div>
          <div
            style={{
              width: 240,
              height: `${470 * barA}px`,
              display: "flex",
              flexDirection: "column",
              borderRadius: 10,
              overflow: "hidden",
            }}
          >
            <div style={{ flex: 2, backgroundColor: BRAND.teal }} />
            <div
              style={{
                flex: 98,
                backgroundColor: BRAND.alert,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: 26,
                fontWeight: 700,
                color: BRAND.ivory,
                textAlign: "center",
              }}
            >
              Commitments
              <br />
              ₹98,000
            </div>
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.ivory, marginTop: 18, textAlign: "center" }}>
            Household A
            <br />
            <span style={{ color: BRAND.muted, fontSize: 22 }}>(₹1,00,000 Take-Home)</span>
          </div>
        </div>

        {/* Household B */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 420 }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.teal, marginBottom: 14, opacity: barB }}>
            Buffer: ₹15,000 (21.4%)
          </div>
          <div
            style={{
              width: 240,
              height: `${329 * barB}px`,
              display: "flex",
              flexDirection: "column",
              borderRadius: 10,
              overflow: "hidden",
            }}
          >
            <div style={{ flex: 15, backgroundColor: BRAND.teal }} />
            <div
              style={{
                flex: 55,
                backgroundColor: BRAND.alert,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: 26,
                fontWeight: 700,
                color: BRAND.ivory,
                textAlign: "center",
              }}
            >
              Commitments
              <br />
              ₹55,000
            </div>
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.ivory, marginTop: 18, textAlign: "center" }}>
            Household B
            <br />
            <span style={{ color: BRAND.muted, fontSize: 22 }}>(₹70,000 Take-Home)</span>
          </div>
        </div>
      </div>
      <EditorialFooter sourceText="Fictional comparison showing how fixed obligations dictate monthly breathing room." />
    </EditorialCanvas>
  );
};

export const FinalComparisonScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pA = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 200 } });
  const pB = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 200 } });

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="THE FINAL BREAKDOWN"
        title="Income Shows Scale. Surplus Shows Freedom."
        tag="FICTIONAL COMPARISON"
      />
      <div
        style={{
          position: "absolute",
          top: 240,
          left: 96,
          width: 834,
          height: 650,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.alert}`,
          borderRadius: 16,
          padding: "40px 46px",
          boxSizing: "border-box",
          opacity: pA,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.alert }}>HYPOTHETICAL HOUSEHOLD A</div>
        <div style={{ fontSize: 34, fontWeight: 700, color: BRAND.ivory, marginTop: 28 }}>
          Monthly Take-Home: ₹1,00,000
        </div>
        <div style={{ fontSize: 34, fontWeight: 700, color: BRAND.muted, marginTop: 18 }}>
          Monthly Commitments: - ₹98,000
        </div>
        <div style={{ height: 2, backgroundColor: BRAND.grid, margin: "34px 0" }} />
        <div style={{ fontSize: 26, color: BRAND.muted }}>Monthly Buffer</div>
        <div style={{ fontSize: 102, fontWeight: 700, color: BRAND.alert, marginTop: 6 }}>₹2,000</div>
        <div style={{ fontSize: 25, color: BRAND.ivory, marginTop: 26, lineHeight: 1.45 }}>
          High headline salary, but 98% locked in EMIs & obligations — vulnerable to single unexpected
          shock.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 240,
          left: 970,
          right: 96,
          height: 650,
          backgroundColor: BRAND.navyCard,
          border: `3px solid ${BRAND.teal}`,
          borderRadius: 16,
          padding: "40px 46px",
          boxSizing: "border-box",
          opacity: pB,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.teal }}>HYPOTHETICAL HOUSEHOLD B</div>
        <div style={{ fontSize: 34, fontWeight: 700, color: BRAND.ivory, marginTop: 28 }}>
          Monthly Take-Home: ₹70,000
        </div>
        <div style={{ fontSize: 34, fontWeight: 700, color: BRAND.muted, marginTop: 18 }}>
          Monthly Commitments: - ₹55,000
        </div>
        <div style={{ height: 2, backgroundColor: BRAND.grid, margin: "34px 0" }} />
        <div style={{ fontSize: 26, color: BRAND.muted }}>Monthly Buffer</div>
        <div style={{ fontSize: 102, fontWeight: 700, color: BRAND.teal, marginTop: 6 }}>₹15,000</div>
        <div style={{ fontSize: 25, color: BRAND.ivory, marginTop: 26, lineHeight: 1.45 }}>
          Lower headline salary, yet 7.5× larger cash buffer — more flexibility for emergencies and life
          decisions.
        </div>
      </div>
      <EditorialFooter sourceText="Fictional comparison illustrating how responsibilities, fixed commitments, and buffers shape financial breathing room." />
    </EditorialCanvas>
  );
};

export const OutroPromptScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 200 } });
  const chips = [
    { label: "₹50,000", delay: 75 },
    { label: "₹1,00,000", delay: 95 },
    { label: "Usse Zyada?", delay: 115 },
  ];

  return (
    <EditorialCanvas showGrid={false}>
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 120,
          maxWidth: 920,
          opacity: p,
          transform: `translateY(${(1 - p) * 18}px)`,
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 700, color: BRAND.gold, letterSpacing: 1.5 }}>
          WHAT DO YOU THINK?
        </div>
        <div style={{ fontSize: 54, fontWeight: 700, color: BRAND.ivory, marginTop: 20, lineHeight: 1.25 }}>
          What monthly income makes a middle-class family comfortable?
        </div>
        <div style={{ display: "flex", gap: 22, marginTop: 42 }}>
          {chips.map((c) => {
            const cp = spring({ frame: Math.max(0, frame - c.delay), fps, config: { damping: 200 } });
            return (
              <div
                key={c.label}
                style={{
                  padding: "16px 32px",
                  borderRadius: 12,
                  backgroundColor: BRAND.navyCard,
                  border: `2px solid ${BRAND.goldSoft}`,
                  fontSize: 32,
                  fontWeight: 700,
                  color: BRAND.goldSoft,
                  opacity: 0.35 + 0.65 * cp,
                }}
              >
                {c.label}
              </div>
            );
          })}
        </div>
        <div style={{ fontSize: 28, color: BRAND.muted, marginTop: 38 }}>
          Share your perspective in the comments below.
        </div>
      </div>

      {/* Reserved right-side negative space for YouTube end-screen cards */}
      <div style={{ position: "absolute", left: 120, bottom: 130 }}>
        <div style={{ fontSize: 42, fontWeight: 700, color: BRAND.gold, fontFamily: BRAND.fontSerif }}>
          THE INDIAN BREAKDOWN
        </div>
        <div style={{ fontSize: 26, color: BRAND.ivory, marginTop: 8 }}>
          Beyond Headlines. Beyond Numbers.
        </div>
      </div>

      <EditorialFooter sourceText="Educational documentary • Subscribe for data-backed stories on India's economy & society." />
    </EditorialCanvas>
  );
};

export const OutroBrandScene: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 200 } });
  const fadeOut = interpolate(frame, [Math.max(0, durationInFrames - 24), durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
  });

  return (
    <EditorialCanvas showGrid={false}>
      <div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
        <div
          style={{
            position: "absolute",
            top: 200,
            left: 120,
            maxWidth: 840,
            opacity: p,
            transform: `translateY(${(1 - p) * 16}px)`,
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.gold, letterSpacing: 1.5 }}>
            SUBSCRIBE FOR MORE STORIES
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: BRAND.ivory,
              fontFamily: BRAND.fontSerif,
              marginTop: 22,
            }}
          >
            THE INDIAN BREAKDOWN
          </div>
          <div style={{ fontSize: 32, color: BRAND.goldSoft, marginTop: 18 }}>
            Beyond Headlines. Beyond Numbers.
          </div>
          <div style={{ fontSize: 26, color: BRAND.muted, marginTop: 34, lineHeight: 1.5 }}>
            Business • Economy • Society
            <br />
            Data-backed Hinglish documentaries.
          </div>
        </div>
        <EditorialFooter sourceText="Milte hain agli kahani mein • Watch next on The Indian Breakdown." />
      </div>
    </EditorialCanvas>
  );
};
