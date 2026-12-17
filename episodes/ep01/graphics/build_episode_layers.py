#!/usr/bin/env python3
"""Generate progressive graphics, chapter slates, and documentary HUD overlays for full Episode 01."""
from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

EP_DIR = Path(__file__).resolve().parent.parent
G_DIR = EP_DIR / "graphics"
B_DIR = EP_DIR / "build"

W, H = 1920, 1080
NAVY = (11, 18, 33)
NAVY_CARD = (18, 29, 51)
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


def save_hud_pill(out_path: Path, left_tag: str | None, right_title: str | None, right_val: str | None, accent=GOLD, alert_style: bool = False) -> None:
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if left_tag:
        f_l = font(19, True)
        tw = d.textbbox((0, 0), left_tag, font=f_l)[2]
        d.rounded_rectangle([72, 56, 116 + tw, 104], radius=8, fill=(14, 24, 44, 228), outline=GOLD, width=2)
        d.text((94, 68), left_tag, font=f_l, fill=GOLD_SOFT)
    if right_title and right_val:
        bg = (40, 20, 26, 236) if alert_style else (14, 24, 44, 234)
        bw = max(d.textbbox((0, 0), right_title, font=font(18, True))[2], d.textbbox((0, 0), right_val, font=font(38, True))[2]) + 64
        x1 = W - 72 - max(360, bw)
        d.rounded_rectangle([x1, 56, W - 72, 174], radius=14, fill=bg, outline=accent, width=2)
        d.text((x1 + 28, 72), right_title, font=font(18, True), fill=MUTED if not alert_style else ALERT)
        d.text((x1 + 28, 102), right_val, font=font(38, True), fill=accent if not alert_style else IVORY)
    img.save(out_path)


def main() -> None:
    G_DIR.mkdir(parents=True, exist_ok=True)
    B_DIR.mkdir(parents=True, exist_ok=True)

    # 1. Clean title sting & chapter 02 slate
    for fname, kicker, title, sub in [
        ("title_sting.png", "THE INDIAN BREAKDOWN  •  EPISODE 01", "₹1 LAKH SALARY.  STILL BROKE?", "BEYOND HEADLINES.  BEYOND NUMBERS."),
        ("ch02_title.png", "CHAPTER 01  •  OFFICIAL DATA CHECK", "Salary ≠ Financial Freedom", "MoSPI PLFS 2025 vs Real Household Cash Flow"),
    ]:
        im = Image.new("RGB", (W, H), NAVY)
        d = ImageDraw.Draw(im)
        d.rectangle([280, 320, W - 280, 324], fill=GOLD)
        d.rectangle([280, 740, W - 280, 744], fill=GOLD)
        kw = d.textbbox((0, 0), kicker, font=font(26, True))[2]
        d.text(((W - kw) // 2, 368), kicker, font=font(26, True), fill=GOLD)
        mw = d.textbbox((0, 0), title, font=font(70, True))[2]
        d.text(((W - mw) // 2, 460), title, font=font(70, True), fill=IVORY)
        sw = d.textbbox((0, 0), sub, font=font(28, False))[2]
        d.text(((W - sw) // 2, 608), sub, font=font(28, False), fill=GOLD_SOFT)
        im.save(G_DIR / fname)

    # 2. Progressive Stage 1 & 2 of Amit Case Study (SC03)
    def base_stage(title_sub: str) -> tuple[Image.Image, ImageDraw.ImageDraw]:
        im = Image.new("RGB", (W, H), NAVY)
        d = ImageDraw.Draw(im)
        for x in range(80, W, 80):
            d.line([(x, 0), (x, H)], fill=GRID_LINE, width=1)
        for y in range(80, H, 80):
            d.line([(0, y), (W, y)], fill=GRID_LINE, width=1)
        d.rectangle([96, 68, W - 96, 70], fill=GOLD)
        d.text((96, 86), "CASE STUDY: AMIT'S MONTHLY CASH FLOW", font=font(22, True), fill=GOLD)
        d.text((96, 120), title_sub, font=font(48, True), fill=IVORY)
        tag = "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE"
        tw = d.textbbox((0, 0), tag, font=font(20, True))[2]
        d.rounded_rectangle([W - 96 - tw - 40, 86, W - 96, 128], radius=6, fill=(46, 36, 20), outline=GOLD, width=2)
        d.text((W - 96 - tw - 20, 94), tag, font=font(20, True), fill=GOLD_SOFT)
        d.text((96, H - 56), "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE.", font=font(22, False), fill=MUTED)
        return im, d

    # Stage 1: EMIs Only
    im1, d1 = base_stage("Step 1: Loan Commitments Take ₹48,000")
    d1.rounded_rectangle([96, 230, 1080, 840], radius=14, fill=NAVY_CARD, outline=GOLD, width=2)
    d1.text((140, 270), "THREE ACTIVE EMIs", font=font(26, True), fill=GOLD)
    for idx, (lbl, amt) in enumerate([("Home Loan EMI", "₹28,000"), ("Car Loan EMI", "₹12,000"), ("Personal Loan EMI", "₹8,000")]):
        y = 350 + idx * 110
        d1.rounded_rectangle([140, y, 1030, y + 84], radius=10, fill=(26, 40, 68))
        d1.text((170, y + 24), lbl, font=font(28, True), fill=IVORY)
        aw = d1.textbbox((0, 0), amt, font=font(30, True))[2]
        d1.text((1000 - aw, y + 22), amt, font=font(30, True), fill=ALERT)
    d1.rounded_rectangle([1140, 230, W - 96, 840], radius=14, fill=NAVY_CARD, outline=TEAL, width=2)
    d1.text((1184, 275), "TAKE-HOME SALARY", font=font(24, True), fill=MUTED)
    d1.text((1184, 320), "₹1,00,000", font=font(64, True), fill=TEAL)
    d1.text((1184, 440), "TOTAL LOAN EMIs (48%)", font=font(24, True), fill=MUTED)
    d1.text((1184, 485), "- ₹48,000", font=font(64, True), fill=ALERT)
    d1.rectangle([1184, 595, W - 140, 597], fill=GRID_LINE)
    d1.text((1184, 635), "REMAINING FOR EVERYTHING ELSE", font=font(24, True), fill=GOLD)
    d1.text((1184, 680), "₹52,000", font=font(78, True), fill=GOLD_SOFT)
    im1.save(G_DIR / "g03_stage1_emis.png")

    # Stage 2: Full Total ₹98,000 -> ₹2,000 left
    im2, d2 = base_stage("Step 2: ₹98,000 Committed. ₹2,000 Left.")
    groups = [
        ("Loan EMIs", "₹48,000", "48%", ALERT),
        ("Household & Family", "₹40,000", "40%", GOLD_SOFT),
        ("Personal & Irregular", "₹10,000", "10%", GOLD),
        ("Remaining Buffer", "₹2,000", "2%", TEAL),
    ]
    for i, (g_lbl, g_val, pct, col) in enumerate(groups):
        x1 = 96 + i * 442
        d2.rounded_rectangle([x1, 280, x1 + 412, 760], radius=14, fill=NAVY_CARD, outline=col, width=2)
        d2.text((x1 + 30, 320), g_lbl, font=font(26, True), fill=MUTED)
        d2.text((x1 + 30, 410), g_val, font=font(64, True), fill=col)
        d2.text((x1 + 30, 540), f"{pct} of take-home", font=font(26, False), fill=IVORY)
    im2.save(G_DIR / "g03_stage2_total.png")

    # 3. Transparent HUD overlays for B-roll beats
    save_hud_pill(B_DIR / "ov_sc02_tag.png", "OFFICIAL CONTEXT  •  MoSPI PLFS 2025", "SURVEY AVERAGE (MALE / FEMALE)", "₹24,217 / ₹18,353", GOLD)
    save_hud_pill(B_DIR / "ov_fict_badge.png", "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE", "TAKE-HOME SALARY", "₹1,00,000", TEAL)
    save_hud_pill(B_DIR / "ov_fict_emi.png", "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE", "LOAN EMIs COMMITTED", "- ₹48,000", ALERT, True)
    save_hud_pill(B_DIR / "ov_fict_house.png", "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE", "REMAINING AFTER EMIs", "₹52,000", GOLD)
    save_hud_pill(B_DIR / "ov_fict_fam.png", "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE", "TOTAL MONTHLY EXPENSES", "₹98,000", ALERT, True)
    save_hud_pill(B_DIR / "ov_fict_shock.png", "FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE", "AFTER ₹15,000 SHOCK", "- ₹13,000 GAP", ALERT, True)
    save_hud_pill(B_DIR / "ov_sc04_tag.png", "MoSPI CPI NOV 2026 (PROVISIONAL)", "RETAIL / FOOD INFLATION", "6.17% / 9.04%", ALERT)
    save_hud_pill(B_DIR / "ov_sc04_basket.png", "ILLUSTRATIVE FOOD BASKET (+9.04%)", "₹10,000  →", "₹10,904", ALERT, True)
    save_hud_pill(B_DIR / "ov_sc05_tag.png", "RBI FINANCIAL STABILITY REPORT (JUN 2026)", "NON-HOUSING BORROWINGS", "58.4%", GOLD)
    save_hud_pill(B_DIR / "ov_sc06_tag.png", "CONCEPTUAL EXAMPLE  •  LIFESTYLE INFLATION", "SURPLUS CHANGE", "₹0", GOLD)
    save_hud_pill(B_DIR / "ov_sc07_tag.png", "RBI CREDIT CARD DIRECTIONS (OCT 2026)", "ILLUSTRATIVE BILL", "₹20,000 DUE", ALERT)
    save_hud_pill(B_DIR / "ov_sc08_tag.png", "MoSPI HCES 2023–24  •  URBAN MPCE", "FOOD / NON-FOOD", "39.7% / 60.3%", TEAL)
    save_hud_pill(B_DIR / "ov_sc09_tag.png", "FICTIONAL COMPARISON  •  INCOME vs FLEXIBILITY", "BUFFER A vs BUFFER B", "₹2k vs ₹15k", TEAL)
    print("Generated all episode layers & HUD overlays.")


if __name__ == "__main__":
    main()
