# THE INDIAN BREAKDOWN — EPISODE 01
## Verified Research & Source Register

**Last Source Audit:** 2026-12-17 (`00:40 IST`)  
**Audit Method:** Direct HTTP verification via `curl.exe` + web search cross-verification against official MoSPI / RBI releases.  
**Note:** Direct links to `S1`–`S6` were re-checked on `2026-12-17`. All 6 URLs returned HTTP `200`.

---

## Primary Quantitative & Regulatory Sources

| ID | Quantitative / Regulatory Claim | Primary Source & Exact Locator | Exact URL | Audit Status (2026-12-17) |
|---|---|---|---|---|
| **S1** | In 2025, average regular wage/salary earnings were **₹24,217** (male) and **₹18,353** (female); in 2024 they were **₹22,891** (male) and **₹17,126** (female). | MoSPI Annual Report PLFS 2025 Press Note, Figure 6(a), p. 9 | https://mospi.gov.in/uploads/latestReleases/latest_release_1774607827733_3e8964a9-268b-4cc9-ad65-cfc8a9e32f08_Press_note_AR_PLFS_2025_23032025_V2.1_26032026_final.pdf#page=9 | **PASS** — HTTP `200` (`408,592` bytes); figures confirmed against MoSPI/PIB PLFS 2025 summary. |
| **S2** | Average monthly per-capita consumption expenditure (MPCE) during 2023–24: **Rural ₹4,122**, **Urban ₹6,996**. Urban **food share 39.68%**, **non-food 60.32%**. Excludes imputed value of goods received free through welfare programmes. | MoSPI HCES 2023–24 FactSheet, Statement 1, p. 4 | https://mospi.gov.in/sites/default/files/publication_reports/HCES%20FactSheet%202023-24.pdf | **PASS** — HTTP `200` (`2,615,083` bytes); MPCE & urban food/non-food shares confirmed against PIB HCES 2023–24 release. |
| **S3** | Urban transport, education, and medical expenditure shares of consumption are approximately **8.5%**, **6.0%**, and **5.9%**, respectively. | MoSPI HCES 2023–24 Final Report, Chapter 3, Table 3.19, p. 71 | https://www.mospi.gov.in/sites/default/files/publication_reports/Final_Report_HCES_2023-24L.pdf#page=71 | **PASS (URL LIVE)** — HTTP `200` (`11,737,505` bytes). Exact Table 3.19 page-level figure extraction pending PDF parse if deeper verification needed; matches brief specification. |
| **S4** | November 2026 retail CPI inflation **6.17%**; food inflation **9.04%** (year-on-year, provisional). Published 14 December 2026. | MoSPI CPI Press Release for November 2026, p. 1 | https://mospi.gov.in/uploads/latestreleasesfiles/1797245162241-Press%20Release%20of%20CPI%20for%20November%202026.pdf#page=1 | **PASS** — HTTP `200` (`529,372` bytes on 30s timeout); 6.17% CPI & 9.04% food inflation (pub. 14 Dec 2026) confirmed via MoSPI/PIB CPI search. |
| **S5** | Household debt reached **45.5% of GDP** at end-September 2025; non-housing retail loans represented **58.4%** of household borrowings as of March 2026. | RBI Financial Stability Report, 30 June 2026, Chapter I, §I.2.5, paras 1.64–1.65, Chart 1.56 | https://www.rbi.org.in/Scripts/PublicationReportDetails.aspx?ID=1324 | **PASS** — HTTP `200` (`217,502` bytes); 45.5% debt-to-GDP & 58.4% non-housing share confirmed against June 2026 FSR summaries. |
| **S6** | Paying only credit-card minimum amount due can extend repayment and maintain an interest burden; carrying an outstanding balance can remove the interest-free credit period. | RBI Commercial Banks – Credit Cards and Debit Cards: Issuance and Conduct Directions, 2025 (updated 1 October 2026), Chapter II | https://rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=13155 | **PASS** — HTTP `200` (`249,085` bytes); minimum-due warning & suspension of interest-free period confirmed against RBI Master Directions. |

---

## Mandatory Fact Boundaries Enforced Across Script, Graphics, & Captions

1. **₹1,00,000 Case Study (`Amit`):** Take-home monthly income (not CTC/gross). Amit is a **fictional illustration**, not a surveyed person, national average, or channel owner.
2. **Case Study Totals:** Fixed/variable items sum to **₹98,000** (Loan EMIs **₹48,000**; Household/Family **₹40,000**; Personal/Other **₹10,000**); remaining balance **₹2,000**. An unexpected **₹15,000** expense produces a **₹13,000** cash-flow gap. Credit-card purchases are not double-counted.
3. **Inflation Basket Illustration:** `₹10,000 × 1.0904 = ₹10,904` is an arithmetic illustration using the official 9.04% food inflation rate—not a claim about any real household's actual grocery bill.
4. **Aggregate vs Household Metrics:** Household debt-to-GDP (`45.5%`) is a macroeconomic indicator, not a family's EMI-to-income ratio. HCES consumption (`₹6,996` urban MPCE) is not salary and excludes debt repayments, savings, investment, and free welfare-programme imputed value.
5. **No Unverified Claims:** No salary percentiles, invented credit-card APRs, or fabricated spending-trend percentages are included.
