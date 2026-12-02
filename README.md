

# Construction Estimating & BOQ Pricing Excel Template (+ Online Cost Calculator) — Automated Bid Sheet, Assembly Factory & Margin Analyzer

<p align="center">
  <img width="1425" height="790" alt="Construction Estimating Excel Template and Free Online BOQ Pricing Calculator Dashboard with Unit Cost Library and Profit Margin Analyzer" title="Construction Estimating & BOQ Pricing Excel Workbench Dashboard" src="https://github.com/user-attachments/assets/ae9b71b7-b444-4cc5-8caa-1b92d94af7f2" />
</p>

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
![Core Excel Workbench: Free PWYW](https://img.shields.io/badge/Core%20Excel%20(8%20Tabs)-Free%20(USD%200%2B%20PWYW)-217346.svg)
![Pro Edition: Optional One-Time](https://img.shields.io/badge/Pro%20Edition%20(13%20Tabs)-Optional%20One--Time-1E3A8A.svg)
![Interactive Demo: Free Web Calculator](https://img.shields.io/badge/Web%20Calculator-Free%20Browser%20Sandbox-0284C7.svg)
![Data Privacy: 100% Offline Local Excel](https://img.shields.io/badge/Privacy-100%25%20Local%20Offline%20File-0F766E.svg)

**A clean, reusable Excel workbench for turning any client Bill of Quantities (BOQ) into a structured construction estimate, a reusable unit-rate library, and a WBS-ready field budget—without writing formulas from scratch or adopting complex enterprise estimating software.**

Designed for **small-to-midsize contractors, junior estimators, and trade subcontractors** who want reliable, standard estimating logic in an everyday offline Excel file. Organize your material, labor, equipment, and subcontractor rates once, map inconsistent client BOQ layouts to reusable work assemblies, keep overhead and risk separate from profit margin, and export clean WBS resource budgets ready for site cost tracking or Procore import.

> ### How to Get the Free Workbook (Choose Whichever Is Most Convenient)
>
> * 📥 **Direct Download on Our Store (Recommended · Instant Access):** [**Get the Workbook on Theseus Workshop**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README)
>   * **Core Workbench (8 Tabs · Free / USD 0+ Pay What You Want):** The complete, unrestricted estimating engine covering Cost Library, Assembly Factory, BOQ Mapping, Margin Calculation, Dashboard, and Procore-ready WBS Export. Entering `0` is completely welcome.
>   * **Optional Pro Edition (13 Tabs · One-Time Purchase):** Available on the exact same page if you prefer 5 additional pre-built helper sheets (*Burdened Labor & Waste Builder, Subcontractor Bid Leveling, Negotiation Simulator, Print-Ready Client Proposal, and Pre-Bid Cash Flow Check*).<img width="1920" height="890" alt="image" src="https://github.com/user-attachments/assets/26fb9082-956b-4e15-a881-ba4c5859b51d" /><img width="1920" height="890" alt="image" src="https://github.com/user-attachments/assets/d619fc1d-7153-4998-8185-e1e4fa262d7c" />


> * 💬 **Not Convenient to Download Through the Store? Get a Free Google Sheet Download Link Within 24 Hours:**  
>   This is a genuinely free tool—not a read-only preview. If using the store checkout isn't convenient for you, simply leave your **email address** and **this repository name (`construction-estimating`)** in [**GitHub Discussions**](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions), and we will send you a **free Google Sheet download link within 24 hours**. *(Privacy tip: feel free to format your email as `name [at] domain.com` in public threads.)*
> * 🌐 **Test the Pricing Logic Online First (No Signup · Browser Sandbox):** [**Open the Free Online BOQ Cost Calculator**](https://hyvoid.github.io/construction-estimating/) — walk through how assembly-based estimating works directly in your browser.

---

## Why This Tool Exists: The Missing "Assembly Factory" Layer

When teams struggle with construction estimating in spreadsheets, it is rarely because they lack Excel skills. Usually, it comes down to two practical realities of the industry:

> **Industry Reality 1 (The Language Gap):** Clients ask for prices in the language of *Finished Scope* (for example, square meters of concrete slab), while contractors buy in the language of *Underlying Resources* (cubic meters of concrete, rebar tonnage, crew hours, pump rentals). Margin errors usually happen in the translation between these two layers.
>
> **Industry Reality 2 (Inconsistent Client BOQs):** Every client structures a tender differently. Client A calls the trades *"Excavation"*, *"Concrete"*, and *"Services"*; Client B calls the exact same scope *"Earthworks"*, *"Structural"*, and *"MEP"*.

Even if a contractor already keeps a list of supplier prices (`Cost Library`), **a flat price list cannot directly price a changing client BOQ.** Without a standardized translation layer—an **Assembly Factory**—each new tender requires digging through old folders, copying fragile formulas, and rebuilding sheets from scratch. Once the bid is submitted, that estimating work sits idle in an archive instead of carrying forward to the next project.

Here are four common blind spots in informal estimating spreadsheets—and how an assembly-based structure addresses each one cleanly:

| Common Blind Spot | The Underlying Industry Reality | How This Workbench Handles It |
|---|---|---|
| **1. Estimating with flat lump-sum unit rates** | A single price per $\text{m}^2$ hides which underlying resource (concrete, labor hours, equipment, or subcontract) actually shifts when supplier quotes change. | **Resource-Based Assembly Factory:** Breaks each work item into clear Material, Labor, Equipment, and Subcontract components linked to one master Cost Library. |
| **2. Treating every tender as a one-off spreadsheet** | Rebuilding sheets for different client BOQ layouts (*Excavation vs. Earthworks*) consumes a large share of bid prep time and prevents past work from accumulating. | **Decoupled BOQ Mapping:** Keeps client numbering untouched while mapping rows to reusable internal `Assembly ID`s, so your library grows with every bid. |
| **3. Blending overhead, risk, and profit into one markup** | Applying a single flat percentage makes it difficult to tell where break-even cost ends and actual planned profit begins. | **Parametric Pricing Engine:** Separates Direct Cost, Site Overhead, Risk Contingency, and Target Margin into centralized, adjustable settings. |
| **4. Using tender selling prices as job-site budgets** | Client tender rates are composite selling prices rather than resource budgets, and rarely align with WBS or Cost Code structures needed for execution tools like Procore. | **Automated WBS Budget Decomposition:** Strips out commercial markups and expands mapped BOQ items back into direct `WBS / Cost Code / M-L-E-S` field budgets. |

---

## Walkthrough Example: Pricing a $1,000\text{ m}^2$ Concrete Slab

You do not need formal quantity surveying training to apply structured commercial pricing. This straightforward example shows how the workbook moves from raw resource rates to a tender selling rate and a clean field budget.

**Sample BOQ Line:** Item `1.1` — *150 mm Reinforced Concrete Slab*, Quantity: $1,000\text{ m}^2$.  
**Sample Settings (`01_Settings`):** **Overhead = 10%**, **Risk Contingency = 5%**, **Target Margin Markup = 12%**.

### Step A: Build the Direct Cost (Assembly Level)

Instead of estimating a rough lump sum per square meter, assembly `SLAB-001` pulls five standardized resource rates from `02_Cost_Library`:

| Cost Component | Resource Usage (per $\text{m}^2$) | Unit Rate | Direct Cost (per $\text{m}^2$) | Total Project Direct Budget ($1,000\text{ m}^2$) |
|---|---:|---:|---:|---:|
| Concrete (Material) | $0.15\text{ m}^3$ | USD 150.00 / $\text{m}^3$ | USD 22.50 | USD 22,500.00 |
| Reinforcement Steel (Material) | $0.012\text{ t}$ | USD 1,200.00 / t | USD 14.40 | USD 14,400.00 |
| Formwork (Material / System) | $1.00\text{ m}^2$ | USD 18.00 / $\text{m}^2$ | USD 18.00 | USD 18,000.00 |
| Crew Labor (Labor) | $0.35\text{ hr}$ | USD 35.00 / hr | USD 12.25 | USD 12,250.00 |
| Concrete Pumping (Equipment/Sub) | $0.15\text{ m}^3$ | USD 25.00 / $\text{m}^3$ | USD 3.75 | USD 3,750.00 |
| **Assembly Base Direct Cost** | | | **USD 70.90 / $\text{m}^2$** | **USD 70,900.00** |

### Step B: Separate Indirect Costs, Risk & Margin (Commercial Level)

Next, `06_Estimate_Engine` applies your commercial parameters cleanly in sequence:

| Pricing Layer | Formula Logic | Project Total | Per $\text{m}^2$ Equivalent | Practical Meaning |
|---|---|---:|---:|---|
| **1. Direct Construction Cost** | $1,000 \times 70.90$ | USD 70,900.00 | USD 70.90 | Hard job-site cost to build the slab |
| **2. Site & Company Overhead (10%)** | $70,900 \times 10\%$ | USD 7,090.00 | USD 7.09 | Supervision, insurance, and office support |
| **3. Risk Contingency (5%)** | $70,900 \times 5\%$ | USD 3,545.00 | USD 3.55 | Allowance for waste, weather, or rate shifts |
| **Break-Even Subtotal** | Direct + Overhead + Risk | **USD 81,535.00** | **USD 81.54** | **Break-even floor (zero profit)** |
| **4. Commercial Margin (12%)** | $81,535 \times 12\%$ | USD 9,784.20 | USD 9.78 | Planned profit on this line item |
| **Final Tender Selling Price** | Subtotal + Margin | **USD 91,319.20** | **USD 91.32** | **Selling rate submitted on the client BOQ** |

### Three Practical Takeaways From One Calculation

1. **Clear Floor for Discussions:** If a client asks for a price revision, you immediately know that anything below **USD 81.54 / $\text{m}^2$** falls below break-even.
2. **Focused Purchasing Effort:** Concrete and formwork account for **57%** of direct cost, showing clearly where updated supplier quotes have the largest effect.
3. **Clean Handover After Award:** If you win the job, your **USD 70,900** direct budget is already structured by Material, Labor, and Equipment codes—ready for site tracking or Procore import.

---

## Day-to-Day Workflow: From Client BOQ to Bid Summary in 4 Steps

Every lookup, rollup, and budget split is already wired with dynamic Excel formulas, so you do not need to write formulas or drag cells down as your BOQ grows.

1. **Set Your Commercial Rules (`01_Settings`):** Enter your Overhead %, Risk %, and Target Margin %. Adjusting a percentage updates the entire estimate automatically.
2. **Paste the Client's BOQ (`04_Tender_Import`):** Paste four standard columns from the client file: *Item Number, Description, Quantity,* and *Unit*. Client item numbering stays untouched.
3. **Map to Standardized Assemblies (`05_Tender_Mapping`):** Assign an internal `Assembly ID` to each BOQ row. Any unmapped line is automatically flagged as `"Waiting for Mapping..."` so nothing is missed. When you encounter a new scope, save it once in `03_Assembly_Library` for future bids.
4. **Review Summary & Export Budgets (`08_Tender_Dashboard` & `07_Procore_Export`):** Check total bid value, margin %, and resource mix on the summary dashboard, then export the WBS resource budget if awarded the project.

---

## Two Versions on the Same Page: Free Core vs. Optional Pro Edition

Our goal at **Theseus Workshop** is straightforward: **make practical industry frameworks accessible as clean, everyday Excel tools.**

Because of that, the **8-tab Core Workbench is completely free (`USD 0+` Pay What You Want)**—full-featured, unrestricted, and actively maintained. It gives you everything needed to complete BOQ pricing, maintain your Assembly Library, and export WBS budgets.

If you bid regularly and prefer not to build separate side spreadsheets for routine commercial tasks, an optional **Pro Edition (13 Tabs)** is available on the same page with 5 ready-made helper worksheets plugged into the exact same data model.

### What the Optional Pro Edition Adds (Tabs `09`–`13`)

* **`09_Burdened_Rate_Builder`:** Helper sheet for calculating fully burdened labor hourly rates (base wage, payroll taxes, insurance, small tools, productivity factors), equipment operating costs, and material waste allowances before loading rates into `02_Cost_Library`.
* **`10_Subcon_Bid_Leveling`:** Side-by-side matrix for comparing up to 5 subcontractor quotes, filling in excluded scope items (`Excluded`) with benchmark plug numbers so quotes are compared on the same basis, and flagging unusually low outliers.
* **`11_Negotiation_Simulator`:** Read-only sandbox connected to `06_Estimate_Engine` for comparing 3 markup scenarios, checking remaining margin against a client's target price, and testing $+5\%$ to $+15\%$ material or labor cost changes.
* **`12_Client_Proposal_PDF`:** Clean, print-ready client bid schedule that pulls only client-facing BOQ quantities and selling rates—keeping internal base costs, overheads, and margins out of the printout—alongside an editable standard T&Cs and exclusions block.
* **`13_Bid_Health_&_Cash_Check`:** Lightweight pre-bid working capital estimator (based on duration, advance %, payment cycle, retainage %, and supplier terms) paired with a 10-point automated bid review checklist.

### Quick Comparison

| Workflow Need | Browser Web Calculator | **Core Workbench (8 Tabs · Free)** | **Pro Edition (13 Tabs · Optional)** | Enterprise Estimating SaaS |
|---|---|---|---|---|
| **Primary Use** | Quick online logic check | **Complete BOQ estimating, Assembly Library & WBS budgets** | **Same Core + 5 ready-made commercial helper tabs** | Large estimating departments needing multi-user cloud servers |
| **Core 8 Tabs (`01`–`08`)** | Preview | **Included (Unrestricted)** | **Included (Unrestricted)** | Yes |
| **Local Cost & Assembly Library** | Session only | **Included (Local `.xlsx`)** | **Included (Local `.xlsx`)** | Cloud subscription |
| **Dashboard & Procore WBS Export** | Summary only | **Included** | **Included** | Often paid add-on |
| **Burdened Labor & Waste Builder (`09`)** | — | Manual rate entry | **Included** | Separate setup |
| **5-Vendor Subcon Bid Leveling (`10`)** | — | — | **Included** | Separate module |
| **Negotiation & Cost Stress Sandbox (`11`)** | — | Manual edits in `01_Settings` | **Included** | Varies |
| **Print-Ready Client Bid Schedule (`12`)** | — | Manual formatting | **Included** | Yes |
| **Pre-Bid Cash & 10-Point Check (`13`)** | — | — | **Included** | Separate ERP |
| **Privacy & Maintenance** | Local browser | **100% Offline · Maintained** | **100% Offline · Maintained** | Vendor cloud |
| **Access / Price** | **Free** | **Free (USD 0+ PWYW or 24h Discussion Link)** | **One-Time Optional Upgrade** | Recurring annual/monthly fee |

> 👉 **Get the Free Core (or view the Optional Pro Edition) on the same page:** [**Theseus Workshop Store**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README)  
> 💬 **Prefer not to use the store?** Leave your email and `construction-estimating` in [**GitHub Discussions**](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions) and we will send you a **free Google Sheet download link within 24 hours**.  
> 🌐 **Try the logic online first:** [**Free Online BOQ Cost Calculator**](https://hyvoid.github.io/construction-estimating/)

---

## The Honest Boundary: What Fits Excel Well vs. Where to Draw the Line

A practical tool works best when its scope is clear. Here is a transparent breakdown of what this Excel workbench solves directly, what depends on team habits, and what belongs in dedicated enterprise software:

| Operational Need | Realistic Classification | Practical Note |
|---|---|---|
| **Reusable Rate Library & Assembly Creation** | ✅ **Fits Excel Well** | Modular work packages and standardized unit rates stay lightweight, portable, and easy to maintain locally. |
| **Mapping Varied Client BOQs & Pricing** | ✅ **Fits Excel Well** | Paste varied BOQ formats, map to `Assembly ID`s, and calculate Direct Cost, Overhead, Risk, and Margin cleanly. |
| **Standard Cost Codes & Procore-Ready WBS Exports** | ✅ **Fits Excel Well** | Establishes clean WBS and `M / L / E / S` data structures ready for field cost tracking or future Procore imports. |
| **Retaining Historical Estimating Knowledge** | ✅ **Fits Excel Well** | Keeps proven assemblies and rates organized in one reusable company file rather than scattered folders. |
| **Rate Governance & Internal Bid Sign-Off** | 🧭 **Team Process** | Consistent math helps, but teams still decide who updates master rates and who approves final margins. |
| **Live Two-Way Procore API Sync & Large Multi-User Co-Editing** | 🚫 **Outside Excel's Scope** | If a 30+ person estimating department needs real-time cloud co-editing and live bidirectional ERP sync, dedicated enterprise software is the right fit. |

*Scope Summary:* This workbook covers **post-takeoff commercial estimating and standardized WBS budgeting**. You bring your measured quantities from drawings or BIM takeoff; the workbook organizes them into repeatable assemblies, clean tender pricing, and structured resource budgets.

### Who Finds This Most Useful

* **Small & Mid-Sized General Contractors:** Keep estimating consistent across tenders without rebuilding spreadsheets from scratch.
* **Junior Estimators & First-Time Bidders:** Follow a clear, transparent pricing sequence without worrying about broken formulas.
* **Trade Subcontractors (Concrete, MEP, Drywall, Civil):** Save recurring trade assemblies once so repeat quotes are fast and consistent.
* **Quantity Surveyors & Independent Estimators:** Map varying client BOQ structures to one local rate library inside a portable offline `.xlsx` file.
* **Preconstruction & Site Controls Teams:** Convert lump-sum winning bids into structured WBS cost codes and `M / L / E / S` field budgets smoothly.

---

## 3 Common Estimating Pitfalls (And How the Formulas Handle Them)

Even experienced estimators occasionally run into these three structural issues when working quickly under deadline pressure.

### Pitfall 1: Reusing a Historical Composite Rate Without Checking Its Components
* **What Happens:** Copying *"Concrete Slab — USD 70.90 / $\text{m}^2$"* from last year's project directly into a new bid.
* **Why It Breaks Down:** A composite rate bundles five separate assumptions (thickness, rebar ratio, formwork complexity, crew productivity, pumping). If the new slab uses heavier reinforcement or tighter site access, reusing the flat number distorts your cost base.
* **How the Workbook Helps:** Rates live inside transparent **Assemblies**, so you can verify or adjust individual usage factors in seconds while updating unit rates centrally.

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

### Pitfall 2: Applying Margin to Direct Cost Only (Instead of Direct + Overhead + Risk)
* **What Happens:** Adding Overhead (10%), Risk (5%), and Margin (12%) all on the exact same direct cost base ($70,900 \times 27\% = 19,143$), yielding **USD 90,043**.
* **Why It Matters:** Overhead and risk are real project costs that tie up capital and supervision. Applying margin sequentially on the full pre-margin cost base (Direct + Overhead + Risk = USD 81,535) yields **USD 91,319.20**—a difference of **USD 1,276** on a single line item, or over **USD 18,000** across a USD 1M tender.
* **How the Workbook Helps:** `06_Estimate_Engine` applies Direct Cost, Overhead, Risk, and Margin cleanly in sequence using centralized settings in `01_Settings`.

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

*Note:* This sequential model applies the configured margin rate as a markup on the pre-margin subtotal (not as a divisor on final revenue), keeping commercial adjustments straightforward and auditable.

</details>

### Pitfall 3: Using Tender Selling Prices Directly as Site Budgets
* **What Happens:** Handing the composite selling rate (USD 91.32 / $\text{m}^2$) straight to site teams for job-cost tracking after award.
* **Why It Breaks Down:** First, selling prices mix planned profit and overhead into the field spending limit. Second, a composite slab rate makes it hard to see whether an overrun came from concrete volume or labor hours.
* **How the Workbook Helps:** `07_Procore_Export` removes commercial markups and breaks each mapped BOQ assembly back into **Direct Resource Budgets** grouped by Material (`M`), Labor (`L`), Equipment (`E`), and Subcontract (`S`).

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
<summary><strong>Click to expand:</strong> Core 8-Tab Workbook Architecture, Data Flow, Excel 365 Formulas & Data Validation Rules</summary>

### 1. Core Workbook Architecture & Controlled Data Flow

The Core Workbench separates master cost data, reusable estimating logic, project-specific BOQ inputs, pricing rules, and reporting outputs across 8 structured tabs (with optional Pro tabs `09`–`13` reading from the same data model):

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
| `08_Tender_Dashboard` | Summary View | Displays total tender value, direct cost exposure, margin %, and resource mix. | Automated reporting layer |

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

The workbook uses modern Excel 365 dynamic array functions (`LET`, `FILTER`, `XLOOKUP`, `MAP`, `LAMBDA`, `REDUCE`, `HSTACK`, `VSTACK`) so rows expand automatically without manual formula dragging or VBA macros.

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

### 4. Compatibility & Data Hygiene Notes

* **Excel Requirement:** Built for **Microsoft Excel 365** (Desktop or Excel for the Web) using dynamic array functions (`LET`, `LAMBDA`, `HSTACK`, `VSTACK`). Legacy Excel 2016/2019 does not support these functions.
* **Note on Free Google Sheet Links:** When requesting the free download link via GitHub Discussions, please note that the link provides full free file access (not just a preview). To run all Excel 365 dynamic array formulas cleanly, download the file as `.xlsx` and open it in Microsoft Excel 365.
* **Keep Input Tables Contiguous:** Avoid leaving blank rows inside your Cost Library, Assembly Library, or BOQ Import tables so dynamic arrays spill cleanly up to 10,000 rows.
* **One Primary Category per Cost Code:** For accurate `M / L / E / S` budget classification in `07_Procore_Export`, assign each Cost Code to one primary resource column (Material, Labor, Equipment, or Subcontract).
* **Zero-Quantity BOQ Lines:** Review zero-quantity placeholder items before final submission to avoid division-by-zero unit rates.
* **Procore Import Check:** `07_Procore_Export` uses the BOQ item number as the default WBS Code; confirm column headers and Cost Codes match your company's Procore budget import template before upload.

| Validation Stage | Key Control Check | Built-In Behavior |
|---|---|---|
| `02_Cost_Library` | Unique Cost Codes & non-negative rates | Prevents duplicate lookups and distorted base rates |
| `03_Assembly_Library` | Valid Cost Code references & compatible units | Flags invalid codes as `"Unknown Code"` |
| `05_Tender_Mapping` | Complete BOQ-to-Assembly coverage | Flags unpriced items as `"Waiting for Mapping..."` |
| `06_Estimate_Engine` | Valid Settings % & positive quantities | Keeps Direct Cost, Overhead, Risk, and Margin separated |
| `07_Procore_Export` | Direct budget reconciliation | Sum of exploded M/L/E/S lines matches mapped Direct Cost |

</details>

---

## About Theseus Workshop

**Practical industry frameworks, simplified into everyday Excel tools.**

**Theseus Workshop** builds lightweight, offline-first Excel decision workbenches for small and mid-sized businesses across **Construction, Supply Chain, Cash Flow Management, Lean Production, and Compliance Decisions**. Our focus is turning sound operational logic into clean, cost-friendly spreadsheets that work reliably on your own computer—without subscriptions or unnecessary software complexity.

* 📥 **Download Directly (Free Core or Optional Pro):** [**Theseus Workshop Product Page**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README)
* 🏪 **Browse All Business Decision Toolkits:** [**TheseusWorkshop.com**](https://theseusworkshop.com/?utm_source=github&utm_medium=GitHub%20README)

### Companion Tools in Our Construction Series

If you need structured workbooks for other project stages, here are our related construction tools:

* 🎁 [**Construction Monthly CVR & Accruals Excel Template (Free · PWYW)**](https://github.com/HyVoid/construction-cvr-accruals-excel-template) — Reconcile certified value, unbilled site accruals, variation risk, and EAC profit forecasts at month-end.
* [**Construction Project Management & Cash Flow Excel**](https://github.com/HyVoid/construction-project-management-excel) — Connect approved budgets, change orders, SOV progress billing, retainage, and rolling project cash flow in one file.
* [**AIA Construction Cost Tracker Excel**](https://github.com/HyVoid/aia-construction-cost-tracker-excel) — Track estimate vs. actual costs throughout delivery using AIA-aligned structures.
* [**Residential BOQ & Budget Tracker Template**](https://github.com/HyVoid/residential-boq-template) — Price residential BOQ takeoffs and monitor actual spending against approved house-build budgets.
* [**Foundation Quantity Takeoff, BBS & BOQ Cost Toolkit**](https://github.com/HyVoid/Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit) — Calculate foundation concrete volumes, formwork, earthwork, Bar Bending Schedules (BBS), and BOQ bid values directly from structural dimensions.
* [**Tunnel Cost Estimator BOQ Excel**](https://github.com/HyVoid/tunnel-cost-estimator-boq-excel) — Estimate drill-and-blast tunnel excavation, support, plant, and labor costs into a structured BOQ.
* [**Industrial Energy TCO Calculator**](https://github.com/HyVoid/industrial-energy-tco-calculator) — Compare industrial energy sources on a true useful-energy lifecycle TCO basis.
* [**DIN 743 Shaft Calculations**](https://github.com/HyVoid/DIN-743-Shaft-Calculations) — Apply DIN 743 engineering calculation standards to mechanical shaft design decisions.

---

## Ongoing Maintenance, Support & Free Link Requests

Both the Free Core Workbench and the Optional Pro Edition are maintained on an ongoing basis based on practical user feedback.

* **Questions & Free Download Link Requests:** [GitHub Discussions — Q&A](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions) *(Leave your email and repository name `construction-estimating` for a free Google Sheet download link within 24 hours if downloading via the store isn't convenient.)*
* **Feature Suggestions:** [GitHub Discussions — Ideas](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
* **Bug Reports:** [Open an Issue](https://github.com/HyVoid/construction-estimating/issues/new?template=bug-report.yml)
* **Release Notes & Updates:** [GitHub Discussions — Product Updates](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)

*Privacy reminder: When posting questions or bug reports, please use anonymized quantities and rates—never share live client BOQs, subcontractor quotes, or confidential tender data.*

## License

The documentation, interactive web calculator, and open formula blueprint in this repository are licensed under the **Apache License 2.0**. See the [LICENSE](LICENSE) file for details.
