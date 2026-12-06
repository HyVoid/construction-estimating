

# Construction Estimating & BOQ Pricing Excel Template (Free Core & Full Version): Assembly-Based Bid Sheet, Margin Analyzer, Subcontractor Bid Leveling & Pre-Bid Cash Check

<p align="center">
  <img width="1425" height="790" alt="Construction Estimating Excel Template Dashboard with Unit Cost Library, BOQ Mapping and Profit Margin Analyzer" title="Construction Estimating & BOQ Pricing Excel Workbench Dashboard" src="https://github.com/user-attachments/assets/ae9b71b7-b444-4cc5-8caa-1b92d94af7f2" />
</p>

<!-- TODO: add preview images for the Full Version sheets (09_Burdened_Rate_Builder, 10_Subcon_Bid_Leveling, 11_Negotiation_Simulator, 12_Client_Proposal_PDF, 13_Bid_Health_&_Cash_Check). The two screenshots that used to sit under the old "Pro" bullet were removed from the opening; re-add them in the Full Version row once confirmed. -->

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0%20(Free%20Core%2C%20Demo%20%26%20Docs)-blue.svg)](LICENSE)
![Free Core: USD 0](https://img.shields.io/badge/Free%20Core%20(8%20Tabs)-USD%200-217346.svg)
![Full Version: 13 Tabs + Sample Data Pack](https://img.shields.io/badge/Full%20Version%20(13%20Tabs%20%2B%20Sample%20Data%20Pack)-One--Time%20Purchase-1E3A8A.svg)
![Platform: Microsoft Excel 365](https://img.shields.io/badge/Platform-Microsoft%20Excel%20365-informational.svg)
![Privacy: Offline Excel File](https://img.shields.io/badge/Excel%20Files-Local%20%26%20Offline-0F766E.svg)

**A reusable Excel workbench that turns any client Bill of Quantities (BOQ) into a structured construction estimate, a reusable unit-rate library, and a WBS-ready field budget — without writing formulas from scratch or adopting enterprise estimating software.**

Built for **small-to-midsize contractors, junior estimators, trade subcontractors and independent quantity surveyors**. Keep material, labor, equipment and subcontract rates in one library, map inconsistent client BOQ layouts to reusable work assemblies, keep overhead and risk separate from profit margin, and export clean M / L / E / S resource budgets for site cost tracking or Procore import.

The **Free Core** (8 numbered tabs plus a `START_HERE` guide) covers the complete BOQ-to-bid workflow. The **Full Version** adds five commercial helper tabs (`09`–`13`) for burdened rates, subcontractor bid leveling, negotiation and cost-shock testing, a print-ready client proposal and a pre-bid cash and risk check, plus a bundled `Sample_Data_Pack.xlsx` of fictional test and demo scenarios.

> **Try the workflow:** [Open the interactive workflow demo](https://hyvoid.github.io/construction-estimating/) — walk through a representative BOQ-to-price sequence in your browser. It demonstrates the process; it does **not** include the full analysis capabilities of the Excel workbook.
>
> **Use the Excel workbench:** [Choose Free Core or Full Version on the Theseus Workshop store](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README) — both editions are selected from the same page. Details are in [Available Editions & Access Options](#available-editions--access-options).

**Before you start**

- Requires **Microsoft Excel 365** (desktop or Excel for the web). The model uses dynamic-array functions such as `LET`, `FILTER`, `XLOOKUP`, `MAP`, `LAMBDA`, `REDUCE`, `HSTACK` and `VSTACK`; Excel 2016/2019 return `#NAME?`. No macros, add-ins or external connections.
- One project per workbook file. Lookups cover roughly 10,000 rows per library or BOQ table.
- This is a **post-takeoff** tool: you bring measured quantities from drawings or BIM takeoff; the workbook prices them.
- All default percentages, thresholds, ranges and `EX-…` example rows in the Full Version tabs are **illustrative placeholders**, not statutory or industry figures. Replace them with your own local data before using any rate in a bid.

---

## Available Editions & Access Options

Both editions solve the same business problem — pricing a client BOQ defensibly and reusing the work on the next bid — and share the same data model and the same eight core tabs. The Full Version adds tabs; it does not change the core engine.

| Edition / offer | Intended user | Included capabilities / deliverables | Exclusions or limits | Access / price terms |
|---|---|---|---|---|
| **Free Core** (`.xlsx`) | Estimators and contractors who need the complete BOQ-to-bid workflow | `START_HERE` + tabs `01_Settings`, `02_Cost_Library`, `03_Assembly_Library`, `04_Tender_Import`, `05_Tender_Mapping`, `06_Estimate_Engine`, `07_Procore_Export`, `08_Tender_Dashboard`. Unrestricted: library, assembly factory, BOQ mapping, sequential overhead / risk / margin pricing, WBS export, dashboard | No `09`–`13` helper tabs, no `Sample_Data_Pack.xlsx`. Rates for labor burden, waste, subcontract comparison, client printout and cash planning are entered or built by hand | **Free (USD 0)** from the store, or via the free Google Sheets link route below |
| **Full Version** (`.xlsx` + `Sample_Data_Pack.xlsx`) | Contractors who bid regularly and want routine commercial tasks inside the same file | Everything in Free Core, plus `09_Burdened_Rate_Builder`, `10_Subcon_Bid_Leveling`, `11_Negotiation_Simulator`, `12_Client_Proposal_PDF`, `13_Bid_Health_&_Cash_Check`, and the bundled `Sample_Data_Pack.xlsx` | Tabs `09`–`13` have fixed capacities (see Technical Details). `09` produces paste-ready rates, not automatic writes into `02` (no macros). `12` is a print layout, not a document generator | **One-time purchase** from the same store page |

**How to get each edition**

- 📥 **Store (recommended):** [Theseus Workshop product page](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README) — Free Core and Full Version are both selected on this one page.
- 💬 **Store checkout not convenient? Free Core as a Google Sheets copy:** leave your **email address** and **this repository name (`construction-estimating`)** in [GitHub Discussions](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions) and a free Google Sheets download link for the **Free Core** is sent within **24 hours**. *(In public threads you may write the email as `name [at] domain.com`.)* This route is a delivery channel, not a different edition. Because the model relies on Excel 365 dynamic arrays, download the sheet as `.xlsx` and open it in Microsoft Excel 365.
- 🌐 **Interactive workflow demo (browser trial, not an edition):** [hyvoid.github.io/construction-estimating](https://hyvoid.github.io/construction-estimating/). It lets you experience how assembly-based estimating turns BOQ quantities into a price. It does not replace the workbook: the reusable cost and assembly libraries, full BOQ mapping, Procore-ready budget export and every Full Version tab are Excel-only.

---

## Why This Tool Exists: The Missing "Assembly Factory" Layer

When teams struggle with construction estimating in spreadsheets, it is rarely because they lack Excel skills. Two industry realities are usually behind it:

> **The language gap:** Clients ask for prices in *finished scope* (square meters of concrete slab); contractors buy *underlying resources* (cubic meters of concrete, rebar tonnage, crew hours, pump rental). Margin errors happen in the translation between the two.
>
> **Inconsistent client BOQs:** Client A calls the trades *Excavation / Concrete / Services*; Client B calls the same scope *Earthworks / Structural / MEP*.

A flat price list cannot directly price a changing client BOQ. Without a translation layer — an **Assembly Factory** — every tender means digging through old folders, copying fragile formulas and rebuilding sheets, and the work is archived instead of reused.

| Common blind spot | Industry reality | How the workbench handles it |
|---|---|---|
| **1. Flat lump-sum unit rates** | A single price per m² hides which resource (concrete, labor, equipment, subcontract) moves when a quote changes. | **Assembly Factory:** each work item is broken into Material, Labor, Equipment and Subcontract components linked to one Cost Library. |
| **2. Every tender is a one-off sheet** | Rebuilding for each BOQ layout eats bid-prep time and nothing accumulates. | **Decoupled BOQ mapping:** client numbering stays untouched; rows map to reusable `Assembly ID`s, so the library grows with every bid. |
| **3. Overhead, risk and profit blended into one markup** | You cannot tell where break-even ends and planned profit begins. | **Parametric engine:** Direct Cost, Overhead, Risk Allowance and Margin are separate, adjustable settings. |
| **4. Tender prices used as site budgets** | Selling rates are composite and rarely match WBS / cost-code structures. | **WBS budget decomposition:** strips commercial markups and expands each mapped item into direct `WBS / Cost Code / M-L-E-S` budgets. |

---

## What It Helps You Track

### Core estimating workflow (Free Core & Full Version)

| User question / problem | What the workbook handles | Result or decision supported |
|---|---|---|
| *What does one unit of this work item really cost?* | Assemblies combine Cost Codes with usage factors per output unit. | Assembly base rate split into M / L / E / S components. |
| *How do I price a client BOQ I did not write?* | Client item numbers, descriptions, quantities and units are pasted untouched and mapped to internal `Assembly ID`s. | A priced BOQ without rebuilding the sheet for each client. |
| *Is any line still unpriced?* | Lines with a blank or unknown assembly ID show `Waiting for Mapping...` and are counted as unmapped. | A dashboard message and KPI that count only genuinely mapped lines. |
| *Where does break-even end and profit begin?* | Overhead, risk and margin are applied in sequence from `01_Settings`. | Direct cost, break-even subtotal, margin and final sell price per line. |
| *What unit rate do I put on the client BOQ?* | Sell price ÷ quantity per line (zero-quantity lines return a unit rate of 0). | A unit selling rate for each BOQ row. |
| *Which resources drive the bid?* | Category mix and top priced items on the dashboard. | Where updated supplier quotes matter most. |
| *How do I hand the job to site teams after award?* | `07_Procore_Export` removes markups and explodes each item into component budgets. | WBS / Cost Code / category / budget lines ready for job-cost tracking or a Procore budget import template. |

### Commercial helper tabs (Full Version only)

| User question / problem | What the workbook handles | Result or decision supported |
|---|---|---|
| *What do my crews and machines really cost per hour?* (`09`) | Base wage plus taxes, insurance, paid leave, small tools and an idle-time factor; machine rental / depreciation, fuel, operator and mobilization; material waste and pack rounding. | Burdened labor rate with a sanity flag, all-in machine rate, waste-loaded material rate, and a paste-ready sync pack for `02_Cost_Library`. |
| *Is the cheapest subcontractor really the cheapest?* (`10`) | Up to 5 subcontractors on up to 30 scope lines; `EXCL` or blank scope is plugged with the average of other quotes or the internal estimate. | Leveled totals, ranking, a **lowest-bid trap** verdict, low-price alerts, and an awarded subcontract unit rate per line. |
| *How much profit does a discount actually cost?* (`11`) | Three bid strategies, a client target-price solver, and a cost-shock test on the cost categories. | Net profit left, share of planned profit conceded, break-even floor, savings needed from the top-5 cost codes, and the price rise that exhausts the risk allowance. |
| *What do I send the client?* (`12`) | A client-facing cover, commercial terms and priced schedule that read only item numbers, descriptions, quantities, unit rates and amounts. | A print-to-PDF proposal with no cost, overhead, risk or margin columns. |
| *Can I afford to carry this job, and is the bid safe to submit?* (`13`) | Five contract inputs drive a monthly cash curve; ten red / amber / green checks review data integrity and commercial risk. | Peak working capital required and a `PASS` / `WARN` / `FAIL` / `NO DATA` verdict. |

> **Browser demo scope:** the interactive workflow demo illustrates the BOQ-to-price sequence only. It does not hold your libraries, run the Full Version tabs, or reproduce the workbook's complete analysis.

---

## Quick Start Workflow

### Core workflow (Free Core & Full Version)

1. **Set your commercial rules (`01_Settings`).** Enter Overhead %, Risk % and Margin %. Every downstream price follows these cells.
2. **Build the Cost Library (`02_Cost_Library`).** One row per Cost Code with Material, Labor, Equipment and Subcontract rates. Keep codes unique, rates non-negative, and the table free of blank rows.
3. **Create reusable assemblies (`03_Assembly_Library`).** List each assembly's component Cost Codes and usage factors per output unit. Save a new scope once and reuse it on future bids.
4. **Paste the client BOQ (`04_Tender_Import`).** Four columns: item number, description, quantity, unit.
5. **Map each BOQ line to an Assembly ID (`05_Tender_Mapping`).** Resolve every `Waiting for Mapping...` line.
6. **Review pricing and the dashboard (`06_Estimate_Engine`, `08_Tender_Dashboard`).** Check total bid, margin %, resource mix and the mapping message.
7. **After award, export budgets (`07_Procore_Export`).** Confirm headers and Cost Codes match your Procore budget import template.

### Extended workflow (Full Version)

8. **Build the rates first (`09_Burdened_Rate_Builder`).** Replace the placeholder burden percentages and waste ranges with your local figures, then copy the sync-pack rates into `02_Cost_Library`.
9. **Compare subcontract quotes (`10_Subcon_Bid_Leveling`).** Type quotes, `EXCL` or leave blank, pick the award per line, and carry the subcontract unit rate into `02`.
10. **Test the bid under pressure (`11_Negotiation_Simulator`).** Compare strategies, enter the client's target price, and run the cost-shock test.
11. **Check bid health and cash (`13_Bid_Health_&_Cash_Check`).** Enter the five contract terms; resolve every `FAIL` before submitting.
12. **Issue the proposal (`12_Client_Proposal_PDF`).** Fill in the cover details and terms, then print or save to PDF. Send the PDF, never the workbook.

> **Browser demo note:** the demo lets you experience the BOQ-to-price sequence (roughly steps 4–6). Libraries, mapping at scale, the budget export and steps 8–12 take place in the Excel workbook.

---

## The Business Logic & Methodology

### Worked example: pricing a 1,000 m² concrete slab

**BOQ line:** item `1.1`, *150 mm reinforced concrete slab*, quantity 1,000 m². **Settings:** Overhead 10%, Risk 5%, Margin 12%.

**Step A — Direct cost from the assembly (`SLAB-001`)**

| Component | Usage per m² | Unit rate | Direct cost per m² | Total for 1,000 m² |
|---|---:|---:|---:|---:|
| Concrete (Material) | 0.15 m³ | USD 150.00 / m³ | 22.50 | 22,500.00 |
| Reinforcement steel (Material) | 0.012 t | USD 1,200.00 / t | 14.40 | 14,400.00 |
| Formwork (Material) | 1.00 m² | USD 18.00 / m² | 18.00 | 18,000.00 |
| Crew labor (Labor) | 0.35 hr | USD 35.00 / hr | 12.25 | 12,250.00 |
| Concrete pumping (Equipment) | 0.15 m³ | USD 25.00 / m³ | 3.75 | 3,750.00 |
| **Assembly base direct cost** | | | **70.90** | **70,900.00** |

**Step B — Overhead, risk and margin in sequence**

| Layer | Logic | Project total | Per m² |
|---|---|---:|---:|
| Direct cost | 1,000 × 70.90 | 70,900.00 | 70.90 |
| Overhead (10%) | 70,900 × 10% | 7,090.00 | 7.09 |
| Risk allowance (5%) | 70,900 × 5% | 3,545.00 | 3.55 |
| **Break-even subtotal** | Direct + overhead + risk | **81,535.00** | **81.54** |
| Margin (12%) | 81,535 × 12% | 9,784.20 | 9.78 |
| **Final selling price** | Subtotal + margin | **91,319.20** | **91.32** |

Three takeaways: anything below **USD 81.54 / m²** is below break-even; concrete and formwork are **57%** of direct cost, so that is where supplier quotes matter most; and after award the USD 70,900 direct budget is already split by Material, Labor and Equipment codes.

### Core rules the engine applies

$$\text{Sell Price} = \text{Direct Cost} \times (1 + \text{Overhead Rate} + \text{Risk Rate}) \times (1 + \text{Margin Rate})$$

- **Margin is applied to the pre-margin subtotal** (direct + overhead + risk), not to direct cost alone and not as a divisor on revenue. Adding all three percentages to direct cost (70,900 × 27% → USD 90,043) understates the price by USD 1,276.20 on this one line — about 1.8% of direct cost, or roughly USD 18,000 on a job with USD 1M of direct cost.
- **A line counts as mapped only when its Assembly ID exists in `03_Assembly_Library`.** A blank or mistyped ID is shown as `Waiting for Mapping...`, priced at zero, and counted as unmapped in the dashboard message, the KPI and (Full Version) the pre-bid checks.
- **Component budget** (`07_Procore_Export`) = tender quantity × usage factor × component unit rate; category is `M`, `L`, `E` or `S` by the first non-zero rate column of the Cost Code.
- **Overhead and risk stay as fixed dollars in the Full Version stress tests**: a cost shock moves direct cost only, so it first consumes the risk allowance and then profit.

### Common pitfalls the structure guards against

1. **Reusing a historical composite rate without checking components.** A flat "USD 70.90 / m²" bundles five assumptions (thickness, rebar ratio, formwork, productivity, pumping). Assemblies keep each usage factor visible and adjustable.
2. **Margin on direct cost only.** See above — the sequential model keeps break-even and profit separate.
3. **Tender selling price used as the site budget.** Selling rates include overhead, risk and profit; `07_Procore_Export` rebuilds direct resource budgets by category.

### Full Version: why the helper tabs exist

- **Quoted price ≠ loaded rate.** A base wage is not a cost. Taxes, insurance, paid leave, tools and non-productive hours raise it; `09` shows the multiple of base wage and flags results outside an editable sanity band so a new library does not start from unloaded rates.
- **The lowest bid is often the one with missing scope.** `10` levels every quote to the same scope before ranking; a sub that is cheapest as submitted but not after leveling is labelled a **lowest-bid trap**.
- **Discount % and profit % are different numbers.** `11` shows how much of planned profit a concession consumes, because cost does not fall with the price.
- **Profit on paper is not cash.** `13` combines advance, approval cycle, retention and supplier credit into a peak working-capital figure, so a bid that looks profitable but needs funding beyond your means is visible before submission.

---

## Who Uses It & Supported Scenarios

**Users**

- **Small and mid-sized general contractors:** keep estimating consistent across tenders without rebuilding spreadsheets.
- **Junior estimators and first-time bidders:** follow a transparent pricing sequence with the logic visible.
- **Trade subcontractors (concrete, MEP, drywall, civil):** save recurring trade assemblies once so repeat quotes are fast.
- **Quantity surveyors and independent estimators:** map varied client BOQ structures to one local rate library in a portable offline file.
- **Preconstruction and site-controls teams:** convert winning lump-sum bids into WBS cost codes and M / L / E / S budgets.
- *(Full Version)* **Contractors who buy out a large share of work:** compare subcontractor quotes on equal scope and test negotiation positions before replying to a client.

**Supported scenarios**

- Pricing a client BOQ from a company-owned rate library and assemblies; reusing assemblies across bids.
- Separating break-even from profit for quote revisions and client negotiations.
- Converting an awarded BOQ into resource budgets for cost tracking.
- *(Full Version)* Building loaded labor, machine and material rates; leveling up to five subcontractor bids; stress-testing price and cost changes; issuing a client-safe proposal; estimating peak working capital.

**Out of scope**

- Quantity takeoff from drawings or BIM; live two-way Procore API sync; large multi-user co-editing; schedule or CPM planning; actual-cost tracking after award.

| Operational need | Realistic classification |
|---|---|
| Reusable rate library, assemblies, BOQ mapping, sequential pricing | ✅ Fits Excel well |
| WBS / M-L-E-S budget export for site tracking | ✅ Fits Excel well |
| Rate governance and internal bid sign-off | 🧭 Team process — the workbook gives consistent math; your team decides who may change rates and approve margins |
| 30+ person estimating departments needing cloud co-editing and live ERP sync | 🚫 Outside Excel's scope |

### Bundled `Sample_Data_Pack.xlsx` (Full Version)

`Sample_Data_Pack.xlsx` is delivered with the Full Version. It holds **fictional, paste-ready data** for testing the formula chain and for demonstrations, in three parts:

- **Six combined scenarios** (`Expected` sheet lists the paste combination and the expected result of each): *S1* clean and healthy; *S2* half-mapped BOQ with one mistyped assembly ID; *S3* a library with a negative rate, a duplicate Cost Code and an unknown component code; *S4* one dominant cost code, thin margin and a cash-hungry contract; *S5* a messy client BOQ (duplicate item number, lump sums, zero-quantity line, over-long description, unmapped item); *S6* no BOQ imported.
- **Paste sheets** with the clear-first range and paste target stated at the top: `Lib_Clean`, `Lib_Dirty`, `Asm_Clean`, `Asm_BadCode`, `BOQ1_Healthy` to `BOQ4_Messy`, and `Settings_Cash`.
- **`Module_Tests`**: targeted inputs for tabs `09`–`11` — low and high burden multiples, an operator-name typo, pack rounding, a lowest-bid trap, a low-price alert, a no-bid subcontractor, and target-price verdicts.

All names, rates, quantities and thresholds are fictional placeholders. Comparing your results with the `Expected` sheet checks that the formulas run correctly in your copy of Excel; compare *which* alerts and checks light up rather than exact cents.

---

<details>
<summary><strong>Technical Details:</strong> workbook architecture, data flow, formula patterns, capacities and limits</summary>

### 1. Architecture and data flow

The core separates master cost data, reusable estimating logic, project-specific BOQ inputs, pricing rules and reporting across 8 numbered tabs plus a `START_HERE` guide. Tabs `09`–`13` (Full Version) only read from the core; they never replace the core engine.

**`01_Settings` → `02_Cost_Library` → `03_Assembly_Library` → `05_Tender_Mapping` → `06_Estimate_Engine` / `07_Procore_Export` → `08_Tender_Dashboard`**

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
08_Tender_Dashboard    Job-cost budget import

Full Version tabs (read-only on the core, plus their own inputs):
 09_Burdened_Rate_Builder ──(paste-ready rates)──► 02_Cost_Library
 10_Subcon_Bid_Leveling   ──(subcontract unit rate)──► 02_Cost_Library
 06 / 07 ──► 11_Negotiation_Simulator, 12_Client_Proposal_PDF, 13_Bid_Health_&_Cash_Check
```

| Sheet | Edition | Primary responsibility | Data role |
|---|---|---|---|
| `START_HERE` | Core | Orientation, tab map, workflow | Guide |
| `01_Settings` | Core | Overhead, risk and margin parameters | Manual input |
| `02_Cost_Library` | Core | Cost Code, description, unit, Material / Labor / Equipment / Subcontract rates; total base rate | Manual input + calculated total |
| `03_Assembly_Library` | Core | Assembly ID with component Cost Codes and usage factors; component lookup and extension | Manual input + dynamic lookup |
| `04_Tender_Import` | Core | Client item no., description, quantity, unit | Manual paste |
| `05_Tender_Mapping` | Core | BOQ-to-assembly bridge; assembly lookup, base rate, base cost; `Waiting for Mapping...` flag | Dynamic import + selection |
| `06_Estimate_Engine` | Core | Direct cost, overhead, risk, margin, sell price, unit selling rate | 100% formula |
| `07_Procore_Export` | Core | Mapped items exploded to WBS / Cost Code / category / budget | 100% formula |
| `08_Tender_Dashboard` | Core | Totals, margin %, mapping message and KPI, category mix, top items | Reporting layer |
| `09_Burdened_Rate_Builder` | Full | Burdened labor, all-in machine and waste-loaded material rates; sync pack | Input + calculation |
| `10_Subcon_Bid_Leveling` | Full | Quote entry, leveling, ranking, low-price alerts, award | Input + calculation |
| `11_Negotiation_Simulator` | Full | Strategies, target-price solver, cost-shock test | Calculation |
| `12_Client_Proposal_PDF` | Full | Cover, terms and priced schedule for printing | Presentation |
| `13_Bid_Health_&_Cash_Check` | Full | Peak-cash model, 10 checks, verdict | Calculation + presentation |

### 2. Data model

| Level | Key | Role |
|---|---|---|
| Component | `Cost Code` | Unit rate of one resource, assigned to one primary column (Material, Labor, Equipment or Subcontract) |
| Assembly | `Assembly ID` | Reusable work package: several Cost Codes with usage factors per output unit |

### 3. Formula patterns (Excel 365 dynamic arrays)

*Cell addresses below illustrate the pattern; open the live formulas in your workbook for exact references.*

```excel
/* Assembly Library: component rate lookup and extension */
=XLOOKUP(component_codes, cost_codes, total_rates, 0)
=usage_factors * component_rates

/* Tender Mapping: assembly lookup with an explicit unmapped flag */
=XLOOKUP(assembly_ids, assembly_id_column, assembly_desc_column, "Waiting for Mapping...", 0)
=MAP(assembly_ids, LAMBDA(id, SUMIFS(extended_cost_column, assembly_id_column, id)))
```

```excel
/* Estimate Engine: sequential pricing */
Overhead Amount        = Base Cost Total * Overhead Rate
Risk Allowance         = Base Cost Total * Risk Rate
Subtotal Before Margin = Base Cost Total + Overhead Amount + Risk Allowance
Margin Amount          = Subtotal Before Margin * Margin Rate
Final Sell Price       = Subtotal Before Margin + Margin Amount
Unit Selling Rate      = IF(Quantity = 0, 0, Final Sell Price / Quantity)
```

```excel
/* Procore Export: explode each mapped BOQ line into component budgets (REDUCE + VSTACK) */
Component Budget = Tender Quantity * Usage Factor * Component Unit Rate
Category         = IFS(Material rate>0,"M", Labor rate>0,"L", Equipment rate>0,"E", TRUE,"S")
```

```excel
/* Dashboard: mapping message counts only lines that are really priced */
Waiting = COUNTIF('05_Tender_Mapping'!F:F, "Waiting*")
Mapped  = COUNTA('04_Tender_Import'!B:B) - Waiting
```

### 4. Full Version tabs: behavior and capacities

| Tab | Behavior | Capacity / limit |
|---|---|---|
| `09_Burdened_Rate_Builder` | Burdened rate = base wage × (1 + taxes + insurance + leave + tools) ÷ (1 − idle). Each row may override the global defaults. Machine all-in rate = rental or depreciation + fuel / power + operator (burdened rate of the chosen trade) + mobilization ÷ planned hours. Material loaded rate = net price × (1 + waste %); waste defaults to the midpoint of an editable reference range. | 20 labor rows, 15 equipment rows, 20 material rows. The sync pack is copy-and-paste; it does not write into `02` (no macros). |
| `10_Subcon_Bid_Leveling` | A number is a priced quote (0 counts as priced at zero); `EXCL` or blank is missing scope and is plugged (average of other numeric quotes, or internal estimate). Low-price alert fires when a quote is more than the threshold (default 20%) below the line average. | 5 subcontractors, 30 scope lines. A subcontractor with no numeric quote is shown as `NO BID`. |
| `11_Negotiation_Simulator` | Margin is applied to direct + overhead + risk as in `06`. "Net profit" is the margin amount (risk allowance treated as spent); profit if the risk allowance is not needed is shown separately. Shock test raises only direct cost for the exposed categories. | Top-5 table scans the first 200 Cost Codes of `02`. |
| `12_Client_Proposal_PDF` | Reads item no., description, qty, unit from `04` (matched by item no.) and unit rate / amount from `06`. Terms are generated from editable parameters and Y / N clause switches. Internal checks beside the print area flag total mismatch, duplicate item numbers, missing items and zero-priced lines. | 150 BOQ lines; A4 portrait, manual page breaks. Rows beyond your last line print as blank space. Never send the `.xlsx`. |
| `13_Bid_Health_&_Cash_Check` | Monthly cash model on a chosen spend profile (linear, S-curve, front-loaded, back-loaded); receipts lag by the approval cycle, payments by supplier credit; advance is recovered pro rata; retention is assumed to stay locked up beyond the model horizon. | Duration 1–24 months; 36-month curve; no interest, tax, variations or disputes. |

**The ten checks in `13`:** (1) every BOQ line mapped; (2) no line stuck at `Waiting for Mapping...`; (3) no assembly line with an unknown Cost Code; (4) no negative rate in the Cost Library; (5) unique Cost Codes (first 1,000 rows); (6) no single Cost Code above the concentration limit; (7) risk rate at or above a benchmark; (8) net margin at or above a minimum; (9) peak cash within a multiple of net profit; (10) retention locked up below planned net profit. Checks 1–5 are data-integrity checks; 6–10 are commercial-risk checks. All thresholds are editable inputs and are placeholders, not industry statistics.

### 5. Compatibility and data hygiene

- **Excel requirement:** Microsoft Excel 365. Tabs `09`–`13` use classic functions (`SUMIFS`, `INDEX` / `MATCH`, `SUMPRODUCT`) but read spill ranges produced by the core, so they also require Excel 365.
- **Keep input tables contiguous.** Blank rows inside the Cost Library, Assembly Library or BOQ table can break spill ranges.
- **One primary category per Cost Code.** The M / L / E / S split uses the first non-zero rate column.
- **Keep Cost Codes unique and rates non-negative.** The Free Core does not stop duplicates or negative rates; the Full Version flags them in `13` (checks 4 and 5).
- **Procore import:** `07_Procore_Export` uses the BOQ item number as the default WBS code. Confirm headers and codes against your company's import template.
- **Placeholder values:** defaults and `EX-…` rows in `09`, `10`, `11` and `13` are examples. Clear or replace them before real use.
- **Reconciliation:** the total of the exploded lines in `07` should equal the direct cost in `06`; compare the two totals after every change to the library.

</details>

---

## Questions, Feedback & Ongoing Product Updates

This product is maintained and improved through practical use and user feedback. You can ask questions, suggest improvements, report issues or follow product updates through the links below.

- **Questions, workflow fit & Free Core Google Sheets link requests:** [Ask a question](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions) *(to request the Free Core link within 24 hours, leave your email address and the repository name `construction-estimating`)*
- **Ideas & improvements:** [Suggest an improvement](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Report a bug or issue:** [Open the product issue form](https://github.com/HyVoid/construction-estimating/issues/new?template=bug-report.yml) — include your edition (Free Core or Full Version), the affected tab, your Excel version and steps to reproduce.
- **Product updates & changelog:** [Follow product updates](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)

*Privacy reminder: do not post live client BOQs, subcontractor quotes, bid prices, margins, rate libraries, contracts or other confidential tender data in public Issues or Discussions. Use anonymized or fictional figures (for example the scenarios in `Sample_Data_Pack.xlsx`). Column names, approximate row counts, exact error messages and expected-versus-actual results are usually enough to reproduce a problem. For the browser demo, do not enter production data until you have reviewed its current privacy and data-handling information yourself; this README does not claim that browser data stays only on your device.*

---

## About Theseus Workshop

**Practical industry frameworks, simplified into everyday Excel tools.**

Theseus Workshop turns established business and operational logic into practical, lightweight decision tools. Our focus is to make useful analysis accessible through familiar spreadsheets, with clear workflows and without unnecessary software complexity.

- **Get this tool (Free Core or Full Version):** [Theseus Workshop product page](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README)
- **Browse all toolkits:** [TheseusWorkshop.com](https://theseusworkshop.com/?utm_source=github&utm_medium=GitHub%20README)

### Companion Tools

- [**Schedule-Driven Construction Cash Curve Workbook**](https://github.com/HyVoid/Schedule-Driven-Construction-Cash-Curve-Workbook) — *How will my awarded contract value spread over the schedule?* — Turn a Schedule of Values and planned dates into a Gantt schedule and an audited S-curve.
- [**Construction Project Management & Cash Flow Excel**](https://github.com/HyVoid/construction-project-management-excel) — *How do approved budgets, change orders, progress billing and retainage affect cash after award?* — Track SOV billing and rolling project cash flow.
- [**Construction Monthly CVR & Accruals Excel Template**](https://github.com/HyVoid/construction-cvr-accruals-excel-template) — *Where is certified value, unbilled accrual and EAC profit at month-end?* — Reconcile value, accruals, variation risk and forecast profit.
- [**AIA Construction Cost Tracker Excel**](https://github.com/HyVoid/aia-construction-cost-tracker-excel) — *How do actual costs compare with the estimate during delivery?* — Track estimate vs. actual on AIA-aligned structures.
- [**Residential BOQ & Budget Tracker Template**](https://github.com/HyVoid/residential-boq-template) — *What does a residential build cost against its approved budget?* — Price residential BOQ takeoffs and monitor spending.
- [**Foundation Quantity Takeoff, BBS & BOQ Cost Toolkit**](https://github.com/HyVoid/Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit) — *How do I get foundation quantities from structural dimensions?* — Calculate concrete, formwork, earthwork, BBS and BOQ values.
- [**Tunnel Cost Estimator BOQ Excel**](https://github.com/HyVoid/tunnel-cost-estimator-boq-excel) — *What does drill-and-blast tunnelling cost per BOQ line?* — Estimate excavation, support, plant and labor into a structured BOQ.

---

## Follow Theseus Workshop

Optional: follow the publisher beyond this product.

- **Brand Journal:** [Learn our magic](https://blog.theseusworkshop.com/)
- **Email subscription:** [SUBSCRIBE to Our latest updates](https://theseusworkshop.com/subscribe)
- **Our store:** [Visit us for more tools and Free Cool things](https://theseusworkshop.com/)

---

## License

### Free Core, Interactive Workflow Demo & Documentation — Apache License 2.0

The **Free Core** spreadsheet (`START_HERE`, `01_Settings` to `08_Tender_Dashboard`), the **interactive workflow demo source code** and all **documentation** in this repository are released under the **Apache License 2.0**. See the [`LICENSE`](LICENSE) file for the full text.

### Full Version & `Sample_Data_Pack.xlsx` — Commercial License

The **Full Version** workbook's added tabs (`09_Burdened_Rate_Builder`, `10_Subcon_Bid_Leveling`, `11_Negotiation_Simulator`, `12_Client_Proposal_PDF`, `13_Bid_Health_&_Cash_Check`) and the bundled **`Sample_Data_Pack.xlsx`** are commercial products licensed under the terms stated on the [Theseus Workshop product page](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README). They are **not** covered by the Apache License 2.0.
