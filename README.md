[ 🌐 عربي ](README.ar.md) | [ 🇩🇪 Deutsch ](README.de.md) | [ 🇫🇷 Français ](README.fr.md) | [ 🇳🇱 Nederlands ](README.nl.md) | [ 🇪🇸 Español ](README.sp.md) | [ 🇬🇧 English ](README.md)

# Construction Estimating & BOQ Pricing Excel Template (Free Web Cost Calculator) — Automated Bid Sheet, Unit Rate Library & Margin Analyzer

<p align="center">
  <img width="1425" height="790" alt="Construction Estimating Excel Template and Free Online BOQ Pricing Calculator Dashboard with Unit Cost Library and Profit Margin Analyzer" title="Construction Estimating & BOQ Pricing Excel Workbench Dashboard" src="https://github.com/user-attachments/assets/ae9b71b7-b444-4cc5-8caa-1b92d94af7f2" />
</p>

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
![Excel Workbench: Paid One-Time License](https://img.shields.io/badge/Excel%20Template-One--Time%20License-1E3A8A.svg)
![Interactive Demo: Free BOQ Web Calculator](https://img.shields.io/badge/Web%20Calculator-Free%20Browser%20Sandbox-217346.svg)
![Actively Maintained](https://img.shields.io/badge/Status-Actively%20Maintained%20%26%20Updated-0284C7.svg)
![Data Privacy: 100% Offline Local Excel](https://img.shields.io/badge/Privacy-100%25%20Local%20Offline%20File-0F766E.svg)

**Turn any raw client Bill of Quantities (BOQ) into a defensible, profit-protected construction bid in minutes — without writing Excel formulas or paying $300+/month for complex estimating software.**

Built specifically for **small-to-midsize contractors, junior estimators, and trade subcontractors** who need Tier-1 estimating discipline in a simple, plug-and-play Excel file. Organize your material, labor, equipment, and subcontractor rates once, map client BOQ line items automatically, separate overhead and risk from real profit, and export clean WBS project budgets ready for site control or Procore import.

> ### Start in 60 Seconds: Try the Logic Free or Download the Full Offline Workbench
>
> - 🌐 **Test the Pricing Logic Right Now (Free · No Signup · Browser Sandbox):** [**Launch the Free Online BOQ Cost Calculator**](https://hyvoid.github.io/construction-estimating/) — ideal for learning how assembly-based estimating works and testing quick unit rates online.
> - 📥 **Price Real Client Bids Offline (Full 8-Tab Excel Workbench · One-Time Purchase):** [**View Full Features & Get the Production Excel Template (.xlsx) on Theseus Workshop**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README) — built for unlimited tenders, permanent local unit-cost libraries, executive margin dashboards, and Procore-ready WBS budget exports. **No subscriptions, 100% local data privacy, and backed by a 30-day money-back guarantee.**

---

## Why Small Contractors & Beginners Quietly Lose Money on Bids (The 4 Industry Blind Spots)

Most estimating losses do not happen because someone forgot how to use a calculator. They happen because **informal spreadsheets hide four core laws of construction pricing**.

Whether you are pricing your first commercial tender or quoting your fiftieth renovation, here are the exact blind spots that drain contractor profit—and how this workbench fixes each one automatically:

| Beginner Blind Spot (What Usually Happens) | The Underlying Industry Reality | How This Toolkit Solves It Automatically |
|---|---|---|
| **1. Quoting "gut-feel" lump-sum rates** | A single flat price per sq m hides whether concrete, crew hours, equipment, or subcontracts are eating your margin when market prices shift. | **Resource-Based Assembly Library:** Breaks every work activity into transparent Material, Labor, Equipment, and Subcontract cost drivers. |
| **2. Treating every tender as a brand-new spreadsheet** | Small teams burn 60%–80% of bid prep time rebuilding the same formulas and hunting through old folders for last year's rates. | **Reusable Cost & Assembly Database:** Save proven cost recipes once and link them to any client's BOQ format without reformatting or broken `VLOOKUP`s. |
| **3. Mixing overhead, risk, and profit into one flat markup** | Adding a random "15% on top" often forgets site overhead or contingency—turning a bid that looks profitable on paper into a cash-flow loss on site. | **Parametric Margin & Risk Engine:** Separates Direct Cost, Site Overhead, Risk Contingency, and Target Margin into centralized, adjustable controls. |
| **4. Winning the bid, then losing control on site** | Client tender rates are composite selling prices, not job-site budgets. Without breaking them back into resource buckets, site teams fly blind. | **Automated WBS Budget Decomposition:** Expands composite BOQ estimates back into Material, Labor, Equipment, and Subcontract budgets ready for job-cost tracking or Procore. |

---

## See the Industry Logic in Action: Pricing a $1,000\text{ m}^2$ Concrete Slab

You do not need a quantity surveying degree to price like a seasoned commercial estimator. Walk through this real-world example to see the exact difference between **guessing a rate** and **engineering a profitable bid**.

**The Client Request:** Your client sends a BOQ containing Item `1.1` — *150 mm Reinforced Concrete Slab*, Quantity: **$1,000\text{ m}^2$**.
Your company settings are: **Overhead = 10%**, **Risk Contingency = 5%**, **Target Margin Markup = 12%**.

### Step A: Build the Transparent Direct Cost (Assembly Level)
Instead of guessing "$90 per square meter," the workbook pulls five standardized resource rates from your local Cost Library:

| Cost Component | Resource Usage (per $\text{m}^2$) | Unit Rate | Direct Cost (per $\text{m}^2$) | Total Project Direct Budget ($1,000\text{ m}^2$) |
|---|---:|---:|---:|---:|
| Concrete (Material) | $0.15\text{ m}^3$ | USD 150.00 / $\text{m}^3$ | USD 22.50 | USD 22,500.00 |
| Reinforcement Steel (Material) | $0.012\text{ t}$ | USD 1,200.00 / t | USD 14.40 | USD 14,400.00 |
| Formwork (Material / System) | $1.00\text{ m}^2$ | USD 18.00 / $\text{m}^2$ | USD 18.00 | USD 18,000.00 |
| Crew Labor (Labor) | $0.35\text{ hr}$ | USD 35.00 / hr | USD 12.25 | USD 12,250.00 |
| Concrete Pumping (Equipment/Sub) | $0.15\text{ m}^3$ | USD 25.00 / $\text{m}^3$ | USD 3.75 | USD 3,750.00 |
| **Assembly Base Direct Cost** | | | **USD 70.90 / $\text{m}^2$** | **USD 70,900.00** |

### Step B: Separate Indirect Costs, Risk & Profit (Commercial Level)
Next, the Estimate Engine applies your commercial rules cleanly in sequence:

| Pricing Layer | Formula Logic | Project Total | Per $\text{m}^2$ Equivalent | What This Tells You |
|---|---|---:|---:|---|
| **1. Direct Construction Cost** | $1,000 \times 70.90$ | USD 70,900.00 | USD 70.90 | Hard job-site cost to build the slab |
| **2. Site & Company Overhead (10%)** | $70,900 \times 10\%$ | USD 7,090.00 | USD 7.09 | Supervision, insurance, office support |
| **3. Risk Contingency (5%)** | $70,900 \times 5\%$ | USD 3,545.00 | USD 3.55 | Buffer for waste, weather, or price swings |
| **Break-Even Subtotal** | Direct + Overhead + Risk | **USD 81,535.00** | **USD 81.54** | **Your walk-away floor (zero profit)** |
| **4. Commercial Margin (12%)** | $81,535 \times 12\%$ | USD 9,784.20 | USD 9.78 | Planned profit on this line item |
| **Final Tender Selling Price** | Subtotal + Margin | **USD 91,319.20** | **USD 91.32** | **What you submit on the client BOQ** |

### Why This Changes How You Bid Forever
In less than a minute, you gain three executive-level insights that manual sheets never show:
1. **Instant Negotiation Confidence:** If the client asks for a discount, you know immediately that anything below **USD 81.54 / $\text{m}^2$** loses cash.
2. **Supplier Leverage:** Concrete and formwork represent **57%** of your direct cost—so negotiating 5% off those two quotes boosts profit immediately.
3. **Zero Post-Award Rework:** The day you win the job, the workbook already has your **USD 70,900** resource budget split cleanly into Material, Labor, and Equipment codes.

---

## Plug-and-Play Workflow: From Raw Client BOQ to Bid Submission in 4 Steps

Designed for speed and zero Excel frustration. Every dynamic lookup, auto-rollup, and budget split is already wired inside the workbook—**you never have to write formulas or drag cells down.**

1. **Set Your Commercial Rules (`01_Settings`):** Enter your project Overhead %, Risk %, and Target Margin %. Need to test a tighter bid to beat a competitor? Adjust one cell and watch the entire tender recalculate instantly.
2. **Paste the Client's BOQ (`04_Tender_Import`):** Copy and paste four standard columns straight from the client's spreadsheet: *Item Number, Description, Quantity,* and *Unit*. Your client's original numbering stays 100% intact.
3. **Assign Standardized Assemblies (`05_Tender_Mapping`):** Pick the matching internal `Assembly ID` for each BOQ row. Unmapped items are automatically flagged as `"Waiting for Mapping..."` so nothing accidentally slips through unpriced.
4. **Review Margin Dashboard & Export Budgets (`08_Tender_Dashboard` & `07_Procore_Export`):** Audit your total bid price, gross margin, and material/labor/equipment mix on a clean executive dashboard—then export the resource-level WBS budget when you win the contract.

---

## Choosing Your Setup: Free Web Sandbox vs. Offline Excel Workbench vs. Enterprise SaaS

We built the **Free Web Calculator** so you can verify the estimating logic risk-free before spending a dollar. When you are ready to run live tenders and build your own private company pricing database, the **Offline Excel Workbench** gives you 90% of enterprise estimating discipline at a tiny fraction of the cost:

| Feature & Workflow Need | Free Online Web Calculator | **Offline Excel Workbench (Theseus Workshop)** | Enterprise Estimating SaaS ($300+/mo) |
|---|---|---|---|
| **Best Used For** | Testing assembly logic & quick one-off practice | **Daily real-world tenders, SME contractors & reusable cost libraries** | Large Tier-1 firms with dedicated estimating departments |
| **Save Your Own Reusable Cost & Assembly Library** | Session only | **Permanent local `.xlsx` company asset** | Cloud subscription required |
| **Handle Full Client BOQs (100s–1,000s of rows)** | Limited quick-test view | **Full automated BOQ import, coverage tracking & rollup** | Yes (steep learning curve) |
| **Executive Margin & Cost-Mix Dashboard** | Summary preview | **Complete visual commercial review dashboard** | Yes |
| **Procore-Ready WBS Budget Decomposition** | — | **Automated resource-level budget export included** | Often requires paid add-on |
| **Data Privacy (Subcontractor Quotes & Margins)** | Browser local session | **100% offline on your own computer (zero cloud risk)** | Stored on vendor servers |
| **Pricing Model** | **$0 Free** | **Low One-Time Purchase (No Recurring Fees)** | $3,000–$10,000+ / year |

> 👉 **Ready to save hours on your next tender?** [**Explore the Full Offline Excel Estimating Workbench on Theseus Workshop**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README) *(One-time payment · Instant `.xlsx` download · 30-day no-questions-asked refund guarantee)*
>
> 🌐 **Still exploring?** [**Test the Free Browser Calculator First**](https://hyvoid.github.io/construction-estimating/)

---

## Who This Toolkit Is Built For (And When You Need It Today)

This workbook is engineered for practitioners who want **fast, reliable commercial clarity without software bloat**:

- **Small & Mid-Sized General Contractors:** Standardize commercial, residential, and renovation bidding across your team instead of starting from a blank sheet on every RFP.
- **Junior Estimators & First-Time Bidders:** Avoid career-limiting formula errors and immediately deliver structured, audit-ready bid breakdowns that impress project directors and clients.
- **Specialty Trade Subcontractors (Concrete, MEP, Drywall, Civil):** Build repeatable trade assemblies so quoting recurring scopes takes 15 minutes instead of an entire evening.
- **Quantity Surveyors & Freelance Estimators:** Map inconsistent client BOQ formats to a clean internal rate library, run fast margin sensitivity tests, and deliver transparent reports from a portable local `.xlsx` file.
- **Preconstruction & Project Controls Teams:** Eliminate the painful post-award handover by converting lump-sum tender rates directly into structured WBS cost codes and M/L/E/S resource budgets.

**High-Intent Moments Where This Tool Pays for Itself on Day 1:**
- A client emails an unfamiliar 200-line BOQ due in 48 hours during peak bid season.
- Your historical supplier quotes and labor rates are trapped across messy old project folders.
- A lender, partner, or client asks to see the real cost vs. markup breakdown behind your quote.
- You just won a job and need to turn your winning tender into a field budget immediately.

*Scope Note:* This is an agile estimating and commercial decision workbench. It picks up right after your quantity takeoff (drawings/BIM) ends and turns raw quantities into winning bids and structured budgets—without trying to replace heavy 3D BIM takeoff tools or full accounting ERPs.

---

## 3 Expensive Estimating Traps (Even Experienced Bidders Miss These)

Understanding these three classic pitfalls is what separates profitable contractors from busy contractors who wonder where their cash went at year-end.

### Trap 1: Reusing a Historical Composite Rate Without Checking Its Components
- **The Mistake:** Seeing "Concrete Slab — USD 70.90/$\text{m}^2$" from last year's job and copying it straight into a new tender.
- **Why It Fails:** A composite rate hides five separate assumptions (thickness, rebar ratio, formwork complexity, crew productivity, pumping). If the new slab requires heavier rebar or harder site access, copying the old lump sum silently wipes out your profit.
- **The Fix:** Store rates as transparent **Assemblies** so you can verify and adjust specific usage factors in seconds while keeping your unit cost library updated centrally.

<details>
<summary>View Calculation Logic — Assembly Component Rollup</summary>

For each component inside an assembly:
$$\text{Extended Cost} = \text{Usage Factor} \times \text{Component Unit Rate}$$

The assembly direct unit cost is the sum of its components:
$$\text{Assembly Base Rate} = \sum \text{Extended Cost}$$

```excel
=XLOOKUP(
    C2:INDEX(C:C,COUNTA(C:C)),
    '02_Cost_Library'!A2:A10000,
    '02_Cost_Library'!H2:H10000,
    0
)
```

</details>

### Trap 2: Applying Profit Margin to Direct Cost Only (Forgetting Overhead & Risk Base)
- **The Mistake:** Taking Direct Cost (USD 70,900) and adding Overhead (10%), Risk (5%), and Margin (12%) all on the exact same base cost ($70,900 \times 27\% = 19,143$), yielding **USD 90,043**.
- **Why It Fails:** Overhead and risk are real project costs that tie up your capital and supervision. Under sequential commercial pricing, your target margin should be earned on the full cost base (Direct + Overhead + Risk = USD 81,535), yielding **USD 91,319.20**. On a single line item that is **USD 1,276** left on the table; across a USD 1M tender, that silent math error costs over **USD 18,000** in lost profit.
- **The Fix:** Separate Direct Cost, Overhead, Risk, and Margin cleanly into sequential formula layers driven by `01_Settings`.

<details>
<summary>View Calculation Logic — Sequential Commercial Pricing</summary>

$$\text{Sell Price} = \text{Direct Cost} \times (1 + \text{Overhead Rate} + \text{Risk Rate}) \times (1 + \text{Margin Rate})$$

```excel
Overhead Amount      = Base Cost Total * Overhead Rate
Risk Allowance       = Base Cost Total * Risk Rate
Subtotal Before Margin = Base Cost Total + Overhead Amount + Risk Allowance
Margin Amount        = Subtotal Before Margin * Margin Rate
Final Sell Price     = Subtotal Before Margin + Margin Amount
```

*Note:* This sequential model applies the configured margin rate as a markup on the pre-margin subtotal (not as a divisor on final revenue), keeping commercial adjustments intuitive and auditable.

</details>

### Trap 3: Handing the Tender Selling Price to the Site Team as a Project Budget
- **The Mistake:** Exporting the final composite selling rate (USD 91.32/$\text{m}^2$) straight into job-cost tracking after winning a bid.
- **Why It Fails:** First, giving site teams the selling price hides your profit buffer inside their spending budget. Second, a composite slab rate cannot tell you whether you are overspending on concrete deliveries or labor hours.
- **The Fix:** Automatically strip away commercial markups and explode every mapped BOQ assembly back into **Direct Resource Budgets** categorized by Material (`M`), Labor (`L`), Equipment (`E`), and Subcontract (`S`).

<details>
<summary>View Calculation Logic — Component-Level Budget Explosion</summary>

For each component belonging to a mapped BOQ item:
$$\text{Component Budget} = \text{Tender Quantity} \times \text{Usage Factor} \times \text{Component Unit Rate}$$

| Cost Category | Standard Export Code |
|---|---|
| Material | `M` |
| Labor | `L` |
| Equipment | `E` |
| Subcontract | `S` |

</details>

---

## Technical Architecture & Formula Documentation

<details>
<summary><strong>Click to expand:</strong> 8-Tab Workbook Architecture, Data Flow, Excel 365 Formulas & Data Validation Rules (For Technical Reviewers & Excel Practitioners)</summary>

### 1. Workbook Architecture & Controlled Data Flow

The workbook separates master cost data, reusable estimating logic, project-specific BOQ inputs, pricing rules, and executive outputs across 8 structured tabs:

**`01_Settings` $\rightarrow$ `02_Cost_Library` $\rightarrow$ `03_Assembly_Library` $\rightarrow$ `05_Tender_Mapping` $\rightarrow$ `06_Estimate_Engine` / `07_Procore_Export` $\rightarrow$ `08_Tender_Dashboard`**

| Sheet | Module | Primary Responsibility | Data Role |
|---|---|---|---|
| `01_Settings` | System Configuration | Centralizes overhead, risk contingency, and margin parameters. | Manual input |
| `02_Cost_Library` | Standard Cost Database | Stores standardized material, labor, equipment, and subcontract unit rates. | Manual input + calculated base rate |
| `03_Assembly_Library` | Assembly Factory | Combines Cost Codes and usage factors into reusable construction assemblies. | Manual input + dynamic component lookup |
| `04_Tender_Import` | Client BOQ Input | Preserves the client's original BOQ item numbers, descriptions, quantities, and units. | Manual paste input |
| `05_Tender_Mapping` | BOQ-to-Assembly Bridge | Links client tender rows to internal Assembly IDs and flags unmapped items. | Dynamic import + selection + rollup |
| `06_Estimate_Engine` | Commercial Pricing Engine | Computes direct costs, overhead, risk allowance, margin, and unit selling rates. | 100% formula-driven |
| `07_Procore_Export` | WBS Budget Decomposition | Expands mapped assemblies into Cost Code and M/L/E/S budget lines. | 100% formula-driven |
| `08_Tender_Dashboard` | Executive Decision View | Displays total tender value, direct cost exposure, margin %, and resource mix. | Automated reporting layer |

```text
01_Settings
     │
     ▼
02_Cost_Library
     │
     ▼
03_Assembly_Library
     │
     ├─────────────────────────────┐
     ▼                             │
04_Tender_Import                   │
     │                             │
     ▼                             │
05_Tender_Mapping ◄────────────────┘
     │
     ├──────────────────────┐
     ▼                      ▼
06_Estimate_Engine     07_Procore_Export
     │                      │
     ▼                      ▼
08_Tender_Dashboard    Procore / Job-Cost Budget Import
```

### 2. Core Data Model Distinction

| Data Level | Key Identifier | Role in the System |
|---|---|---|
| **Component Level** | `Cost Code` | Standardized unit rate of one underlying resource (Material, Labor, Equipment, or Subcontract). |
| **Assembly Level** | `Assembly ID` | A reusable construction work package combining multiple Cost Codes and their usage ratios per output unit. |

### 3. Reference Formula Blueprint (Excel 365 Dynamic Arrays)

The production workbook leverages modern Excel 365 dynamic array functions (`LET`, `FILTER`, `XLOOKUP`, `MAP`, `LAMBDA`, `REDUCE`, `HSTACK`, `VSTACK`) so rows expand automatically without manual formula dragging.

#### A. Cost Library — Total Base Rate (`02_Cost_Library!H2`)
```excel
=LET(
    active_rows, FILTER(A2:G10000, A2:A10000<>""),
    material, CHOOSECOLS(active_rows, 4),
    labor,    CHOOSECOLS(active_rows, 5),
    equip,    CHOOSECOLS(active_rows, 6),
    subcon,   CHOOSECOLS(active_rows, 7),
    material + labor + equip + subcon
)
```

#### B. Assembly Library — Dynamic Component Lookup & Extension (`03_Assembly_Library`)
```excel
/* Component Unit (E2) */
=XLOOKUP(C2:INDEX(C:C,COUNTA(C:C)), '02_Cost_Library'!A2:A10000, '02_Cost_Library'!C2:C10000, "Unknown Code")

/* Component Unit Rate (F2) */
=XLOOKUP(C2:INDEX(C:C,COUNTA(C:C)), '02_Cost_Library'!A2:A10000, '02_Cost_Library'!H2:H10000, 0)

/* Extended Cost (G2) */
=D2:INDEX(D:D,COUNTA(D:D)) * F2#
```

#### C. Tender Mapping — BOQ-to-Assembly Rollup (`05_Tender_Mapping`)
```excel
/* Retrieve Active Client BOQ Rows (A2) */
=FILTER('04_Tender_Import'!A2:C10000, '04_Tender_Import'!A2:A10000<>"")

/* Assembly Description & Coverage Flag (E2) */
=XLOOKUP(D2:INDEX(D:D,COUNTA(D:D)), '03_Assembly_Library'!A2:A10000, '03_Assembly_Library'!B2:B10000, "Waiting for Mapping...", 0)

/* Assembly Base Unit Rate via MAP + SUMIFS (F2) */
=MAP(
    D2:INDEX(D:D,COUNTA(D:D)),
    LAMBDA(assembly_id, SUMIFS('03_Assembly_Library'!G2:G10000, '03_Assembly_Library'!A2:A10000, assembly_id))
)

/* Base Cost Total (G2) */
=C2:INDEX(C:C,COUNTA(C:C)) * F2#
```

#### D. Estimate Engine — Parametric Pricing (`06_Estimate_Engine`)
```excel
/* Pull Item & Base Cost (A2) */
=CHOOSECOLS(FILTER('05_Tender_Mapping'!A2:G10000, '05_Tender_Mapping'!A2:A10000<>""), 1, 7)

/* Sequential Overhead, Risk, Margin & Sell Price (C2) */
=LET(
    base_costs,    B2:INDEX(B:B,COUNTA(B:B)),
    overhead_rate, XLOOKUP("Overhead Rate", '01_Settings'!A2:A100, '01_Settings'!B2:B100, 0),
    risk_rate,     XLOOKUP("Risk Rate",     '01_Settings'!A2:A100, '01_Settings'!B2:B100, 0),
    margin_rate,   XLOOKUP("Margin Rate",   '01_Settings'!A2:A100, '01_Settings'!B2:B100, 0),
    overhead_amt,  base_costs * overhead_rate,
    risk_amt,      base_costs * risk_rate,
    sub_for_margin, base_costs + overhead_amt + risk_amt,
    margin_amt,    sub_for_margin * margin_rate,
    total_sell,    sub_for_margin + margin_amt,
    HSTACK(overhead_amt, risk_amt, margin_amt, total_sell)
)

/* Unit Selling Rate (G2) */
=F2# / FILTER('05_Tender_Mapping'!C2:C10000, '05_Tender_Mapping'!A2:A10000<>"")
```

#### E. Procore Export — Automated Resource Budget Reconstruction (`07_Procore_Export!A2`)
```excel
=LET(
    tender_mapped, FILTER('05_Tender_Mapping'!A2:G10000, ('05_Tender_Mapping'!A2:A10000<>"")*('05_Tender_Mapping'!D2:D10000<>"")),
    item_nos,      CHOOSECOLS(tender_mapped, 1),
    qtys,          CHOOSECOLS(tender_mapped, 3),
    assembly_ids,  CHOOSECOLS(tender_mapped, 4),
    REDUCE(
        {"WBS Code","Cost Code","Category","Original Budget"},
        SEQUENCE(ROWS(tender_mapped)),
        LAMBDA(acc, idx,
            LET(
                current_wbs,         INDEX(item_nos, idx),
                current_qty,         INDEX(qtys, idx),
                current_assembly,    INDEX(assembly_ids, idx),
                assembly_components, FILTER('03_Assembly_Library'!C2:G10000, '03_Assembly_Library'!A2:A10000=current_assembly),
                comp_codes,          CHOOSECOLS(assembly_components, 1),
                comp_factors,        CHOOSECOLS(assembly_components, 2),
                comp_rates,          CHOOSECOLS(assembly_components, 4),
                row_budget, MAP(SEQUENCE(ROWS(assembly_components)), LAMBDA(r_idx,
                    LET(
                        code,       INDEX(comp_codes, r_idx),
                        factor,     INDEX(comp_factors, r_idx),
                        rate,       INDEX(comp_rates, r_idx),
                        sub_budget, current_qty * factor * rate,
                        category,   IFS(
                            XLOOKUP(code,'02_Cost_Library'!A2:A10000,'02_Cost_Library'!D2:D10000,0)>0, "M",
                            XLOOKUP(code,'02_Cost_Library'!A2:A10000,'02_Cost_Library'!E2:E10000,0)>0, "L",
                            XLOOKUP(code,'02_Cost_Library'!A2:A10000,'02_Cost_Library'!F2:F10000,0)>0, "E",
                            TRUE, "S"
                        ),
                        HSTACK(current_wbs, code, category, sub_budget)
                    )
                )),
                VSTACK(acc, row_budget)
            )
        )
    )
)
```

### 4. Best Practices, Compatibility & Data Hygiene Rules

- **Software Requirement:** Requires **Microsoft Excel 365** (or Excel 2021+ with dynamic arrays, `LET`, `LAMBDA`, `HSTACK`, `VSTACK`).
- **Keep Input Tables Contiguous:** Avoid leaving blank rows inside your Cost Library, Assembly Library, or BOQ Import tables so dynamic arrays spill cleanly up to 10,000 rows.
- **One Primary Category per Cost Code:** For accurate `M / L / E / S` budget classification in `07_Procore_Export`, assign each Cost Code to one primary resource column (Material, Labor, Equipment, or Subcontract).
- **Zero-Quantity BOQ Lines:** Review zero-quantity placeholder items before final submission to avoid division-by-zero unit rates.
- **Procore Import Check:** `07_Procore_Export` outputs direct resource budgets using the BOQ item number as the default WBS Code; confirm column headers and Cost Codes match your company's specific Procore budget import template before upload.

| Validation Stage | Key Control Check | Built-In Safeguarding Behavior |
|---|---|---|
| `02_Cost_Library` | Unique Cost Codes & numeric non-negative rates | Prevents duplicate lookups and distorted base rates |
| `03_Assembly_Library` | Valid Cost Code references & compatible usage units | Flags invalid codes immediately as `"Unknown Code"` |
| `05_Tender_Mapping` | 100% BOQ-to-Assembly coverage | Flags unpriced items as `"Waiting for Mapping..."` |
| `06_Estimate_Engine` | Valid Settings % & positive quantities | Isolates Direct Cost, Overhead, Risk, and Margin cleanly |
| `07_Procore_Export` | Direct budget reconciliation | Sum of exploded M/L/E/S lines reconciles to mapped Direct Cost |

</details>

---

## About Theseus Workshop & Complete Construction Workflow Toolkits

**Theseus Workshop** builds lightweight, offline-first Excel decision workbenches for small and mid-sized businesses—giving contractors and managers the analytical power of enterprise software **without recurring subscriptions, steep learning curves, or bloated features you never use.**

Every tool in our catalog is actively maintained, continuously refined based on real user feedback, and designed around one simple standard: **spend a little, solve a recurring high-stakes bottleneck, and walk into every business decision with total clarity.**

- 📥 **Get This Flagship Workbook:** [**Construction Estimating & BOQ Pricing Excel Workbench (One-Time Purchase · 30-Day Guarantee)**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README)
- 🏪 **Browse the Complete Construction & Business Catalog:** [**Visit TheseusWorkshop.com**](https://theseusworkshop.com/?utm_source=github&utm_medium=GitHub%20README)

### Other Plug-and-Play Tools in Our Construction Decision Series

Need to cover other stages of your construction project workflow? Explore our companion toolkits:

- 🎁 **[Construction Monthly CVR & Accruals Excel Template (Free · $0+ PWYW)](https://github.com/HyVoid/construction-cvr-accruals-excel-template)** — *Start here free:* Reconcile certified value, unbilled site accruals, variation risk, and EAC profit forecasts at month-end.
- **[Construction Project Management & Cash Flow Excel](https://github.com/HyVoid/construction-project-management-excel)** — Connect approved budgets, change orders, SOV progress billing, retainage, and rolling project cash flow in one file.
- **[AIA Construction Cost Tracker Excel](https://github.com/HyVoid/aia-construction-cost-tracker-excel)** — Track estimate vs. actual costs throughout delivery using AIA-aligned structures.
- **[Residential BOQ & Budget Tracker Template](https://github.com/HyVoid/residential-boq-template)** — Price residential BOQ takeoffs and monitor actual spending against approved house-build budgets.
- **[Foundation Quantity Takeoff, BBS & BOQ Cost Toolkit](https://github.com/HyVoid/Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit)** — Calculate foundation concrete volumes, formwork, earthwork, Bar Bending Schedules (BBS), and BOQ bid values directly from structural dimensions.
- **[Tunnel Cost Estimator BOQ Excel](https://github.com/HyVoid/tunnel-cost-estimator-boq-excel)** — Estimate drill-and-blast tunnel excavation, support, plant, and labor costs into a structured BOQ.
- **[Industrial Energy TCO Calculator](https://github.com/HyVoid/industrial-energy-tco-calculator)** — Compare industrial energy sources on a true useful-energy lifecycle TCO basis.
- **[DIN 743 Shaft Calculations](https://github.com/HyVoid/DIN-743-Shaft-Calculations)** — Apply DIN 743 engineering calculation standards to mechanical shaft design decisions.

---

## Ongoing Maintenance, Support & Community Updates

This estimating workbench is a core, actively maintained product—we continuously refine formulas, fix edge-case bugs, and expand practical workflow documentation based on contractor feedback.

- **Workflow & Estimating Questions:** [Ask about BOQ inputs, assembly build-ups, labor rates, or bid outputs](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
- **Feature Ideas & Trade Requests:** [Suggest a new estimating workflow, trade assembly, or dashboard view](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Report a Bug or Edge Case:** [Open a technical bug report](https://github.com/HyVoid/construction-estimating/issues/new?template=bug-report.yml)
- **Changelog & Product Updates:** [Follow maintenance notes and version improvements](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)

*Privacy reminder: When posting questions or bug reports, please use anonymized quantities and rates—never upload live client BOQs, subcontractor quotes, or confidential tender data.*

## License

The documentation, interactive web calculator, and open formula blueprint in this repository are licensed under the **Apache License 2.0**. See the [LICENSE](LICENSE) file for details.
