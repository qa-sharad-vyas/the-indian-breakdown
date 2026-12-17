import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./Brand";
import { EditorialCanvas, EditorialFooter, EditorialHeader, formatINR } from "./EditorialLayout";

export const HookCountdownScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    { lbl: "DAY 01 — SALARY CREDITED", val: "₹1,00,000", sub: "Take-home monthly income", col: BRAND.teal, delay: 6 },
    { lbl: "COMMITMENTS & EXPENSES", val: "- ₹98,000", sub: "EMIs ₹48k • Household ₹40k • Other ₹10k", col: BRAND.gold, delay: 22 },
    { lbl: "MONTH-END BALANCE", val: "₹2,000", sub: "Only 2% financial buffer left", col: BRAND.alert, delay: 38 },
  ];

  // Question pills lighting up sequentially during the ~20s beat
  const questions = [
    { text: "Kya salary kam hai?", start: 180 },
    { text: "Kya mehngai zyada hai?", start: 260 },
    { text: "Ya commitments tezi se badh rahi hain?", start: 340 },
  ];

  const lockup = spring({ frame: Math.max(0, frame - 55), fps, config: { damping: 200 } });

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="EPISODE 01  |  CASH-FLOW REALITY CHECK"
        title="₹1,00,000 Salary  →  ₹2,000 Left"
        tag="FICTIONAL ILLUSTRATION"
      />
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 96,
          right: 96,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {cards.map((c, idx) => {
          const p = spring({ frame: Math.max(0, frame - c.delay), fps, config: { damping: 200 } });
          return (
            <React.Fragment key={c.lbl}>
              <div
                style={{
                  width: 536,
                  height: 290,
                  backgroundColor: BRAND.navyCard,
                  border: `2px solid ${c.col}`,
                  borderRadius: 16,
                  padding: "30px 34px",
                  boxSizing: "border-box",
                  opacity: p,
                  transform: `translateY(${(1 - p) * 22}px)`,
                }}
              >
                <div style={{ fontSize: 21, fontWeight: 700, color: BRAND.muted }}>{c.lbl}</div>
                <div style={{ fontSize: 72, fontWeight: 700, color: c.col, marginTop: 14 }}>{c.val}</div>
                <div style={{ fontSize: 23, color: BRAND.ivory, marginTop: 18 }}>{c.sub}</div>
              </div>
              {idx < 2 && (
                <div style={{ fontSize: 42, fontWeight: 700, color: BRAND.gold, opacity: p }}>→</div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Central Lockup + Animated Question Pills */}
      <div
        style={{
          position: "absolute",
          top: 575,
          left: 220,
          right: 220,
          height: 350,
          backgroundColor: "#0D1526",
          border: `3px solid ${BRAND.gold}`,
          borderRadius: 18,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          opacity: lockup,
          transform: `scale(${0.96 + 0.04 * lockup})`,
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 700, color: BRAND.goldSoft, letterSpacing: 1 }}>
          ₹1 LAKH SALARY. STILL BROKE?
        </div>
        <div style={{ display: "flex", gap: 22, marginTop: 32 }}>
          {questions.map((q) => {
            const active = frame >= q.start;
            const qp = spring({ frame: Math.max(0, frame - q.start), fps, config: { damping: 200 } });
            return (
              <div
                key={q.text}
                style={{
                  padding: "12px 24px",
                  borderRadius: 10,
                  backgroundColor: active ? "#2B2214" : BRAND.navyElev,
                  border: `2px solid ${active ? BRAND.goldSoft : BRAND.grid}`,
                  color: active ? BRAND.goldSoft : BRAND.muted,
                  fontSize: 24,
                  fontWeight: 700,
                  transform: `scale(${active ? 1 + 0.03 * qp : 1})`,
                }}
              >
                {q.text}
              </div>
            );
          })}
        </div>
      </div>

      <EditorialFooter sourceText="Fictional illustration based on Episode 01 case study — not a national average or real bank SMS." />
    </EditorialCanvas>
  );
};

export const TitleStingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lineW = spring({ frame, fps, config: { damping: 200 } });
  const textP = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 200 } });
  return (
    <EditorialCanvas showGrid={false}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ width: `${lineW * 1360}px`, height: 4, backgroundColor: BRAND.gold }} />
        <div
          style={{
            textAlign: "center",
            padding: "56px 0",
            opacity: textP,
            transform: `translateY(${(1 - textP) * 16}px)`,
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.gold, letterSpacing: 3 }}>
            THE INDIAN BREAKDOWN  •  EPISODE 01
          </div>
          <div style={{ fontSize: 76, fontWeight: 700, color: BRAND.ivory, marginTop: 22 }}>
            ₹1 LAKH SALARY. STILL BROKE?
          </div>
          <div style={{ fontSize: 30, color: BRAND.goldSoft, marginTop: 22, letterSpacing: 2 }}>
            BEYOND HEADLINES. BEYOND NUMBERS.
          </div>
        </div>
        <div style={{ width: `${lineW * 1360}px`, height: 4, backgroundColor: BRAND.gold }} />
      </div>
    </EditorialCanvas>
  );
};

export const ChapterSlateScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lineW = spring({ frame, fps, config: { damping: 200 } });
  const textP = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 200 } });
  return (
    <EditorialCanvas showGrid={false}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ width: `${lineW * 1360}px`, height: 4, backgroundColor: BRAND.gold }} />
        <div
          style={{
            textAlign: "center",
            padding: "56px 0",
            opacity: textP,
            transform: `translateY(${(1 - textP) * 16}px)`,
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.gold, letterSpacing: 2.5 }}>
            CHAPTER 01  •  OFFICIAL DATA CHECK
          </div>
          <div style={{ fontSize: 74, fontWeight: 700, color: BRAND.ivory, marginTop: 20 }}>
            Salary ≠ Financial Freedom
          </div>
          <div style={{ fontSize: 30, color: BRAND.goldSoft, marginTop: 20 }}>
            MoSPI PLFS 2025 vs Real Household Cash Flow
          </div>
        </div>
        <div style={{ width: `${lineW * 1360}px`, height: 4, backgroundColor: BRAND.gold }} />
      </div>
    </EditorialCanvas>
  );
};

export const PlfsSalaryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bars = [
    { label: "2025 Male Employees", val: 24217, col: BRAND.gold, delay: 14 },
    { label: "2024 Male Employees", val: 22891, col: "#968042", delay: 26 },
    { label: "2025 Female Employees", val: 18353, col: BRAND.teal, delay: 38 },
    { label: "2024 Female Employees", val: 17126, col: "#3C7A62", delay: 50 },
  ];
  const maxBar = 30000;
  const rightP = spring({ frame: Math.max(0, frame - 85), fps, config: { damping: 200 } });

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="OFFICIAL WAGE SURVEY vs CASE STUDY"
        title="Where Does ₹1,00,000 Stand in India?"
        tag="SURVEY DATA + HYPOTHETICAL"
      />
      {/* Left Panel */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 96,
          width: 1084,
          height: 700,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 16,
          padding: "32px 42px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 700, color: BRAND.goldSoft }}>
          MoSPI PLFS Average Monthly Earnings (Regular Wage / Salaried)
        </div>
        <div style={{ fontSize: 22, color: BRAND.muted, marginTop: 6 }}>
          2024 vs 2025 All-India Survey Averages (INR / month)
        </div>
        <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 30 }}>
          {bars.map((b) => {
            const p = spring({ frame: Math.max(0, frame - b.delay), fps, config: { damping: 200 } });
            const pct = (b.val / maxBar) * 100 * p;
            const num = Math.round(b.val * p);
            return (
              <div key={b.label}>
                <div style={{ fontSize: 25, fontWeight: 600, color: BRAND.ivory, marginBottom: 10 }}>
                  {b.label}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <div
                    style={{
                      flex: 1,
                      height: 44,
                      backgroundColor: BRAND.navyElev,
                      borderRadius: 8,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: "100%",
                        backgroundColor: b.col,
                        borderRadius: 8,
                      }}
                    />
                  </div>
                  <div style={{ width: 150, fontSize: 28, fontWeight: 700, color: BRAND.ivory }}>
                    {formatINR(num)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Panel */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 1220,
          right: 96,
          height: 700,
          backgroundColor: "#161F34",
          border: `2px solid ${BRAND.alert}`,
          borderRadius: 16,
          padding: "36px 40px",
          boxSizing: "border-box",
          opacity: rightP,
          transform: `translateX(${(1 - rightP) * 24}px)`,
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 700, color: BRAND.alert }}>SEPARATE HYPOTHETICAL</div>
        <div style={{ fontSize: 34, fontWeight: 700, color: BRAND.ivory, marginTop: 8 }}>
          Case Study Take-Home
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, color: BRAND.goldSoft, marginTop: 26 }}>
          ₹1,00,000
        </div>
        <div style={{ fontSize: 26, color: BRAND.ivory, marginTop: 18, lineHeight: 1.45 }}>
          ~4.1× PLFS 2025 male average
          <br />
          ~5.4× PLFS 2025 female average
        </div>
        <div style={{ height: 2, backgroundColor: BRAND.grid, margin: "28px 0" }} />
        <div style={{ fontSize: 23, color: BRAND.muted, lineHeight: 1.5 }}>
          <strong style={{ color: BRAND.ivory }}>Important Distinction:</strong>
          <br />• PLFS figures reflect survey regular wage/salary averages (gross basis).
          <br />• Amit&apos;s ₹1,00,000 is hypothetical monthly take-home pay.
          <br />• High salary ≠ automatic cash surplus.
        </div>
      </div>

      <EditorialFooter sourceText="Source (S1): MoSPI Annual Report PLFS 2025 Press Note, Figure 6(a), p. 9. Hypothetical ₹1L is not a survey percentile." />
    </EditorialCanvas>
  );
};

export const CashFlowVsSalaryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 200 } });
  const p2 = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 200 } });

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="THE CORE PRINCIPLE"
        title="Headline Salary vs Actual Cash Flow"
        tag="CONCEPTUAL FRAMEWORK"
      />
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 96,
          right: 96,
          display: "flex",
          gap: 44,
        }}
      >
        <div
          style={{
            flex: 1,
            height: 540,
            backgroundColor: BRAND.navyCard,
            border: `2px solid ${BRAND.gold}`,
            borderRadius: 18,
            padding: "48px 50px",
            boxSizing: "border-box",
            opacity: p1,
            transform: `translateY(${(1 - p1) * 24}px)`,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.gold }}>STEP 1: HEADLINE INCOME</div>
          <div style={{ fontSize: 64, fontWeight: 700, color: BRAND.ivory, marginTop: 22 }}>
            Monthly Salary
          </div>
          <div style={{ fontSize: 32, color: BRAND.muted, marginTop: 28, lineHeight: 1.5 }}>
            Batata hai ki har mahine aapke account mein kitna paisa aata hai.
          </div>
          <div
            style={{
              marginTop: 54,
              padding: "18px 26px",
              borderRadius: 12,
              backgroundColor: BRAND.navyElev,
              fontSize: 26,
              fontWeight: 600,
              color: BRAND.goldSoft,
            }}
          >
            Scale of earning — incomplete picture alone
          </div>
        </div>

        <div
          style={{
            flex: 1,
            height: 540,
            backgroundColor: BRAND.navyCard,
            border: `3px solid ${BRAND.teal}`,
            borderRadius: 18,
            padding: "48px 50px",
            boxSizing: "border-box",
            opacity: p2,
            transform: `translateY(${(1 - p2) * 24}px)`,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.teal }}>STEP 2: REAL FLEXIBILITY</div>
          <div style={{ fontSize: 64, fontWeight: 700, color: BRAND.ivory, marginTop: 22 }}>
            Monthly Cash Flow
          </div>
          <div style={{ fontSize: 32, color: BRAND.muted, marginTop: 28, lineHeight: 1.5 }}>
            Batata hai ki fixed EMIs aur household commitments ke baad kitna bachta hai.
          </div>
          <div
            style={{
              marginTop: 54,
              padding: "18px 26px",
              borderRadius: 12,
              backgroundColor: "#14302A",
              fontSize: 26,
              fontWeight: 700,
              color: BRAND.teal,
            }}
          >
            Determines buffer, safety & financial peace
          </div>
        </div>
      </div>
      <EditorialFooter sourceText="Conceptual distinction — salary measures inflow; cash flow measures net breathing room." />
    </EditorialCanvas>
  );
};

export const AmitStage1EmisScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const emis = [
    { lbl: "Home Loan EMI", amt: "₹28,000", delay: 4 },
    { lbl: "Car Loan EMI", amt: "₹12,000", delay: 14 },
    { lbl: "Personal Loan EMI", amt: "₹8,000", delay: 24 },
  ];
  const balP = interpolate(frame, [2, 22], [100000, 52000], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="CASE STUDY: AMIT'S MONTHLY CASH FLOW"
        title="Step 1: Loan Commitments Take ₹48,000"
        tag="FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE"
      />
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 96,
          width: 984,
          height: 610,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 16,
          padding: "36px 44px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.gold }}>THREE ACTIVE EMIs</div>
        <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 26 }}>
          {emis.map((e) => {
            const p = spring({ frame: Math.max(0, frame - e.delay), fps, config: { damping: 200 } });
            return (
              <div
                key={e.lbl}
                style={{
                  height: 88,
                  backgroundColor: BRAND.navyElev,
                  borderRadius: 12,
                  padding: "0 30px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: p,
                  transform: `translateX(${(1 - p) * -22}px)`,
                }}
              >
                <span style={{ fontSize: 28, fontWeight: 700, color: BRAND.ivory }}>{e.lbl}</span>
                <span style={{ fontSize: 30, fontWeight: 700, color: BRAND.alert }}>{e.amt}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 230,
          left: 1140,
          right: 96,
          height: 610,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.teal}`,
          borderRadius: 16,
          padding: "40px 44px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.muted }}>TAKE-HOME SALARY</div>
        <div style={{ fontSize: 64, fontWeight: 700, color: BRAND.teal, marginTop: 6 }}>₹1,00,000</div>
        <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.muted, marginTop: 34 }}>
          TOTAL LOAN EMIs (48%)
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, color: BRAND.alert, marginTop: 6 }}>- ₹48,000</div>
        <div style={{ height: 2, backgroundColor: BRAND.grid, margin: "32px 0" }} />
        <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.gold }}>REMAINING FOR EVERYTHING ELSE</div>
        <div style={{ fontSize: 78, fontWeight: 700, color: BRAND.goldSoft, marginTop: 8 }}>
          {formatINR(balP)}
        </div>
      </div>
      <EditorialFooter sourceText="FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE." />
    </EditorialCanvas>
  );
};

export const AmitStage2TotalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const groups = [
    { lbl: "Loan EMIs", val: "₹48,000", pct: "48% of take-home", col: BRAND.alert, delay: 4 },
    { lbl: "Household & Family", val: "₹40,000", pct: "40% of take-home", col: BRAND.goldSoft, delay: 16 },
    { lbl: "Personal & Irregular", val: "₹10,000", pct: "10% of take-home", col: BRAND.gold, delay: 28 },
    { lbl: "Remaining Buffer", val: "₹2,000", pct: "2% of take-home", col: BRAND.teal, delay: 42 },
  ];

  const barP = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 200 } });

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="CASE STUDY: AMIT'S MONTHLY CASH FLOW"
        title="Step 2: ₹98,000 Committed. ₹2,000 Left."
        tag="FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE"
      />
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 96,
          right: 96,
          display: "flex",
          gap: 30,
        }}
      >
        {groups.map((g) => {
          const p = spring({ frame: Math.max(0, frame - g.delay), fps, config: { damping: 200 } });
          return (
            <div
              key={g.lbl}
              style={{
                flex: 1,
                height: 450,
                backgroundColor: BRAND.navyCard,
                border: `2px solid ${g.col}`,
                borderRadius: 16,
                padding: "36px 30px",
                boxSizing: "border-box",
                opacity: p,
                transform: `translateY(${(1 - p) * 24}px)`,
              }}
            >
              <div style={{ fontSize: 25, fontWeight: 700, color: BRAND.muted }}>{g.lbl}</div>
              <div style={{ fontSize: 64, fontWeight: 700, color: g.col, marginTop: 42 }}>{g.val}</div>
              <div style={{ fontSize: 25, color: BRAND.ivory, marginTop: 42 }}>{g.pct}</div>
            </div>
          );
        })}
      </div>

      {/* Animated proportional bar */}
      <div
        style={{
          position: "absolute",
          top: 760,
          left: 96,
          right: 96,
          height: 68,
          backgroundColor: BRAND.navyElev,
          borderRadius: 12,
          overflow: "hidden",
          display: "flex",
          padding: 6,
          boxSizing: "border-box",
        }}
      >
        <div style={{ width: `${48 * barP}%`, backgroundColor: BRAND.alert, borderRadius: "8px 0 0 8px" }} />
        <div style={{ width: `${40 * barP}%`, backgroundColor: BRAND.goldSoft }} />
        <div style={{ width: `${10 * barP}%`, backgroundColor: BRAND.gold }} />
        <div style={{ width: `${2 * barP}%`, backgroundColor: BRAND.teal, borderRadius: "0 8px 8px 0" }} />
      </div>
      <EditorialFooter sourceText="FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE." />
    </EditorialCanvas>
  );
};

export const AmitFullLedgerScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rows: Array<{ label: string; amt?: string; header?: boolean }> = [
    { label: "Loan EMIs (Subtotal: ₹48,000)", header: true },
    { label: "  • Home loan EMI", amt: "₹28,000" },
    { label: "  • Car loan EMI", amt: "₹12,000" },
    { label: "  • Personal loan EMI", amt: "₹8,000" },
    { label: "Household & Family (Subtotal: ₹40,000)", header: true },
    { label: "  • Grocery & household", amt: "₹12,000" },
    { label: "  • Children's education", amt: "₹8,000" },
    { label: "  • Fuel & transportation", amt: "₹6,000" },
    { label: "  • Parents' support", amt: "₹5,000" },
    { label: "  • Insurance & healthcare provision", amt: "₹5,000" },
    { label: "  • Utilities", amt: "₹4,000" },
    { label: "Personal & Irregular (Subtotal: ₹10,000)", header: true },
    { label: "  • Entertainment / personal", amt: "₹5,000" },
    { label: "  • Other irregular expenses", amt: "₹5,000" },
  ];

  const summary = [
    { k: "Take-Home Salary", v: "₹1,00,000", col: BRAND.teal },
    { k: "Loan EMIs (48%)", v: "₹48,000", col: BRAND.ivory },
    { k: "Household & Family (40%)", v: "₹40,000", col: BRAND.ivory },
    { k: "Personal & Other (10%)", v: "₹10,000", col: BRAND.ivory },
    { k: "Total Monthly Expenses", v: "₹98,000", col: BRAND.goldSoft },
    { k: "Remaining Balance (2%)", v: "₹2,000", col: BRAND.alert },
  ];

  const shockP = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 200 } });

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="CASE STUDY: AMIT'S MONTHLY CASH FLOW"
        title="₹1,00,000 Take-Home Breakdown"
        tag="FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE"
      />
      {/* Left Ledger */}
      <div
        style={{
          position: "absolute",
          top: 210,
          left: 96,
          width: 1044,
          height: 750,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 14,
          padding: "24px 36px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 700, color: BRAND.gold, marginBottom: 14 }}>
          ITEMIZED MONTHLY OUTFLOWS
        </div>
        {rows.map((r, i) => {
          const rp = spring({ frame: Math.max(0, frame - i * 3), fps, config: { damping: 200 } });
          return (
            <div
              key={r.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: r.header ? 22 : 23,
                fontWeight: r.header ? 700 : 400,
                color: r.header ? BRAND.goldSoft : BRAND.ivory,
                marginTop: r.header ? 12 : 7,
                opacity: rp,
              }}
            >
              <span>{r.label}</span>
              {r.amt && <span style={{ fontWeight: 700 }}>{r.amt}</span>}
            </div>
          );
        })}
      </div>

      {/* Right Summary */}
      <div
        style={{
          position: "absolute",
          top: 210,
          left: 1180,
          right: 96,
          height: 350,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 14,
          padding: "26px 34px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 700, color: BRAND.gold, marginBottom: 14 }}>
          MONTHLY SUMMARY
        </div>
        {summary.map((s) => (
          <div
            key={s.k}
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 24,
              fontWeight: 600,
              marginTop: 11,
            }}
          >
            <span style={{ color: BRAND.ivory }}>{s.k}</span>
            <span style={{ fontWeight: 700, color: s.col }}>{s.v}</span>
          </div>
        ))}
      </div>

      {/* Right Stress Test */}
      <div
        style={{
          position: "absolute",
          top: 590,
          left: 1180,
          right: 96,
          height: 370,
          backgroundColor: "#2C161A",
          border: `3px solid ${BRAND.alert}`,
          borderRadius: 14,
          padding: "28px 34px",
          boxSizing: "border-box",
          opacity: shockP,
          transform: `translateY(${(1 - shockP) * 18}px)`,
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 700, color: BRAND.alert }}>
          UNEXPECTED EXPENSE STRESS TEST
        </div>
        <div style={{ fontSize: 27, color: BRAND.ivory, marginTop: 18 }}>
          Remaining Balance: &nbsp;&nbsp;&nbsp;&nbsp;₹2,000
        </div>
        <div style={{ fontSize: 27, color: BRAND.ivory, marginTop: 10 }}>
          Sudden Medical/Car: &nbsp;- ₹15,000
        </div>
        <div style={{ height: 2, backgroundColor: BRAND.alert, margin: "20px 0" }} />
        <div style={{ fontSize: 60, fontWeight: 700, color: BRAND.alert }}>- ₹13,000 GAP</div>
        <div style={{ fontSize: 21, color: BRAND.muted, marginTop: 10 }}>
          No credit-card double counting applied.
        </div>
      </div>

      <EditorialFooter sourceText="FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE. All numbers constructed to demonstrate cash-flow sensitivity." />
    </EditorialCanvas>
  );
};

export const InflationNov2026Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cpiP = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 200 } });
  const foodP = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 200 } });
  const botP = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 200 } });

  const cpiNum = (6.17 * cpiP).toFixed(2);
  const foodNum = (9.04 * foodP).toFixed(2);

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="OFFICIAL CONSUMER PRICE INDEX (NOVEMBER 2026)"
        title="The Silent Squeeze: Inflation"
        tag="OFFICIAL DATA + ILLUSTRATION"
      />
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 96,
          width: 824,
          height: 390,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 16,
          padding: "36px 44px",
          boxSizing: "border-box",
          opacity: cpiP,
        }}
      >
        <div style={{ fontSize: 25, fontWeight: 700, color: BRAND.muted }}>RETAIL CPI INFLATION (YoY)</div>
        <div style={{ fontSize: 118, fontWeight: 700, color: BRAND.goldSoft, marginTop: 18 }}>
          {cpiNum}%
        </div>
        <div style={{ fontSize: 24, color: BRAND.ivory, marginTop: 18 }}>
          Provisional Year-on-Year • Published 14 Dec 2026
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 230,
          left: 960,
          right: 96,
          height: 390,
          backgroundColor: BRAND.navyCard,
          border: `3px solid ${BRAND.alert}`,
          borderRadius: 16,
          padding: "36px 44px",
          boxSizing: "border-box",
          opacity: foodP,
        }}
      >
        <div style={{ fontSize: 25, fontWeight: 700, color: BRAND.muted }}>FOOD INFLATION (YoY)</div>
        <div style={{ fontSize: 118, fontWeight: 700, color: BRAND.alert, marginTop: 18 }}>
          {foodNum}%
        </div>
        <div style={{ fontSize: 24, color: BRAND.ivory, marginTop: 18 }}>
          Provisional Year-on-Year • Published 14 Dec 2026
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 660,
          left: 96,
          right: 96,
          height: 280,
          backgroundColor: "#121C30",
          border: `2px solid ${BRAND.gold}`,
          borderRadius: 16,
          padding: "32px 44px",
          boxSizing: "border-box",
          opacity: botP,
          transform: `translateY(${(1 - botP) * 18}px)`,
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 700, color: BRAND.gold }}>
          ILLUSTRATIVE EXAMPLE (USING 9.04% FOOD INFLATION RATE)
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 48, marginTop: 24 }}>
          <span style={{ fontSize: 42, fontWeight: 700, color: BRAND.ivory }}>
            Last Year&apos;s Food Basket: ₹10,000
          </span>
          <span style={{ fontSize: 40, fontWeight: 700, color: BRAND.goldSoft }}>→ +9.04% →</span>
          <span style={{ fontSize: 48, fontWeight: 700, color: BRAND.alert }}>Today: ₹10,904</span>
        </div>
        <div style={{ fontSize: 23, color: BRAND.muted, marginTop: 24 }}>
          Arithmetic illustration only — actual household grocery bills vary by items and local prices.
        </div>
      </div>

      <EditorialFooter sourceText="Source (S4): MoSPI CPI Press Release for November 2026, p. 1 (provisional, published 14 December 2026)." />
    </EditorialCanvas>
  );
};

export const PurchasingPowerScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 200 } });
  const p2 = spring({ frame: Math.max(0, frame - 36), fps, config: { damping: 200 } });

  return (
    <EditorialCanvas>
      <EditorialHeader
        kicker="SILENT BUDGET SQUEEZE  •  PURCHASING POWER"
        title="Same ₹10,000 Note. Smaller Grocery Basket."
        tag="ILLUSTRATIVE EXAMPLE"
      />
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 96,
          width: 824,
          height: 650,
          backgroundColor: BRAND.navyCard,
          border: `2px solid ${BRAND.teal}`,
          borderRadius: 16,
          padding: "36px 44px",
          boxSizing: "border-box",
          opacity: p1,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.teal }}>LAST YEAR (BASE BASKET)</div>
        <div style={{ fontSize: 84, fontWeight: 700, color: BRAND.ivory, marginTop: 18 }}>₹10,000</div>
        <div
          style={{
            marginTop: 34,
            height: 98,
            backgroundColor: BRAND.teal,
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            padding: "0 28px",
            fontSize: 24,
            fontWeight: 700,
            color: BRAND.navy,
            width: `${p1 * 100}%`,
            boxSizing: "border-box",
          }}
        >
          100% OF SAMPLE FOOD BASKET COVERED
        </div>
        <div style={{ fontSize: 26, color: BRAND.muted, marginTop: 52, lineHeight: 1.55 }}>
          • Fixed rupee budget purchases full staple list
          <br />• Margin left for small unexpected items
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 230,
          left: 960,
          right: 96,
          height: 650,
          backgroundColor: "#28161A",
          border: `3px solid ${BRAND.alert}`,
          borderRadius: 16,
          padding: "36px 44px",
          boxSizing: "border-box",
          opacity: p2,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.alert }}>AT +9.04% FOOD INFLATION</div>
        <div style={{ fontSize: 84, fontWeight: 700, color: BRAND.alert, marginTop: 18 }}>₹10,904</div>
        <div
          style={{
            marginTop: 34,
            height: 98,
            backgroundColor: BRAND.navyElev,
            borderRadius: 12,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              width: `${91.7 * p2}%`,
              height: "100%",
              backgroundColor: BRAND.gold,
              display: "flex",
              alignItems: "center",
              padding: "0 24px",
              fontSize: 24,
              fontWeight: 700,
              color: BRAND.navy,
              whiteSpace: "nowrap",
              boxSizing: "border-box",
            }}
          >
            SAME ₹10,000 COVERS ~91.7% ONLY
          </div>
        </div>
        <div style={{ fontSize: 26, color: BRAND.ivory, marginTop: 52, lineHeight: 1.55 }}>
          • Shortfall of ₹904 per ₹10,000 food spend
          <br />• Accumulates silently across the entire year
          <br />• Actual household bills vary by items
        </div>
      </div>

      <EditorialFooter sourceText="Illustration using MoSPI CPI Food Inflation 9.04% (Nov 2026 provisional YoY, S4)." />
    </EditorialCanvas>
  );
};
