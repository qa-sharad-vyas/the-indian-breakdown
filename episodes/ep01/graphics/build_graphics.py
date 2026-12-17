#!/usr/bin/env python3
"""Generate editable 1920x1080 documentary graphics for TIB Episode 01.

Renders high-resolution midnight-navy, antique-gold, and ivory editorial data graphics
from verified source data and exact Section 4 case-study numbers.
"""
from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = Path(__file__).resolve().parent
W, H = 1920, 1080

# Brand Palette (Section 5: Midnight Navy, Antique Gold, Ivory)
NAVY = (11, 18, 33)
NAVY_CARD = (18, 29, 51)
NAVY_ELEV = (26, 40, 68)
GRID_LINE = (30, 44, 72)
GOLD = (212, 175, 55)
GOLD_SOFT = (229, 184, 75)
IVORY = (247, 243, 233)
MUTED = (169, 180, 200)
ALERT = (224, 108, 83)
TEAL = (79, 178, 134)

FONTS = {
    "serif_bold": "C:/Windows/Fonts/georgiab.ttf",
    "serif": "C:/Windows/Fonts/georgia.ttf",
    "sans_bold": "C:/Windows/Fonts/segoeuib.ttf",
    "sans": "C:/Windows/Fonts/segoeui.ttf",
    "sans_semi": "C:/Windows/Fonts/seguisb.ttf",
    "mono_bold": "C:/Windows/Fonts/consolab.ttf",
}


def font(key: str, size: int) -> ImageFont.FreeTypeFont:
    path = FONTS.get(key, FONTS["sans"])
    if not Path(path).exists():
        path = FONTS["sans"]
    return ImageFont.truetype(path, size)


def new_canvas(grid: bool = True) -> tuple[Image.Image, ImageDraw.ImageDraw]:
    img = Image.new("RGB", (W, H), NAVY)
    draw = ImageDraw.Draw(img)
    if grid:
        for x in range(80, W, 80):
            draw.line([(x, 0), (x, H)], fill=GRID_LINE, width=1)
        for y in range(80, H, 80):
            draw.line([(0, y), (W, y)], fill=GRID_LINE, width=1)
    # Subtle top & bottom editorial rule lines
    draw.rectangle([96, 68, W - 96, 70], fill=GOLD)
    draw.rectangle([96, H - 72, W - 96, H - 70], fill=(70, 62, 42))
    return img, draw


def draw_header(draw: ImageDraw.ImageDraw, kicker: str, title: str, tag: str | None = None) -> None:
    draw.text((96, 86), kicker.upper(), font=font("sans_bold", 22), fill=GOLD)
    draw.text((96, 120), title, font=font("sans_bold", 50), fill=IVORY)
    if tag:
        f_tag = font("sans_bold", 20)
        bbox = draw.textbbox((0, 0), tag, font=f_tag)
        tw = bbox[2] - bbox[0]
        pad_x = 20
        x2 = W - 96
        x1 = x2 - tw - pad_x * 2
        draw.rounded_rectangle([x1, 86, x2, 128], radius=6, fill=(46, 36, 20), outline=GOLD, width=2)
        draw.text((x1 + pad_x, 94), tag, font=f_tag, fill=GOLD_SOFT)


def draw_footer(draw: ImageDraw.ImageDraw, source_text: str) -> None:
    draw.text((96, H - 56), source_text, font=font("sans", 22), fill=MUTED)
    brand = "THE INDIAN BREAKDOWN"
    fb = font("sans_bold", 20)
    bw = draw.textbbox((0, 0), brand, font=fb)[2]
    draw.text((W - 96 - bw, H - 55), brand, font=fb, fill=GOLD)


def draw_card(draw: ImageDraw.ImageDraw, xy: tuple[int, int, int, int], fill=NAVY_CARD, outline=GOLD, width=2, radius=14) -> None:
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline, width=width)


def build_g01_hook() -> None:
    img, draw = new_canvas(grid=True)
    draw_header(draw, "EPISODE 01  |  CASH-FLOW REALITY CHECK", "₹1,00,000 Salary  →  ₹2,000 Left", "FICTIONAL ILLUSTRATION")

    # Three-step horizontal flow
    cards = [
        ("DAY 01 — SALARY CREDITED", "₹1,00,000", "Take-home monthly income", TEAL),
        ("COMMITMENTS & EXPENSES", "- ₹98,000", "EMIs ₹48k • Household ₹40k • Other ₹10k", GOLD),
        ("MONTH-END BALANCE", "₹2,000", "Only 2% financial buffer left", ALERT),
    ]
    xs = [96, 686, 1276]
    cw = 548
    for idx, (lbl, val, sub, col) in enumerate(cards):
        x1 = xs[idx]
        draw_card(draw, (x1, 250, x1 + cw, 560), outline=col, width=2)
        draw.text((x1 + 36, 286), lbl, font=font("sans_bold", 22), fill=MUTED)
        draw.text((x1 + 36, 345), val, font=font("sans_bold", 78), fill=col)
        draw.text((x1 + 36, 470), sub, font=font("sans", 24), fill=IVORY)
        if idx < 2:
            ax = x1 + cw + 8
            draw.text((ax, 380), "→", font=font("sans_bold", 42), fill=GOLD)

    # Central Documentary Title Lockup
    draw_card(draw, (240, 640, W - 240, 920), fill=(13, 21, 38), outline=GOLD, width=3)
    title_main = "₹1 LAKH SALARY.  STILL BROKE?"
    ft = font("sans_bold", 68)
    tw = draw.textbbox((0, 0), title_main, font=ft)[2]
    draw.text(((W - tw) // 2, 700), title_main, font=ft, fill=GOLD_SOFT)

    sub_main = "BEYOND HEADLINES.  BEYOND NUMBERS."
    fs = font("sans_semi", 28)
    sw = draw.textbbox((0, 0), sub_main, font=fs)[2]
    draw.text(((W - sw) // 2, 810), sub_main, font=fs, fill=IVORY)

    draw_footer(draw, "Fictional illustration based on Episode 01 case study — not a national average or real bank SMS.")
    img.save(OUT_DIR / "g01_hook_countdown.png")


def build_g02_plfs() -> None:
    img, draw = new_canvas()
    draw_header(draw, "OFFICIAL WAGE SURVEY vs CASE STUDY", "Where Does ₹1,00,000 Stand in India?", "SURVEY DATA + HYPOTHETICAL")

    # Left panel: MoSPI PLFS 2025 vs 2024
    draw_card(draw, (96, 220, 1180, 920), outline=GOLD, width=2)
    draw.text((140, 256), "MoSPI PLFS Average Monthly Earnings (Regular Wage / Salaried)", font=font("sans_bold", 28), fill=GOLD_SOFT)
    draw.text((140, 296), "2024 vs 2025 All-India Survey Averages (INR / month)", font=font("sans", 22), fill=MUTED)

    bars = [
        ("2025 Male Employees", 24217, GOLD),
        ("2024 Male Employees", 22891, (150, 128, 66)),
        ("2025 Female Employees", 18353, TEAL),
        ("2024 Female Employees", 17126, (60, 122, 98)),
    ]
    max_bar = 30000
    y = 380
    for label, val, col in bars:
        draw.text((140, y), label, font=font("sans_semi", 26), fill=IVORY)
        bx1, by1, bx2, by2 = 140, y + 42, 1080, y + 86
        draw.rounded_rectangle([bx1, by1, bx2, by2], radius=8, fill=NAVY_ELEV)
        fill_w = int((bx2 - bx1) * (val / max_bar))
        draw.rounded_rectangle([bx1, by1, bx1 + fill_w, by2], radius=8, fill=col)
        draw.text((bx1 + fill_w + 18, by1 + 6), f"₹{val:,}", font=font("sans_bold", 28), fill=IVORY)
        y += 126

    # Right panel: Hypothetical 1 Lakh comparison (clearly separated)
    draw_card(draw, (1220, 220, W - 96, 920), fill=(22, 31, 52), outline=ALERT, width=2)
    draw.text((1260, 260), "SEPARATE HYPOTHETICAL", font=font("sans_bold", 22), fill=ALERT)
    draw.text((1260, 296), "Case Study Take-Home", font=font("sans_bold", 34), fill=IVORY)
    draw.text((1260, 380), "₹1,00,000", font=font("sans_bold", 84), fill=GOLD_SOFT)
    draw.text((1260, 495), "~4.1× PLFS 2025 male average\n~5.4× PLFS 2025 female average", font=font("sans", 26), fill=IVORY)
    draw.rectangle([1260, 610, W - 136, 612], fill=GRID_LINE)
    notes = (
        "Important Distinction:\n"
        "• PLFS figures reflect survey regular\n"
        "  wage/salary averages (gross basis).\n"
        "• Amit's ₹1,00,000 is hypothetical\n"
        "  monthly take-home pay.\n"
        "• High salary ≠ automatic cash surplus."
    )
    draw.text((1260, 640), notes, font=font("sans", 23), fill=MUTED)

    draw_footer(draw, "Source (S1): MoSPI Annual Report PLFS 2025 Press Note, Figure 6(a), p. 9. Hypothetical ₹1L is not a survey percentile.")
    img.save(OUT_DIR / "g02_plfs_2025_salary.png")


def build_g03_amit_ledger() -> None:
    img, draw = new_canvas()
    draw_header(draw, "CASE STUDY: AMIT'S MONTHLY CASH FLOW", "₹1,00,000 Take-Home Breakdown", "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE")

    # Left column: Itemized table
    draw_card(draw, (96, 210, 1140, 960), outline=GOLD, width=2)
    draw.text((130, 236), "ITEMIZED MONTHLY OUTFLOWS", font=font("sans_bold", 24), fill=GOLD)
    rows = [
        ("Loan EMIs (Subtotal: ₹48,000)", None, GOLD_SOFT),
        ("  • Home loan EMI", "₹28,000", IVORY),
        ("  • Car loan EMI", "₹12,000", IVORY),
        ("  • Personal loan EMI", "₹8,000", IVORY),
        ("Household & Family (Subtotal: ₹40,000)", None, GOLD_SOFT),
        ("  • Grocery & household", "₹12,000", IVORY),
        ("  • Children's education", "₹8,000", IVORY),
        ("  • Fuel & transportation", "₹6,000", IVORY),
        ("  • Parents' support", "₹5,000", IVORY),
        ("  • Insurance & healthcare provision", "₹5,000", IVORY),
        ("  • Utilities", "₹4,000", IVORY),
        ("Personal & Irregular (Subtotal: ₹10,000)", None, GOLD_SOFT),
        ("  • Entertainment / personal", "₹5,000", IVORY),
        ("  • Other irregular expenses", "₹5,000", IVORY),
    ]
    y = 282
    for label, amt, col in rows:
        is_hdr = amt is None
        f = font("sans_bold" if is_hdr else "sans", 22 if is_hdr else 23)
        draw.text((130, y), label, font=f, fill=col)
        if amt:
            ab = draw.textbbox((0, 0), amt, font=font("sans_bold", 23))
            draw.text((1100 - (ab[2] - ab[0]), y), amt, font=font("sans_bold", 23), fill=IVORY)
        y += 45 if is_hdr else 43

    # Right column: Group summary + Emergency Shock
    draw_card(draw, (1180, 210, W - 96, 560), outline=GOLD, width=2)
    draw.text((1216, 240), "MONTHLY SUMMARY", font=font("sans_bold", 24), fill=GOLD)
    summary = [
        ("Take-Home Salary", "₹1,00,000", TEAL),
        ("Loan EMIs (48%)", "₹48,000", IVORY),
        ("Household & Family (40%)", "₹40,000", IVORY),
        ("Personal & Other (10%)", "₹10,000", IVORY),
        ("Total Monthly Expenses", "₹98,000", GOLD_SOFT),
        ("Remaining Balance (2%)", "₹2,000", ALERT),
    ]
    sy = 290
    for k, v, col in summary:
        draw.text((1216, sy), k, font=font("sans_semi", 24), fill=IVORY)
        vw = draw.textbbox((0, 0), v, font=font("sans_bold", 26))[2]
        draw.text((W - 132 - vw, sy - 2), v, font=font("sans_bold", 26), fill=col)
        sy += 42

    # Shock box
    draw_card(draw, (1180, 590, W - 96, 960), fill=(44, 22, 26), outline=ALERT, width=3)
    draw.text((1216, 620), "UNEXPECTED EXPENSE STRESS TEST", font=font("sans_bold", 24), fill=ALERT)
    draw.text((1216, 675), "Remaining Balance:     ₹2,000", font=font("sans", 28), fill=IVORY)
    draw.text((1216, 725), "Sudden Medical/Car:   - ₹15,000", font=font("sans", 28), fill=IVORY)
    draw.rectangle([1216, 785, W - 132, 787], fill=ALERT)
    draw.text((1216, 810), "- ₹13,000 GAP", font=font("sans_bold", 64), fill=ALERT)
    draw.text((1216, 898), "No credit-card double counting applied.", font=font("sans", 21), fill=MUTED)

    draw_footer(draw, "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE. All numbers constructed to demonstrate cash-flow sensitivity.")
    img.save(OUT_DIR / "g03_amit_ledger.png")


def build_g04_inflation() -> None:
    img, draw = new_canvas()
    draw_header(draw, "OFFICIAL CONSUMER PRICE INDEX (NOVEMBER 2026)", "The Silent Squeeze: Inflation", "OFFICIAL DATA + ILLUSTRATION")

    draw_card(draw, (96, 230, 920, 620), outline=GOLD, width=2)
    draw.text((140, 270), "RETAIL CPI INFLATION (YoY)", font=font("sans_bold", 26), fill=MUTED)
    draw.text((140, 330), "6.17%", font=font("sans_bold", 120), fill=GOLD_SOFT)
    draw.text((140, 490), "Provisional Year-on-Year • Published 14 Dec 2026", font=font("sans", 24), fill=IVORY)

    draw_card(draw, (960, 230, W - 96, 620), outline=ALERT, width=3)
    draw.text((1004, 270), "FOOD INFLATION (YoY)", font=font("sans_bold", 26), fill=MUTED)
    draw.text((1004, 330), "9.04%", font=font("sans_bold", 120), fill=ALERT)
    draw.text((1004, 490), "Provisional Year-on-Year • Published 14 Dec 2026", font=font("sans", 24), fill=IVORY)

    # Illustrative basket math
    draw_card(draw, (96, 660, W - 96, 940), fill=(18, 28, 48), outline=GOLD, width=2)
    draw.text((140, 695), "ILLUSTRATIVE EXAMPLE (USING 9.04% FOOD INFLATION RATE)", font=font("sans_bold", 23), fill=GOLD)
    draw.text((140, 755), "Last Year's Food Basket:  ₹10,000", font=font("sans_bold", 42), fill=IVORY)
    draw.text((870, 755), "→  +9.04%  →", font=font("sans_bold", 40), fill=GOLD_SOFT)
    draw.text((1230, 755), "Today:  ₹10,904", font=font("sans_bold", 48), fill=ALERT)
    draw.text((140, 845), "Arithmetic illustration only — actual household grocery bills vary by items and local prices.", font=font("sans", 23), fill=MUTED)

    draw_footer(draw, "Source (S4): MoSPI CPI Press Release for November 2026, p. 1 (provisional, published 14 December 2026).")
    img.save(OUT_DIR / "g04_inflation_nov2026.png")


def build_g05_rbi_debt() -> None:
    img, draw = new_canvas()
    draw_header(draw, "RBI FINANCIAL STABILITY REPORT (30 JUNE 2026)", "Household Debt & Non-Housing Borrowing", "MACRO + COMPOSITION")

    draw_card(draw, (96, 230, 930, 790), outline=GOLD, width=2)
    draw.text((140, 270), "METRIC 1 — MACRO LEVEL (GDP DENOMINATOR)", font=font("sans_bold", 22), fill=GOLD)
    draw.text((140, 320), "Household Debt to GDP", font=font("sans_bold", 38), fill=IVORY)
    draw.text((140, 395), "45.5%", font=font("sans_bold", 128), fill=GOLD_SOFT)
    draw.text((140, 560), "Measured as of: End-September 2025", font=font("sans_semi", 26), fill=IVORY)
    draw.text((140, 615), "Aggregate country-level ratio vs GDP.\nDoes NOT mean families pay 45.5% of salary in EMIs.", font=font("sans", 23), fill=MUTED)

    draw_card(draw, (970, 230, W - 96, 790), outline=ALERT, width=2)
    draw.text((1014, 270), "METRIC 2 — BORROWING MIX (LOAN DENOMINATOR)", font=font("sans_bold", 22), fill=ALERT)
    draw.text((1014, 320), "Non-Housing Retail Loans", font=font("sans_bold", 38), fill=IVORY)
    draw.text((1014, 395), "58.4%", font=font("sans_bold", 128), fill=ALERT)
    draw.text((1014, 560), "Share of household borrowings: As of March 2026", font=font("sans_semi", 26), fill=IVORY)
    draw.text((1014, 615), "Includes vehicle, personal, consumer durable,\nand consumption loans vs 41.6% housing/other.", font=font("sans", 23), fill=MUTED)

    draw_card(draw, (96, 825, W - 96, 945), fill=(22, 33, 56), outline=GRID_LINE, width=2)
    draw.text((140, 865), "Key Insight: One EMI can look affordable alone, but stacked monthly commitments compress cash-flow flexibility.", font=font("sans_semi", 26), fill=IVORY)

    draw_footer(draw, "Source (S5): RBI Financial Stability Report, 30 June 2026, Ch. I, §I.2.5, paras 1.64–1.65, Chart 1.56.")
    img.save(OUT_DIR / "g05_rbi_household_debt.png")


def build_g06_lifestyle() -> None:
    img, draw = new_canvas()
    draw_header(draw, "INCOME GROWTH vs RECURRING EXPENSES", "The Lifestyle Inflation Treadmill", "CONCEPTUAL EXAMPLE")

    draw_card(draw, (96, 260, 650, 740), outline=TEAL, width=2)
    draw.text((136, 310), "SALARY INCREMENT", font=font("sans_bold", 26), fill=MUTED)
    draw.text((136, 390), "+₹10,000", font=font("sans_bold", 84), fill=TEAL)
    draw.text((136, 530), "Higher income on paper\n(e.g., annual appraisal)", font=font("sans", 26), fill=IVORY)

    draw_card(draw, (686, 260, 1240, 740), outline=ALERT, width=2)
    draw.text((726, 310), "RECURRING UPGRADES", font=font("sans_bold", 26), fill=MUTED)
    draw.text((726, 390), "+₹10,000", font=font("sans_bold", 84), fill=ALERT)
    draw.text((726, 530), "Upgraded phone, dining,\ntravel, EMIs & subscriptions", font=font("sans", 26), fill=IVORY)

    draw_card(draw, (1276, 260, W - 96, 740), outline=GOLD, width=3)
    draw.text((1316, 310), "NET SURPLUS CHANGE", font=font("sans_bold", 26), fill=GOLD)
    draw.text((1316, 390), "₹0", font=font("sans_bold", 110), fill=GOLD_SOFT)
    draw.text((1316, 540), "Financial cushion stays flat\ndespite earning more", font=font("sans", 26), fill=IVORY)

    draw_card(draw, (96, 790, W - 96, 920), outline=GRID_LINE, width=2)
    draw.text((140, 835), "Conceptual illustration: Upgrading life is natural—only matching every increment with fixed costs stalls savings.", font=font("sans", 26), fill=IVORY)

    draw_footer(draw, "Conceptual example only — not a statistical survey of Indian spending growth.")
    img.save(OUT_DIR / "g06_lifestyle_inflation.png")


def build_g07_credit_card() -> None:
    img, draw = new_canvas()
    draw_header(draw, "RBI CREDIT CARD CONDUCT DIRECTIONS", "The Minimum-Due Illusion", "ILLUSTRATIVE STATEMENT")

    draw_card(draw, (96, 230, 820, 890), outline=GOLD, width=2)
    draw.text((140, 270), "ILLUSTRATIVE STATEMENT", font=font("sans_bold", 24), fill=GOLD)
    draw.text((140, 340), "Total Amount Due", font=font("sans", 28), fill=MUTED)
    draw.text((140, 385), "₹20,000", font=font("sans_bold", 96), fill=IVORY)
    draw.rectangle([140, 520, 770, 522], fill=GRID_LINE)
    draw.text((140, 560), "Credit Limit ≠ Income", font=font("sans_bold", 34), fill=GOLD_SOFT)
    draw.text((140, 625), "Paying only the Minimum Amount Due\navoids a late-fee default status, but does\nNOT make the remaining balance interest-free.", font=font("sans", 26), fill=IVORY)

    draw_card(draw, (860, 230, W - 96, 540), outline=TEAL, width=2)
    draw.text((900, 270), "PAY FULL ₹20,000 BY DUE DATE", font=font("sans_bold", 26), fill=TEAL)
    draw.text((900, 330), "• Preserves interest-free credit period (per issuer terms)\n• Zero revolving finance interest carried forward\n• Clean next-cycle cash flow", font=font("sans", 26), fill=IVORY)

    draw_card(draw, (860, 580, W - 96, 890), fill=(44, 22, 26), outline=ALERT, width=3)
    draw.text((900, 620), "PAY MINIMUM DUE ONLY", font=font("sans_bold", 26), fill=ALERT)
    draw.text((900, 680), "• Remaining unpaid balance keeps accruing interest\n• Interest-free grace period can be lost while balance stays pending\n• Repayment stretches across months (issuer terms & rates apply)", font=font("sans", 25), fill=IVORY)

    draw_footer(draw, "Source (S6): RBI Credit Card and Debit Card Master Directions, 2025 (updated 1 Oct 2026), Ch. II. Exact rates vary by issuer.")
    img.save(OUT_DIR / "g07_credit_card_illusion.png")


def build_g08_hces() -> None:
    img, draw = new_canvas()
    draw_header(draw, "MoSPI HCES 2023–24 CONSUMPTION SURVEY", "Not Every Squeeze Is Overspending", "OFFICIAL SURVEY DATA")

    # Left: MPCE headline
    draw_card(draw, (96, 230, 820, 880), outline=GOLD, width=2)
    draw.text((140, 270), "URBAN AVERAGE MPCE (2023–24)", font=font("sans_bold", 24), fill=GOLD)
    draw.text((140, 325), "₹6,996", font=font("sans_bold", 112), fill=GOLD_SOFT)
    draw.text((140, 465), "per person / month (nominal)", font=font("sans", 26), fill=IVORY)
    draw.rectangle([140, 525, 770, 527], fill=GRID_LINE)
    draw.text((140, 560), "Rural Average MPCE:  ₹4,122", font=font("sans_bold", 30), fill=MUTED)
    draw.text((140, 625), "Important Boundary:\nConsumption expenditure is NOT salary.\nIt excludes EMIs, debt repayment,\nsavings & investments.", font=font("sans", 24), fill=IVORY)

    # Right: Food vs Non-Food + Key Categories
    draw_card(draw, (860, 230, W - 96, 880), outline=TEAL, width=2)
    draw.text((900, 270), "URBAN CONSUMPTION SHARE", font=font("sans_bold", 24), fill=TEAL)

    # Split stacked bar
    bx1, by1, bx2, by2 = 900, 340, W - 140, 420
    split_x = bx1 + int((bx2 - bx1) * 0.3968)
    draw.rectangle([bx1, by1, split_x, by2], fill=GOLD)
    draw.rectangle([split_x, by1, bx2, by2], fill=TEAL)
    draw.text((bx1, 440), "Food: 39.68%", font=font("sans_bold", 30), fill=GOLD_SOFT)
    draw.text((split_x + 20, 440), "Non-Food: 60.32%", font=font("sans_bold", 30), fill=TEAL)

    draw.text((900, 530), "Selected Urban Non-Food Category Shares (S3):", font=font("sans_bold", 26), fill=IVORY)
    cats = [
        ("Transport & Conveyance", "~8.5%"),
        ("Education", "~6.0%"),
        ("Medical & Healthcare", "~5.9%"),
    ]
    cy = 595
    for name, pct in cats:
        draw.rounded_rectangle([900, cy, W - 140, cy + 72], radius=8, fill=NAVY_ELEV)
        draw.text((930, cy + 18), name, font=font("sans_semi", 26), fill=IVORY)
        pw = draw.textbbox((0, 0), pct, font=font("sans_bold", 28))[2]
        draw.text((W - 170 - pw, cy + 16), pct, font=font("sans_bold", 28), fill=GOLD_SOFT)
        cy += 90

    draw_footer(draw, "Sources (S2, S3): MoSPI HCES 2023–24 FactSheet (Stmt 1, p. 4) & Final Report (Ch. 3, Table 3.19). Excludes free welfare imputed value.")
    img.save(OUT_DIR / "g08_hces_consumption.png")


def build_g09_comparison() -> None:
    img, draw = new_canvas()
    draw_header(draw, "THE FINAL BREAKDOWN", "Income Shows Scale. Surplus Shows Freedom.", "FICTIONAL COMPARISON")

    # Scenario A
    draw_card(draw, (96, 240, 930, 890), outline=ALERT, width=2)
    draw.text((140, 280), "HYPOTHETICAL HOUSEHOLD A", font=font("sans_bold", 24), fill=ALERT)
    draw.text((140, 340), "Monthly Take-Home:   ₹1,00,000", font=font("sans_bold", 34), fill=IVORY)
    draw.text((140, 410), "Monthly Commitments: - ₹98,000", font=font("sans_bold", 34), fill=MUTED)
    draw.rectangle([140, 480, 880, 482], fill=GRID_LINE)
    draw.text((140, 520), "Monthly Buffer", font=font("sans", 26), fill=MUTED)
    draw.text((140, 560), "₹2,000", font=font("sans_bold", 104), fill=ALERT)
    draw.text((140, 715), "High headline salary, but 98% locked in EMIs &\nobligations — vulnerable to single unexpected shock.", font=font("sans", 25), fill=IVORY)

    # Scenario B
    draw_card(draw, (970, 240, W - 96, 890), outline=TEAL, width=3)
    draw.text((1014, 280), "HYPOTHETICAL HOUSEHOLD B", font=font("sans_bold", 24), fill=TEAL)
    draw.text((1014, 340), "Monthly Take-Home:   ₹70,000", font=font("sans_bold", 34), fill=IVORY)
    draw.text((1014, 410), "Monthly Commitments: - ₹55,000", font=font("sans_bold", 34), fill=MUTED)
    draw.rectangle([1014, 480, W - 140, 482], fill=GRID_LINE)
    draw.text((1014, 520), "Monthly Buffer", font=font("sans", 26), fill=MUTED)
    draw.text((1014, 560), "₹15,000", font=font("sans_bold", 104), fill=TEAL)
    draw.text((1014, 715), "Lower headline salary, yet 7.5× larger cash buffer —\nmore flexibility for emergencies and life decisions.", font=font("sans", 25), fill=IVORY)

    draw_footer(draw, "Fictional comparison illustrating how responsibilities, fixed commitments, and buffers shape financial breathing room.")
    img.save(OUT_DIR / "g09_final_comparison.png")


def build_g10_outro() -> None:
    img, draw = new_canvas(grid=False)
    # Minimal midnight navy end-screen with generous negative space for YouTube cards
    draw.text((120, 140), "WHAT DO YOU THINK?", font=font("sans_bold", 28), fill=GOLD)
    draw.text((120, 195), "What monthly income makes\na middle-class family comfortable?", font=font("sans_bold", 52), fill=IVORY)
    draw.text((120, 355), "₹50,000   •   ₹1,00,000   •   More?", font=font("sans_semi", 34), fill=GOLD_SOFT)
    draw.text((120, 430), "Share your perspective in the comments.", font=font("sans", 28), fill=MUTED)

    # Reserved area badge placeholder note (subtle brand text only, not fake logo)
    draw.text((120, 820), "THE INDIAN BREAKDOWN", font=font("serif_bold", 44), fill=GOLD)
    draw.text((120, 880), "Beyond Headlines. Beyond Numbers.", font=font("sans", 26), fill=IVORY)
    draw_footer(draw, "Educational documentary • Subscribe for data-backed stories on India's economy & society.")
    img.save(OUT_DIR / "g10_outro_backdrop.png")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for fn in (
        build_g01_hook,
        build_g02_plfs,
        build_g03_amit_ledger,
        build_g04_inflation,
        build_g05_rbi_debt,
        build_g06_lifestyle,
        build_g07_credit_card,
        build_g08_hces,
        build_g09_comparison,
        build_g10_outro,
    ):
        fn()
        print("generated:", fn.__name__)


if __name__ == "__main__":
    main()
