[ 🌐 عربي ](README.ar.md) | [ 🇩🇪 Deutsch ](README.de.md) | [ 🇫🇷 Français ](README.fr.md) | [ 🇳🇱 Nederlands ](README.nl.md) | [ 🇪🇸 Español ](README.sp.md) | [ 🇬🇧 English ](README.md)

# Free Construction Estimating & BOQ Pricing Excel Template (+ Online Cost Calculator) — Automated Bid Sheet, Assembly Factory & Margin Analyzer

<p align="center">
  <img width="1425" height="790" alt="Construction Estimating Excel Template and Free Online BOQ Pricing Calculator Dashboard with Unit Cost Library and Profit Margin Analyzer" title="Construction Estimating & BOQ Pricing Excel Workbench Dashboard" src="https://github.com/user-attachments/assets/ae9b71b7-b444-4cc5-8caa-1b92d94af7f2" />
</p>

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
![Core Excel Workbench: Free PWYW](https://img.shields.io/badge/Core%20Excel%20(8%20Tabs)-Free%20(%240%2B%20PWYW)-217346.svg)
![Pro Bidding Suite: Optional One-Time](https://img.shields.io/badge/Pro%20Suite%20(13%20Tabs)-Optional%20One--Time%20Upgrade-1E3A8A.svg)
![Interactive Demo: Free Web Calculator](https://img.shields.io/badge/Web%20Calculator-Free%20Browser%20Sandbox-0284C7.svg)
![Data Privacy: 100% Offline Local Excel](https://img.shields.io/badge/Privacy-100%25%20Local%20Offline%20File-0F766E.svg)

**Turn any raw client Bill of Quantities (BOQ) into a defensible, profit-protected construction bid in minutes — and turn every tender you price into a reusable company asset, without writing Excel formulas or paying USD 300+/month for bloated estimating software.**

Built for **small-to-midsize contractors, growing estimators, and trade subcontractors** who want Tier-1 commercial estimating discipline in a simple, plug-and-play Excel file. Instead of treating every bid like a disposable scratchpad, this workbook gives your team a lightweight **Assembly Factory**: organize your material, labor, equipment, and subcontractor rates once, map inconsistent client BOQ formats automatically, separate overhead and risk from real profit, and export clean WBS project budgets ready for site control or Procore import.

> ### Start in 60 Seconds — Choose the Setup That Fits Your Workflow
>
> * 📥 **Get the Offline Excel Workbench (Free Core or Optional Pro — Same Page):** [**Download on Theseus Workshop**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README)
>   * **Core Workbench (8 Tabs · Free / USD 0+ Pay What You Want):** Everything you need to price real client BOQs accurately, build your permanent Cost & Assembly Library, protect your margin, and export Procore-ready WBS budgets—**100% unrestricted and actively maintained.**
>   * **Pro Commercial Bidding Suite (13 Tabs · Optional One-Time Upgrade):** Includes the full 8-tab Core plus 5 ready-to-use convenience modules for live bidding—*Burdened Labor & Waste Builder, Subcontractor Bid Leveling, Client Negotiation & Inflation Simulator, Print-Ready Client PDF Proposal Generator, and Pre-Bid Cash Flow Check.*
> * 🌐 **Test the Pricing Logic in Your Browser First (Free · No Signup · Zero Download):** [**Launch the Free Online BOQ Cost Calculator**](https://hyvoid.github.io/construction-estimating/) — explore how assembly-based estimating works right now.

---

## The Missing Layer in Construction Estimating: Why You Need an "Assembly Factory" (Not Another Bid Sheet)

Most contractors think they need a prettier spreadsheet. In reality, estimating breaks down because of two structural laws of construction bidding:

> **Law 1 (The Language Gap):** Clients request bids in the language of *Finished Scope* (e.g., square meters of slab), but your company pays bills in the language of *Underlying Resources* (cubic meters of concrete, rebar tonnage, crew hours, pump rentals). Profit silently disappears in the gap between those two languages.
>
> **Law 2 (The Shifting BOQ Problem):** No two clients format a tender the same way. Client A calls it *"Excavation"*, *"Concrete"*, and *"Services"*; Client B calls the exact same work *"Earthworks"*, *"Structural"*, and *"MEP"*.

Even if you already keep a price list of supplier quotes (`Cost Library`), **a raw price list cannot speak directly to a messy client BOQ.** Without a standardized translation layer—an **Assembly Factory**—every new tender forces your team back into manual archaeology: digging through old project folders, copying fragile formulas, and hoping nobody missed a row. Worse, the moment the tender is submitted, all that estimating knowledge sits dead in an archive folder instead of compounding into a reusable company asset.

Here are the four beginner blind spots that informal spreadsheets hide—and how an Assembly-Driven Workbench fixes each one automatically:

| Beginner Blind Spot (What Usually Happens) | The Underlying Industry Reality | How This Workbench Solves It Automatically |
|---|---|---|
| **1. Quoting "gut-feel" lump-sum unit rates** | A single flat price per $\text{m}^2$ hides whether concrete, crew hours, equipment, or subcontracts are eating your margin when market prices shift. | **Resource-Based Assembly Factory:** Breaks every work activity into transparent Material, Labor, Equipment, and Subcontract cost drivers linked to one master Cost Library. |
| **2. Treating every tender as a disposable scratchpad** | Small teams burn 60%–80% of bid prep time rebuilding sheets for different client BOQ layouts (*Excavation vs. Earthworks*)—so Bid #50 takes just as long as Bid #1. | **Decoupled BOQ Mapping & Compounding Asset:** Keep client numbering untouched while mapping rows to reusable internal `Assembly ID`s. Every bid grows your permanent corporate library. |
| **3. Mixing overhead, risk, and profit into one flat markup** | Slapping a generic "15% on top" mixes site supervision and contingency with net profit—making a bid look healthy on paper while bleeding cash on site. | **Parametric Margin & Risk Engine:** Separates Direct Cost, Site Overhead, Risk Contingency, and Target Margin into centralized, adjustable controls. |
| **4. Winning the bid, then losing cost control on site** | Client tender rates are composite selling prices, not job-site budgets—and lack standard Cost Codes or WBS structures required for execution systems like Procore. | **Automated WBS Budget Decomposition:** Strips out commercial markups and explodes mapped BOQ items back into clean `WBS / Cost Code / M-L-E-S` field budgets ready for site control or Procore import. |

---

## See the Industry Logic in Action: Pricing a $1,000\text{ m}^2$ Concrete Slab

You do not need a quantity surveying degree—or years of trial and error—to price like a seasoned commercial estimator. Walk through this real-world example to see the exact difference between **guessing a rate** and **engineering a confident, profitable bid**.

**The Client Request:** Your client sends a BOQ containing Item `1.1` — *150 mm Reinforced Concrete Slab*, Quantity: $1,000\text{ m}^2$.
Your company commercial settings are: **Overhead = 10%**, **Risk Contingency = 5%**, **Target Margin Markup = 12%**.

### Step A: Build the Transparent Direct Cost (Assembly Level)

Instead of guessing "around USD 90 per square meter," your `SLAB-001` assembly automatically pulls five standardized resource rates from your local Cost Library:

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
| **Break-Even Subtotal** | Direct + Overhead + Risk | **USD 81,535.00** | **USD 81.54** | **Your hard walk-away floor (zero profit)** |
| **4. Commercial Margin (12%)** | $81,535 \times 12\%$ | USD 9,784.20 | USD 9.78 | Planned net profit on this line item |
| **Final Tender Selling Price** | Subtotal + Margin | **USD 91,319.20** | **USD 91.32** | **What you submit on the client BOQ** |

### Why This Changes How You Bid Forever

In less than a minute, you walk into every client conversation with three executive-level insights that manual spreadsheets never show:

1. **Unshakeable Negotiation Confidence:** If a client pushes for a discount, you know immediately that anything below **USD 81.54 / $\text{m}^2$** pays money out of your own pocket.
2. **Smarter Supplier Leverage:** Concrete and formwork represent **57%** of your direct cost—so negotiating just 5% off those two supplier quotes drops straight to your bottom line.
3. **Instant Field Handover (Procore-Ready Structure):** The moment you win the job, the workbook already has your **USD 70,900** direct resource budget cleanly separated into standardized Material, Labor, and Equipment codes.

---

## Plug-and-Play Workflow: From Raw Client BOQ to Bid Submission in 4 Steps

You do not need to be an Excel wizard to operate like a Tier-1 estimating department. Every dynamic lookup, auto-rollup, and budget split is already wired inside the workbook—**no formulas to write, no cells to drag down, no broken links to debug.**

1. **Set Your Commercial Rules (`01_Settings`):** Enter your Overhead %, Risk %, and Target Margin %. Need to sharpen your pencil to win a competitive tender? Change one cell and watch the entire bid recalculate instantly.
2. **Paste Any Client's BOQ (`04_Tender_Import`):** Copy and paste four standard columns straight from the client's spreadsheet: *Item Number, Description, Quantity,* and *Unit*. Your client's original BOQ numbering stays 100% intact—regardless of how they label trades or phases.
3. **Assign Standardized Assemblies (`05_Tender_Mapping`):** Pick the matching internal `Assembly ID` for each BOQ row. Unmapped items are automatically flagged as `"Waiting for Mapping..."` so nothing accidentally slips through unpriced. Whenever you price a new scope, save it once to `03_Assembly_Library` and reuse it forever.
4. **Review Dashboard & Export Field Budgets (`08_Tender_Dashboard` & `07_Procore_Export`):** Audit your total bid value, gross margin, and material/labor/equipment mix on a clean executive summary—then export the standardized WBS resource budget as soon as you win the job.

---

## Two Ways to Use This Workbench: Free Core vs. Optional Pro Suite

Our mission at **Theseus Workshop** is simple: **turn enterprise-grade industry architecture into practical, everyday tools that anyone can use—without gatekeeping core commercial decisions behind expensive subscriptions.**

That is why **the complete 8-tab Estimating Core is 100% free (Pay What You Want)**—not a locked demo, not a trial, and never stripped of essential formulas. You can download it for `USD 0` and run your entire BOQ estimating, Assembly Library, and WBS budgeting workflow with confidence.

If you bid frequently and want extra built-in convenience for live commercial battles—like leveling messy subcontractor quotes, handling last-minute client discount requests, or formatting clean client-facing proposals—you can optionally pick the **Pro Commercial Bidding Suite** on the exact same download page.

### What the Optional Pro Suite Adds (Tabs `09`–`13` · Built for Live Bidding Convenience)

* **`09_Burdened_Rate_Builder` (True Labor, Equipment & Waste Calculator):** Automatically calculates fully burdened crew hourly rates (payroll taxes, insurance, small tools, productivity factors) and material waste allowances—feeding clean, realistic unit rates straight into your Cost Library.
* **`10_Subcon_Bid_Leveling` (Apples-to-Apples Subcontractor Comparison):** Compare up to 5 subcontractor quotes side by side, automatically plug missing scope exclusions (`Excluded` items) so you never fall for a "cheap" quote with hidden gaps, and flag abnormally low bids before locking your price.
* **`11_Negotiation_Simulator` (Discount & Material Inflation Sandbox):** Test 3 bid strategies side by side (Aggressive / Standard / Conservative), reverse-engineer how much profit remains when a client demands a fixed target price, and stress-test your margin against $+5\%$ to $+15\%$ material price spikes.
* **`12_Client_Proposal_PDF` (Client-Ready Formal Proposal Generator):** Automatically pulls only client-safe BOQ quantities and selling rates—100% hiding your internal costs and margins—into a clean, print-ready PDF bid schedule with customizable standard commercial terms & exclusions.
* **`13_Bid_Health_&_Cash_Check` (Pre-Bid Cash Flow & Risk Scorecard):** Enter 5 simple contract terms (duration, advance %, payment cycle, retainage %, supplier terms) to estimate the **peak working capital** required before signing, plus a 10-point automated pre-bid risk checklist.

### Side-by-Side Comparison: Pick What Fits You Today

| Feature & Workflow Need | Free Online Web Calculator | **Core Excel Workbench (Free · USD 0+ PWYW)** | **Pro Commercial Suite (Optional One-Time Upgrade)** | Enterprise Estimating SaaS (USD 300+/mo) |
|---|---|---|---|---|
| **Best Used For** | 60-second logic preview & quick checks | **Complete estimating, Assembly Factory & WBS budgeting (100% functional)** | **Contractors who want turnkey sub-leveling, negotiation & PDF proposals** | Large Tier-1 firms with dedicated estimating teams |
| **Full 8-Tab Estimating Core (`01`–`08`)** | Preview only | **Included (Unrestricted)** | **Included (Unrestricted)** | Yes (steep learning curve) |
| **Permanent Local Cost & Assembly Library** | Session only | **Included (`.xlsx` company asset)** | **Included (`.xlsx` company asset)** | Cloud subscription required |
| **Executive Margin Dashboard & Procore WBS Export** | Summary only | **Included** | **Included** | Often requires paid add-on |
| **True Burdened Labor & Waste Rate Builder (`09`)** | — | Manual rate entry | **Automated Builder Included** | Complex setup |
| **5-Vendor Subcontractor Bid Leveling (`10`)** | — | — | **Automated Plug-Number Matrix** | Separate module |
| **Client Discount & Inflation Stress-Tester (`11`)** | — | Manual sensitivity in `01_Settings` | **3-Scenario & Reverse-Price Sandbox** | Limited |
| **Zero-Leak Print-Ready Client PDF Proposal (`12`)** | — | Manual formatting | **1-Click Print-Ready Schedule + T&Cs** | Yes |
| **Pre-Bid Peak Cash Flow & Risk Scorecard (`13`)** | — | — | **Automated Working Capital & 10-Point Check** | Separate ERP |
| **Data Privacy & Ongoing Maintenance** | Browser local | **100% Offline · Actively Maintained** | **100% Offline · Actively Maintained** | Stored on vendor servers |
| **Pricing** | **Free** | **Free (USD 0+ Pay What You Want)** | **Affordable One-Time Purchase (No Subscriptions)** | USD 3,000–10,000+ / year |

> 👉 **Both versions live on the same page — choose freely with zero pressure:**
> [**Get the Free Core Workbench (USD 0+ PWYW) or Explore the Optional Pro Suite on Theseus Workshop**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README) *(Instant `.xlsx` download · Pure Excel 365 with zero VBA macros · 100% local offline files)*
>
> 🌐 **Just want to explore the logic first?** [**Try the Free Browser Cost Calculator**](https://hyvoid.github.io/construction-estimating/)

---

## The Honest Boundary: What Excel Solves Better vs. Where to Draw the Line

We will never tell you that a single Excel file replaces a full construction ERP. Great tools earn trust by being brutally clear about their exact boundaries. Before you adopt this workbench, review where Excel shines—and where you should rely on team discipline or dedicated enterprise software instead:

| Operational Challenge | Realistic Classification | What This Means for Your Workflow |
|---|---|---|
| **Rapid Assembly Creation & Reusable Rate Library** | ✅ **Excel Solves Directly** | Turn raw supplier/labor prices into modular, reusable work packages in seconds—with zero software lock-in. |
| **Mapping Inconsistent Client BOQs & Auto-Pricing** | ✅ **Excel Solves Directly** | Paste any client's BOQ layout, map to internal `Assembly ID`s, and calculate Direct Cost, Overhead, Risk, and Margin automatically. |
| **Standardizing Cost Codes & Procore-Ready WBS Exports** | ✅ **Excel Solves Directly** | Lay clean WBS and `M / L / E / S` budget data foundations today so future Procore or job-cost imports work smoothly. |
| **Accumulating Historical Estimating Assets** | ✅ **Excel Solves Directly** | Save every new Assembly and updated unit rate inside one master workbook so company estimating knowledge compounds over time. |
| **Estimator Discipline & Internal Bid Sign-Off** | 🧭 **Management Process** | A workbook gives consistent math, but your team still needs clear rules on who updates master rates and who signs off final margins. |
| **Live Two-Way Procore API Sync & Real-Time Multi-User Co-Editing** | 🚫 **Outside Excel's Scope** | If you run a 30+ person estimating department needing simultaneous cloud editing and live bidirectional ERP sync, invest in enterprise SaaS. |

*Summary of Fit:* This workbench is built specifically for **post-takeoff commercial estimating and asset standardization**. You bring your quantities from drawings or BIM takeoff; the workbook turns them into repeatable assemblies, profit-protected bids, and structured field budgets—without forcing a growing business to pay enterprise software taxes before it actually needs them.

### Who Gets Day-1 Value From This Toolkit

* **Small & Mid-Sized General Contractors:** Cut tender turnaround from days to hours and stop losing pricing know-how when estimators change jobs.
* **Junior Estimators & First-Time Bidders:** Avoid career-limiting formula errors and immediately present clean, audit-ready cost breakdowns that earn instant trust from bosses, partners, and clients.
* **Specialty Trade Subcontractors (Concrete, MEP, Drywall, Civil):** Build repeatable trade assemblies once so quoting recurring scopes takes 15 minutes instead of an entire evening.
* **Quantity Surveyors & Freelance Estimators:** Map inconsistent client BOQ formats to a clean internal rate library, run rapid margin checks, and keep everything inside a portable offline `.xlsx` file.
* **Preconstruction & Site Controls Teams:** Eliminate painful post-award rework by converting winning tender rates directly into structured WBS cost codes and `M / L / E / S` field budgets.

---

## 3 Expensive Estimating Traps (Even Experienced Bidders Miss These)

Knowing these three classic pitfalls is the fastest way to level up from "filling out a price sheet" to truly managing project profitability.

### Trap 1: Reusing a Historical Composite Rate Without Checking Its Components
* **The Mistake:** Seeing *"Concrete Slab — USD 70.90 / $\text{m}^2$"* from last year's project and copying it straight into a new tender.
* **The Hidden Risk:** A composite rate hides five separate cost drivers (slab thickness, rebar density, formwork complexity, crew productivity, pumping). If the new job has heavier steel or tighter site access, copying the old lump sum silently wipes out your margin.
* **How This Tool Protects You:** Rates live inside transparent **Assemblies**, letting you verify or tweak any usage factor in seconds while keeping your master unit cost library updated in one place.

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

### Trap 2: Applying Profit Margin to Direct Cost Only (Ignoring Overhead & Risk Base)
* **The Mistake:** Taking Direct Cost (USD 70,900) and adding Overhead (10%), Risk (5%), and Margin (12%) all on the exact same base ($70,900 \times 27\% = 19,143$), giving **USD 90,043**.
* **The Hidden Risk:** Overhead and risk are real costs that consume your working capital and management capacity. Under sequential commercial pricing, your target margin should be earned on the full cost base (Direct + Overhead + Risk = USD 81,535), giving **USD 91,319.20**. On a single line item, that gap is **USD 1,276** left on the table; across a USD 1M project, that quiet formula error costs over **USD 18,000** in lost profit.
* **How This Tool Protects You:** `06_Estimate_Engine` layers Direct Cost, Overhead, Risk, and Margin cleanly in sequence—all controlled from `01_Settings`.

<details>
<summary>View Calculation Logic — Sequential Commercial Pricing</summary>

$$\text{Sell Price} = \text{Direct Cost} \times (1 + \text{Overhead Rate} + \text{Risk Rate}) \times (1 + \text{Margin Rate})$$

```excel
Overhead Amount        = Base Cost Total * Overhead Rate
Risk Allowance         = Base Cost Total * Risk Rate
Subtotal Before Margin = Base Cost Total + Overhead Amount + Risk Allowance
Margin Amount          = Subtotal Before Margin * Margin Rate
Final Sell Price       = Subtotal Before Margin + Margin Amount
```

*Note:* This sequential model applies the configured margin rate as a markup on the pre-margin subtotal (not as a divisor on final revenue), keeping commercial sensitivity adjustments intuitive and auditable.

</details>

### Trap 3: Handing the Tender Selling Price to the Site Team as a Project Budget
* **The Mistake:** Sending the final composite selling rate (USD 91.32 / $\text{m}^2$) straight into job-cost tracking after winning the bid.
* **The Hidden Risk:** First, giving site teams the selling price hides your company's profit buffer inside their spending budget. Second, a composite slab rate cannot tell you whether a cost overrun came from wasted concrete or low crew productivity.
* **How This Tool Protects You:** `07_Procore_Export` automatically strips away commercial markups and explodes every mapped BOQ assembly back into **Direct Resource Budgets** classified by Material (`M`), Labor (`L`), Equipment (`E`), and Subcontract (`S`).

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

## Technical Architecture & Open Formula Blueprint

<details>
<summary><strong>Click to expand:</strong> Core 8-Tab Workbook Architecture, Data Flow, Excel 365 Formulas & Data Validation Rules (For Technical Reviewers & Excel Practitioners)</summary>

### 1. Core Workbook Architecture & Controlled Data Flow

The Core Workbench separates master cost data, reusable estimating logic, project-specific BOQ inputs, pricing rules, and executive outputs across 8 structured tabs (with optional Pro modules `09`–`13` plugging directly into the same clean data model):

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

The workbook leverages modern Excel 365 dynamic array functions (`LET`, `FILTER`, `XLOOKUP`, `MAP`, `LAMBDA`, `REDUCE`, `HSTACK`, `VSTACK`) so rows expand automatically without manual formula dragging or VBA macros.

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

* **Software Requirement:** Requires **Microsoft Excel 365** (or Excel 2021+ with dynamic arrays, `LET`, `LAMBDA`, `HSTACK`, `VSTACK`).
* **Keep Input Tables Contiguous:** Avoid leaving blank rows inside your Cost Library, Assembly Library, or BOQ Import tables so dynamic arrays spill cleanly up to 10,000 rows.
* **One Primary Category per Cost Code:** For accurate `M / L / E / S` budget classification in `07_Procore_Export`, assign each Cost Code to one primary resource column (Material, Labor, Equipment, or Subcontract).
* **Zero-Quantity BOQ Lines:** Review zero-quantity placeholder items before final submission to avoid division-by-zero unit rates.
* **Procore Import Check:** `07_Procore_Export` outputs direct resource budgets using the BOQ item number as the default WBS Code; confirm column headers and Cost Codes match your company's specific Procore budget import template before upload.

| Validation Stage | Key Control Check | Built-In Safeguarding Behavior |
|---|---|---|
| `02_Cost_Library` | Unique Cost Codes & numeric non-negative rates | Prevents duplicate lookups and distorted base rates |
| `03_Assembly_Library` | Valid Cost Code references & compatible usage units | Flags invalid codes immediately as `"Unknown Code"` |
| `05_Tender_Mapping` | 100% BOQ-to-Assembly coverage | Flags unpriced items as `"Waiting for Mapping..."` |
| `06_Estimate_Engine` | Valid Settings % & positive quantities | Isolates Direct Cost, Overhead, Risk, and Margin cleanly |
| `07_Procore_Export` | Direct budget reconciliation | Sum of exploded M/L/E/S lines reconciles to mapped Direct Cost |

</details>

---

## About Theseus Workshop — Enterprise-Grade Business Logic. Zero-Bloat Excel Workbenches.

**Theseus Workshop** turns expert-level commercial and operational architecture into simple, affordable, ready-to-use Excel workbenches for small and mid-sized businesses.

We believe growing teams should never have to pay for bloated enterprise software—or spend months configuring complex systems—just to make clear, confident business decisions. Our catalog spans plug-and-play workflow toolkits across **Construction, Supply Chain, Cash Flow Management, Lean Production, and Compliance Decisions**, all built around one promise: **achieve professional-grade results with minimal cost, zero subscriptions, and total local data ownership.**

* 📥 **Start Free or Upgrade Anytime (Same Page):** [**Download the Construction Estimating & BOQ Pricing Excel Workbench (Free Core / Optional Pro)**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README)
* 🏪 **Explore All Business Workflow Toolkits (Construction · Supply Chain · Cash Flow · Lean · Compliance):** [**Visit TheseusWorkshop.com**](https://theseusworkshop.com/?utm_source=github&utm_medium=GitHub%20README)

### Companion Tools in Our Construction Decision Series

Ready to connect estimating to the rest of your project lifecycle? Explore our other ready-to-use construction workbooks:

* 🎁 [**Construction Monthly CVR & Accruals Excel Template (Free · PWYW)**](https://github.com/HyVoid/construction-cvr-accruals-excel-template) — Reconcile certified value, unbilled site accruals, variation risk, and EAC profit forecasts at month-end.
* [**Construction Project Management & Cash Flow Excel**](https://github.com/HyVoid/construction-project-management-excel) — Connect approved budgets, change orders, SOV progress billing, retainage, and rolling project cash flow in one file.
* [**AIA Construction Cost Tracker Excel**](https://github.com/HyVoid/aia-construction-cost-tracker-excel) — Track estimate vs. actual costs throughout delivery using AIA-aligned structures.
* [**Residential BOQ & Budget Tracker Template**](https://github.com/HyVoid/residential-boq-template) — Price residential BOQ takeoffs and monitor actual spending against approved house-build budgets.
* [**Foundation Quantity Takeoff, BBS & BOQ Cost Toolkit**](https://github.com/HyVoid/Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit) — Calculate foundation concrete volumes, formwork, earthwork, Bar Bending Schedules (BBS), and BOQ bid values directly from structural dimensions.
* [**Tunnel Cost Estimator BOQ Excel**](https://github.com/HyVoid/tunnel-cost-estimator-boq-excel) — Estimate drill-and-blast tunnel excavation, support, plant, and labor costs into a structured BOQ.
* [**Industrial Energy TCO Calculator**](https://github.com/HyVoid/industrial-energy-tco-calculator) — Compare industrial energy sources on a true useful-energy lifecycle TCO basis.
* [**DIN 743 Shaft Calculations**](https://github.com/HyVoid/DIN-743-Shaft-Calculations) — Apply DIN 743 engineering calculation standards to mechanical shaft design decisions.

---

## Ongoing Maintenance, Support & Community Updates

Both the Free Core Workbench and the Optional Pro Suite are actively maintained—we continuously refine formulas, fix edge-case bugs, and expand practical estimating guides based on contractor feedback.

* **Workflow & Estimating Questions:** [Ask about BOQ inputs, assembly build-ups, labor rates, or bid outputs](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
* **Feature Ideas & Trade Requests:** [Suggest a new estimating workflow, trade assembly, or dashboard view](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
* **Report a Bug or Edge Case:** [Open a technical bug report](https://github.com/HyVoid/construction-estimating/issues/new?template=bug-report.yml)
* **Changelog & Product Updates:** [Follow maintenance notes and version improvements](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)

*Privacy reminder: When posting questions or bug reports, please use anonymized quantities and rates—never upload live client BOQs, subcontractor quotes, or confidential tender data.*

## License

The documentation, interactive web calculator, and open formula blueprint in this repository are licensed under the **Apache License 2.0**. See the [LICENSE](LICENSE) file for details.
