#!/usr/bin/env python3
"""Generate rich Matplotlib + Pillow editorial diagrams and documentary detail crops for SC04-SC09."""
from __future__ import annotations

from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from PIL import Image, ImageDraw, ImageFont

EP_DIR = Path(__file__).resolve().parent.parent
G_DIR = EP_DIR / "graphics"
V_DIR = EP_DIR / "assets" / "visuals"

W, H = 1920, 1080
NAVY_HEX = "#0B1221"
CARD_HEX = "#121D33"
GOLD_HEX = "#D4AF37"
IVORY_HEX = "#F7F3E9"
MUTED_HEX = "#A9B4C8"
TEAL_HEX = "#4FB286"
ALERT_HEX = "#E06C53"

NAVY = (11, 18, 33)
NAVY_CARD = (18, 29, 51)
NAVY_ELEV = (26, 40, 68)
GRID_LINE = (30, 44, 72)
GOLD = (212, 175, 55)
GOLD_SOFT = (229, 184, 75)
IVORY = (247, 243, 233)
MUTED = (169, 180, 200)
TEAL = (79, 178, 134)
ALERT = (224, 108, 83)


def font(size: int, bold: bool = True) -> ImageFont.FreeTypeFont:
    p = "C:/Windows/Fonts/segoeuib.ttf" if bold else "C:/Windows/Fonts/segoeui.ttf"
    return ImageFont.truetype(p, size)


def new_canvas() -> tuple[Image.Image, ImageDraw.ImageDraw]:
    img = Image.new("RGB", (W, H), NAVY)
    draw = ImageDraw.Draw(img)
    for x in range(80, W, 80):
        draw.line([(x, 0), (x, H)], fill=GRID_LINE, width=1)
    for y in range(80, H, 80):
        draw.line([(0, y), (W, y)], fill=GRID_LINE, width=1)
    draw.rectangle([96, 68, W - 96, 70], fill=GOLD)
    draw.rectangle([96, H - 72, W - 96, H - 70], fill=(70, 62, 42))
    return img, draw


def header_footer(draw: ImageDraw.ImageDraw, kicker: str, title: str, tag: str, source: str) -> None:
    draw.text((96, 86), kicker.upper(), font=font(22, True), fill=GOLD)
    draw.text((96, 120), title, font=font(48, True), fill=IVORY)
    tw = draw.textbbox((0, 0), tag, font=font(20, True))[2]
    draw.rounded_rectangle([W - 96 - tw - 40, 86, W - 96, 128], radius=6, fill=(46, 36, 20), outline=GOLD, width=2)
    draw.text((W - 96 - tw - 20, 94), tag, font=font(20, True), fill=GOLD_SOFT)
    draw.text((96, H - 56), source, font=font(21, False), fill=MUTED)
    bw = draw.textbbox((0, 0), "THE INDIAN BREAKDOWN", font=font(20, True))[2]
    draw.text((W - 96 - bw, H - 55), "THE INDIAN BREAKDOWN", font=font(20, True), fill=GOLD)


def make_crops() -> None:
    """Create tight documentary detail crops from verified 16:9 photos for visual rhythm."""
    crops = [
        ("sc03_03_groceries.jpg", "sc04_crop_veggies.jpg", (0.04, 0.25, 0.72, 0.96)),
        ("sc03_02_car_keys.jpg", "sc05_crop_car.jpg", (0.28, 0.22, 0.98, 0.94)),
        ("sc01_01_phone.jpg", "sc07_crop_phone.jpg", (0.25, 0.28, 0.98, 0.98)),
        ("sc01_03_table.jpg", "sc07_crop_calc.jpg", (0.28, 0.22, 0.96, 0.92)),
    ]
    for src_name, dst_name, (x0, y0, x1, y1) in crops:
        im = Image.open(V_DIR / src_name).convert("RGB")
        w, h = im.size
        box = (int(w * x0), int(h * y0), int(w * x1), int(h * y1))
        cropped = im.crop(box).resize((1920, 1080), Image.Resampling.LANCZOS)
        cropped.save(V_DIR / dst_name, quality=94)


def make_sc04_diagrams() -> None:
    # Purchasing power visual
    im, d = new_canvas()
    header_footer(
        d, "SILENT BUDGET SQUEEZE  •  PURCHASING POWER",
        "Same ₹10,000 Note. Smaller Grocery Basket.",
        "ILLUSTRATIVE EXAMPLE",
        "Illustration using MoSPI CPI Food Inflation 9.04% (Nov 2026 provisional YoY, S4).",
    )
    d.rounded_rectangle([96, 230, 920, 880], radius=14, fill=NAVY_CARD, outline=TEAL, width=2)
    d.text((140, 270), "LAST YEAR (BASE BASKET)", font=font(24, True), fill=TEAL)
    d.text((140, 325), "₹10,000", font=font(88, True), fill=IVORY)
    d.rounded_rectangle([140, 460, 870, 560], radius=10, fill=TEAL)
    d.text((168, 492), "100% OF SAMPLE FOOD BASKET COVERED", font=font(24, True), fill=NAVY)
    d.text((140, 615), "• Fixed rupee budget purchases full staple list\n• Margin left for small unexpected items", font=font(26, False), fill=MUTED)

    d.rounded_rectangle([960, 230, W - 96, 880], radius=14, fill=(40, 22, 26), outline=ALERT, width=3)
    d.text((1004, 270), "AT +9.04% FOOD INFLATION", font=font(24, True), fill=ALERT)
    d.text((1004, 325), "₹10,904", font=font(88, True), fill=ALERT)
    # Full bar + overrun bar
    d.rounded_rectangle([1004, 460, 1734, 560], radius=10, fill=NAVY_ELEV)
    d.rounded_rectangle([1004, 460, 1665, 560], radius=10, fill=GOLD)
    d.text((1024, 492), "SAME ₹10,000 COVERS ~91.7% ONLY", font=font(24, True), fill=NAVY)
    d.text((1004, 615), "• Shortfall of ₹904 per ₹10,000 food spend\n• Accumulates silently across the entire year\n• Actual household bills vary by items", font=font(26, False), fill=IVORY)
    im.save(G_DIR / "g04_b2_purchasing_power.png")


def make_sc05_diagrams() -> None:
    # 1. Recurring EMI Calendar
    im, d = new_canvas()
    header_footer(
        d, "PRE-COMMITTED CASH FLOW",
        "How EMIs Lock Your Month Before It Begins",
        "ILLUSTRATIVE CALENDAR",
        "Source context (S5): RBI Financial Stability Report, 30 June 2026. Illustrative EMI schedule only.",
    )
    d.rounded_rectangle([96, 220, 1240, 920], radius=14, fill=NAVY_CARD, outline=GOLD, width=2)
    d.text((140, 255), "ILLUSTRATIVE MONTHLY AUTO-DEBIT CALENDAR", font=font(25, True), fill=GOLD_SOFT)
    days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]
    for i, dn in enumerate(days):
        d.text((155 + i * 150, 310), dn, font=font(20, True), fill=MUTED)
    locks = {1: ("SALARY IN", TEAL), 5: ("HOME EMI", ALERT), 10: ("CAR EMI", ALERT), 15: ("PERSONAL", ALERT), 20: ("BILLS", GOLD), 28: ("BUFFER?", MUTED)}
    for day in range(1, 31):
        r, c = divmod(day - 1, 7)
        x1 = 140 + c * 150
        y1 = 350 + r * 105
        lbl, col = locks.get(day, (None, None))
        fill_c = (44, 24, 28) if col == ALERT else ((18, 44, 38) if col == TEAL else NAVY_ELEV)
        out_c = col if col else GRID_LINE
        d.rounded_rectangle([x1, y1, x1 + 136, y1 + 90], radius=8, fill=fill_c, outline=out_c, width=2 if col else 1)
        d.text((x1 + 12, y1 + 8), f"{day:02d}", font=font(22, True), fill=IVORY)
        if lbl:
            d.text((x1 + 12, y1 + 48), lbl, font=font(17, True), fill=col)

    d.rounded_rectangle([1280, 220, W - 96, 920], radius=14, fill=NAVY_CARD, outline=ALERT, width=2)
    d.text((1320, 260), "WHY IT SQUEEZES", font=font(24, True), fill=ALERT)
    bullets = (
        "1. Day 01 salary lands.\n\n"
        "2. Days 05–15 auto-debit\n   fixed EMIs first.\n\n"
        "3. Utilities, groceries &\n   school fees follow.\n\n"
        "4. One loan looks small,\n   stacked EMIs remove\n   monthly flexibility."
    )
    d.text((1320, 325), bullets, font=font(28, False), fill=IVORY)
    im.save(G_DIR / "g05_b1_emi_calendar.png")

    # 2. RBI Donut chart via Matplotlib
    fig = plt.figure(figsize=(10, 6.2), dpi=120, facecolor=CARD_HEX)
    ax = fig.add_subplot(111)
    ax.set_facecolor(CARD_HEX)
    wedges, _ = ax.pie(
        [58.4, 41.6],
        colors=[ALERT_HEX, TEAL_HEX],
        startangle=90,
        wedgeprops={"width": 0.36, "edgecolor": CARD_HEX, "linewidth": 4},
    )
    ax.text(0, 0.08, "58.4%", ha="center", va="center", fontsize=38, fontweight="bold", color=ALERT_HEX, family="DejaVu Sans")
    ax.text(0, -0.20, "Non-Housing\nRetail Loans", ha="center", va="center", fontsize=14, color=IVORY_HEX, family="DejaVu Sans")
    ax.set_title("Household Borrowings Mix (Mar 2026)", color=GOLD_HEX, fontsize=18, fontweight="bold", pad=12)
    tmp_p = G_DIR / "_tmp_rbi_pie.png"
    fig.savefig(tmp_p, facecolor=CARD_HEX, bbox_inches="tight", pad_inches=0.2)
    plt.close(fig)

    im2, d2 = new_canvas()
    header_footer(
        d2, "RBI FINANCIAL STABILITY REPORT (30 JUNE 2026)",
        "Borrowing Composition vs Macro Debt Ratio",
        "OFFICIAL DATA (S5)",
        "Source (S5): RBI FSR, 30 June 2026, Ch. I, §I.2.5. Separate denominators: borrowings share vs GDP.",
    )
    pie_img = Image.open(tmp_p).convert("RGB").resize((860, 560), Image.Resampling.LANCZOS)
    im2.paste(pie_img, (110, 260))
    d2.rounded_rectangle([1020, 240, W - 96, 860], radius=14, fill=NAVY_CARD, outline=GOLD, width=2)
    d2.text((1064, 285), "TWO DISTINCT METRICS", font=font(24, True), fill=GOLD)
    d2.text((1064, 345), "45.5% of GDP", font=font(76, True), fill=GOLD_SOFT)
    d2.text((1064, 445), "Household debt as of end-September 2025\n(Macro country-level ratio — NOT family EMI %)", font=font(25, False), fill=IVORY)
    d2.rectangle([1064, 555, W - 140, 557], fill=GRID_LINE)
    d2.text((1064, 595), "58.4% of Borrowings", font=font(64, True), fill=ALERT)
    d2.text((1064, 685), "Non-housing retail loans as of March 2026\n(Vehicle, personal, durables, credit-card credit)", font=font(25, False), fill=IVORY)
    im2.save(G_DIR / "g05_b2_debt_donut.png")
    tmp_p.unlink(missing_ok=True)


def make_sc06_diagrams() -> None:
    fig = plt.figure(figsize=(13.5, 5.8), dpi=120, facecolor=CARD_HEX)
    ax = fig.add_subplot(111)
    ax.set_facecolor(CARD_HEX)
    steps = ["Year 1", "Year 2", "Year 3", "Year 4"]
    income = [50, 60, 75, 90]
    spend = [45, 55, 70, 85]
    x = np.arange(len(steps))
    ax.plot(x, income, marker="o", linewidth=4, markersize=10, color=TEAL_HEX, label="Monthly Income (₹k)")
    ax.plot(x, spend, marker="o", linewidth=4, markersize=10, color=ALERT_HEX, label="Recurring Lifestyle Spend (₹k)")
    ax.fill_between(x, spend, income, color=GOLD_HEX, alpha=0.22, label="Monthly Surplus Stays Flat (₹5k)")
    for i in range(len(steps)):
        ax.text(x[i], income[i] + 2.5, f"₹{income[i]}k", color=TEAL_HEX, ha="center", fontsize=13, fontweight="bold")
        ax.text(x[i], spend[i] - 5.5, f"₹{spend[i]}k", color=ALERT_HEX, ha="center", fontsize=13, fontweight="bold")
    ax.set_xticks(x)
    ax.set_xticklabels(steps, color=IVORY_HEX, fontsize=13)
    ax.tick_params(axis="y", colors=MUTED_HEX, labelsize=12)
    ax.set_ylim(30, 105)
    ax.grid(color="#24324E", linestyle="--", alpha=0.6)
    for sp in ("top", "right"):
        ax.spines[sp].set_visible(False)
    for sp in ("left", "bottom"):
        ax.spines[sp].set_color("#394B70")
    ax.legend(facecolor=NAVY_HEX, edgecolor=GOLD_HEX, labelcolor=IVORY_HEX, fontsize=12, loc="upper left")
    tmp_p = G_DIR / "_tmp_lifestyle_chart.png"
    fig.savefig(tmp_p, facecolor=CARD_HEX, bbox_inches="tight", pad_inches=0.25)
    plt.close(fig)

    im, d = new_canvas()
    header_footer(
        d, "CONCEPTUAL EXAMPLE  •  INCOME vs FIXED UPGRADES",
        "Why Raises Often Leave Zero Extra Savings",
        "CONCEPTUAL EXAMPLE",
        "Conceptual illustration only — not a statistical survey of Indian household spending.",
    )
    chart = Image.open(tmp_p).convert("RGB").resize((1680, 700), Image.Resampling.LANCZOS)
    im.paste(chart, (120, 225))
    im.save(G_DIR / "g06_b1_staircase.png")
    tmp_p.unlink(missing_ok=True)


def make_sc07_diagrams() -> None:
    im, d = new_canvas()
    header_footer(
        d, "EDITOR-CREATED CYCLE SEQUENCE  •  SOURCE S6",
        "How Minimum Due Breaks Your Interest-Free Period",
        "ILLUSTRATIVE CYCLE",
        "Source (S6): RBI Credit Card & Debit Card Directions (updated 1 Oct 2026), Ch. II.",
    )
    boxes = [
        ("CYCLE 1: DAYS 1–30", "₹20,000 Spent", "Statement generated.\nGrace period active only\nif full ₹20,000 is paid.", GOLD),
        ("DUE DATE ACTION", "Paid Minimum Due Only", "Late penalty avoided,\nBUT remaining balance\ncarries forward unpaid.", ALERT),
        ("NEXT CYCLE IMPACT", "Grace Period Lost", "Interest keeps accruing\non unpaid balance & new\npurchases (per issuer terms).", ALERT),
    ]
    for i, (hdr, mid, desc, col) in enumerate(boxes):
        x1 = 96 + i * 590
        d.rounded_rectangle([x1, 260, x1 + 548, 760], radius=14, fill=NAVY_CARD, outline=col, width=3)
        d.text((x1 + 34, 300), hdr, font=font(24, True), fill=col)
        d.text((x1 + 34, 370), mid, font=font(42, True), fill=IVORY)
        d.rectangle([x1 + 34, 455, x1 + 510, 457], fill=GRID_LINE)
        d.text((x1 + 34, 495), desc, font=font(27, False), fill=MUTED)
        if i < 2:
            d.text((x1 + 556, 480), "→", font=font(44, True), fill=GOLD)
    d.rounded_rectangle([96, 805, W - 96, 920], radius=12, fill=(22, 33, 56), outline=GOLD, width=2)
    d.text((136, 842), "Key Principle: Credit limit availability ≠ financial affordability. Exact rates/terms depend on your card issuer.", font=font(26, True), fill=IVORY)
    im.save(G_DIR / "g07_b1_billing_cycle.png")


def make_sc08_diagrams() -> None:
    im, d = new_canvas()
    header_footer(
        d, "STRUCTURAL HOUSEHOLD PRESSURES  •  HCES 2023–24",
        "Essential Costs Beyond Lifestyle Choices",
        "OFFICIAL SURVEY (S2, S3)",
        "Sources: MoSPI HCES 2023–24 (S2 & S3). Excludes imputed value of free welfare goods.",
    )
    cards = [
        ("SINGLE EARNER LOAD", "Multiple Dependents", "When one monthly salary supports\nparents, spouse and children,\nemergency buffer shrinks fast.", GOLD),
        ("EDUCATION SHARE", "~6.0% Urban Spend (S3)", "School fees, books and commute\nare recurring non-negotiable\nfamily commitments.", TEAL),
        ("HEALTHCARE SHARE", "~5.9% Urban Spend (S3)", "Medical events and insurance\ncosts hit hardest when\nemergency reserves are thin.", ALERT),
        ("TRANSPORT & RENT", "~8.5% Transport (S3)", "Urban commuting, housing rent\nand utilities consume a large\nshare of non-food spend.", GOLD_SOFT),
    ]
    for i, (k, v, desc, col) in enumerate(cards):
        r, c = divmod(i, 2)
        x1 = 96 + c * 880
        y1 = 235 + r * 345
        d.rounded_rectangle([x1, y1, x1 + 840, y1 + 310], radius=14, fill=NAVY_CARD, outline=col, width=2)
        d.text((x1 + 36, y1 + 32), k, font=font(23, True), fill=col)
        d.text((x1 + 36, y1 + 78), v, font=font(40, True), fill=IVORY)
        d.text((x1 + 36, y1 + 150), desc, font=font(25, False), fill=MUTED)
    im.save(G_DIR / "g08_b2_reality_pillars.png")


def make_sc09_diagrams() -> None:
    # Matplotlib side-by-side waterfall / stacked bar
    fig = plt.figure(figsize=(13, 5.8), dpi=120, facecolor=CARD_HEX)
    ax = fig.add_subplot(111)
    ax.set_facecolor(CARD_HEX)
    labels = ["Household A\n(₹1,00,000 Take-Home)", "Household B\n(₹70,000 Take-Home)"]
    expenses = [98, 55]
    surplus = [2, 15]
    x = np.arange(len(labels))
    ax.bar(x, expenses, width=0.45, color=ALERT_HEX, label="Monthly Commitments (₹k)")
    ax.bar(x, surplus, width=0.45, bottom=expenses, color=TEAL_HEX, label="Remaining Monthly Buffer (₹k)")
    ax.text(0, 48, "Commitments\n₹98,000", ha="center", va="center", color=IVORY_HEX, fontsize=15, fontweight="bold")
    ax.text(0, 104, "Buffer: ₹2,000 (2%)", ha="center", va="bottom", color=ALERT_HEX, fontsize=15, fontweight="bold")
    ax.text(1, 27, "Commitments\n₹55,000", ha="center", va="center", color=IVORY_HEX, fontsize=15, fontweight="bold")
    ax.text(1, 74, "Buffer: ₹15,000 (21.4%)", ha="center", va="bottom", color=TEAL_HEX, fontsize=15, fontweight="bold")
    ax.set_xticks(x)
    ax.set_xticklabels(labels, color=IVORY_HEX, fontsize=14, fontweight="bold")
    ax.tick_params(axis="y", colors=MUTED_HEX, labelsize=12)
    ax.set_ylim(0, 118)
    ax.set_ylabel("INR (Thousands / Month)", color=MUTED_HEX, fontsize=12)
    for sp in ("top", "right"):
        ax.spines[sp].set_visible(False)
    for sp in ("left", "bottom"):
        ax.spines[sp].set_color("#394B70")
    ax.legend(facecolor=NAVY_HEX, edgecolor=GOLD_HEX, labelcolor=IVORY_HEX, fontsize=12, loc="upper right")
    tmp_p = G_DIR / "_tmp_comp.png"
    fig.savefig(tmp_p, facecolor=CARD_HEX, bbox_inches="tight", pad_inches=0.25)
    plt.close(fig)

    im, d = new_canvas()
    header_footer(
        d, "FICTIONAL COMPARISON  •  SURPLUS vs HEADLINE PAY",
        "₹70,000 With Cushion Can Beat ₹1,00,000 Locked In EMIs",
        "FICTIONAL ILLUSTRATION",
        "Fictional comparison showing how fixed obligations dictate monthly breathing room.",
    )
    ch = Image.open(tmp_p).convert("RGB").resize((1640, 690), Image.Resampling.LANCZOS)
    im.paste(ch, (140, 230))
    im.save(G_DIR / "g09_b1_waterfall.png")
    tmp_p.unlink(missing_ok=True)


def main() -> None:
    make_crops()
    make_sc04_diagrams()
    make_sc05_diagrams()
    make_sc06_diagrams()
    make_sc07_diagrams()
    make_sc08_diagrams()
    make_sc09_diagrams()
    print("Generated all scene diagrams & documentary detail crops.")


if __name__ == "__main__":
    main()
