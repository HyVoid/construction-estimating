[ 🌐 عربي ](README.ar.md) | [ 🇩🇪 Deutsch ](README.de.md) | [ 🇫🇷 Français ](README.fr.md) | [ 🇳🇱 Nederlands ](README.nl.md) | [ 🇪🇸 Español ](README.sp.md) | [ 🇬🇧 English ](README.md)

# Construction Estimating & BOQ Pricing Excel Template (Free Web Cost Calculator) — Automated Bid Sheet, Unit Rate Library & Margin Analyzer

<p align="center">
  <img width="1425" height="790" alt="Excel-template voor bouwkostenraming en gratis online BOQ-prijscalculator met dashboard, eenheidsprijzenbibliotheek en winstmarge-analyser" title="Dashboard van het Excel-werkboek voor bouwkostenraming en BOQ-prijsstelling" src="https://github.com/user-attachments/assets/ae9b71b7-b444-4cc5-8caa-1b92d94af7f2" />
</p>

[![Licentie: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
![Excel-werkplek: betaalde eenmalige licentie](https://img.shields.io/badge/Excel%20Template-One--Time%20License-1E3A8A.svg)
![Interactieve demo: gratis BOQ-webcalculator](https://img.shields.io/badge/Web%20Calculator-Free%20Browser%20Sandbox-217346.svg)
![Actief onderhouden](https://img.shields.io/badge/Status-Actively%20Maintained%20%26%20Updated-0284C7.svg)
![Gegevensprivacy: 100% offline lokaal Excel-bestand](https://img.shields.io/badge/Privacy-100%25%20Local%20Offline%20File-0F766E.svg)

**Maak van elke ruwe Bill of Quantities (BOQ) van een klant in enkele minuten een verdedigbare, winstbeschermde bouwinschrijving — zonder Excel-formules te schrijven of $300+/month te betalen voor complexe ramingssoftware.**

Speciaal gebouwd voor **kleine en middelgrote aannemers, junior calculators en gespecialiseerde onderaannemers** die de discipline van een Tier-1-ramingsbureau nodig hebben in een simpel, plug-and-play Excel-bestand. Orden je materiaal-, arbeids-, apparatuur- en onderaannemerstarieven eenmalig, koppel BOQ-regels van klanten automatisch, scheid overheadkosten en risico van echte winst en exporteer schone WBS-projectbudgetten die klaar zijn voor terreincontrole of import in Procore.

> ### Start in 60 seconden: probeer de logica gratis of download de volledige offline werkplek
>
> - 🌐 **Test de prijslogica nu (gratis · geen registratie · browser-sandbox):** [**Start de gratis online BOQ-kostencalculator**](https://hyvoid.github.io/construction-estimating/) — ideaal om te leren hoe ramingen op basis van assemblages werken en om eenheidsprijzen snel online te testen.
> - 📥 **Prijs echte klantinschrijvingen offline (volledige Excel-werkplek met 8 tabbladen · eenmalige aankoop):** [**Bekijk alle functies en haal het productie-Excel-template (.xlsx) bij Theseus Workshop**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README) — gebouwd voor onbeperkte aanbestedingen, permanente lokale eenheidsprijzenbibliotheken, executive marge-dashboards en Procore-klare WBS-budgetexporten. **Geen abonnementen, 100% lokale gegevensprivacy en een geld-terug-garantie van 30 dagen.**

---

## Waarom kleine aannemers en beginners stilzwijgend geld verliezen bij inschrijvingen (de 4 blinde vlekken in de branche)

De meeste ramingsverliezen ontstaan niet omdat iemand vergeten is hoe je een rekenmachine gebruikt. Ze ontstaan omdat **informele spreadsheets vier kernwetten van bouwprijsstelling verbergen**.

Of je nu je eerste commerciële aanbesteding prijst of je vijftigste renovatie offerteert: dit zijn precies de blinde vlekken die de winst van de aannemer uithollen—en hoe deze werkplek ze allemaal automatisch oplost:

| Blinde vlek voor beginners (wat er meestal gebeurt) | De werkelijke realiteit in de branche | Hoe deze toolkit dit automatisch oplost |
|---|---|---|
| **1. Prijzen op basis van onderbuikgevoel als vast bedrag** | Een enkele prijs per vierkante meter verbergt of beton, ploeguren, apparatuur of onderaannemers je marge opeten wanneer marktprijzen verschuiven. | **Op hulpbronnen gebaseerde assemblagebibliotheek:** Splitst elke werkzaamheid op in transparante kostenfactoren Materiaal, Arbeid, Apparatuur en Onderaanneming. |
| **2. Elke aanbesteding als een gloednieuwe spreadsheet behandelen** | Kleine teams besteden 60%–80% van de voorbereidingstijd aan het opnieuw bouwen van dezelfde formules en het doorzoeken van oude mappen naar de tarieven van vorig jaar. | **Herbruikbare kosten- en assemblagedatabase:** Bewaar beproefde kostrecepten eenmalig en koppel ze aan elk BOQ-formaat van de klant, zonder herformattering of kapotte `VLOOKUP`s. |
| **3. Overhead, risico en winst mengen in één vlakke opslag** | Een willekeurige „15% erbij" vergeet vaak de terreinoverhead of de risicoreserve—waardoor een offerte die op papier winstgevend lijkt, op de bouwplaats verlieslijdend wordt. | **Parametrische marge- en risicomotor:** Scheidt directe kosten, terreinoverhead, risicoreserve en doelmarge in centrale, aanpasbare regelaars. |
| **4. De aanbesteding winnen en daarna de controle op de bouwplaats verliezen** | De aanbestedingstarieven van de klant zijn samengestelde verkoopprijzen, geen bouwplaatsbudgetten. Zonder terugvertaling naar hulpbronnencategorieën werken de terreinteams blind. | **Automatische WBS-budgetontleding:** Bouwt samengestelde BOQ-ramingen weer op naar budgetten voor Materiaal, Arbeid, Apparatuur en Onderaanneming, klaar voor bouwplaatskostenbewaking of Procore. |

---

## De branchelogica in actie: een $1,000\text{ m}^2$ betonnen plaat prijzen

Je hebt geen diploma in hoeveelheidsopname nodig om te prijzen als een ervaren commerciële calculator. Loop dit praktijkvoorbeeld door en zie het precieze verschil tussen **een prijs gokken** en **een winstgevende inschrijving ontwerpen**.

**Het verzoek van de klant:** je klant stuurt een BOQ met post `1.1` — *150 mm gewapend betonnen plaat*, Hoeveelheid: **$1,000\text{ m}^2$**.
Je bedrijfsinstellingen zijn: **Overhead = 10%**, **Risicoreserve = 5%**, **Doelmarge-opslag = 12%**.

### Stap A: De transparante directe kosten opbouwen (assemblageniveau)
In plaats van „90 euro per vierkante meter" te gokken, haalt het werkboek vijf gestandaardiseerde hulpbronnentarieven uit je lokale kostenbibliotheek:

| Kostencomponent | Hulpbronnenverbruik (per $\text{m}^2$) | Eenheidsprijs | Directe kosten (per $\text{m}^2$) | Totaal direct budget project ($1,000\text{ m}^2$) |
|---|---:|---:|---:|---:|
| Beton (materiaal) | $0.15\text{ m}^3$ | USD 150.00 / $\text{m}^3$ | USD 22.50 | USD 22,500.00 |
| Wapeningsstaal (materiaal) | $0.012\text{ t}$ | USD 1,200.00 / t | USD 14.40 | USD 14,400.00 |
| Bekisting (materiaal / systeem) | $1.00\text{ m}^2$ | USD 18.00 / $\text{m}^2$ | USD 18.00 | USD 18,000.00 |
| Ploegarbeid (arbeid) | $0.35\text{ hr}$ | USD 35.00 / hr | USD 12.25 | USD 12,250.00 |
| Betonpompen (apparatuur/onderaannemer) | $0.15\text{ m}^3$ | USD 25.00 / $\text{m}^3$ | USD 3.75 | USD 3,750.00 |
| **Basis directe kosten van de assemblage** | | | **USD 70.90 / $\text{m}^2$** | **USD 70,900.00** |

### Stap B: Indirecte kosten, risico en winst scheiden (commercieel niveau)
Daarna past de ramingsmotor je commerciële regels netjes en in volgorde toe:

| Prijslaag | Formulelogica | Projecttotaal | Equivalente waarde per $\text{m}^2$ | Wat vertelt dit je? |
|---|---|---:|---:|---|
| **1. Directe bouwkosten** | $1,000 \times 70.90$ | USD 70,900.00 | USD 70.90 | Concrete bouwplaatskosten om de plaat te maken |
| **2. Terrein- en bedrijfsoverhead (10%)** | $70,900 \times 10\%$ | USD 7,090.00 | USD 7.09 | Toezicht, verzekering, kantoorondersteuning |
| **3. Risicoreserve (5%)** | $70,900 \times 5\%$ | USD 3,545.00 | USD 3.55 | Buffer voor verspilling, weer of prijsschommelingen |
| **Break-even subtotaal** | Direct + overhead + risico | **USD 81,535.00** | **USD 81.54** | **Je minimumprijs (nul winst)** |
| **4. Commerciële marge (12%)** | $81,535 \times 12\%$ | USD 9,784.20 | USD 9.78 | Geplande winst op deze post |
| **Uiteindelijke verkoopprijs aanbesteding** | Subtotaal + marge | **USD 91,319.20** | **USD 91.32** | **Wat je indient op de BOQ van de klant** |

### Waarom dit je manier van inschrijven voor altijd verandert
In minder dan een minuut krijg je drie inzichten op directieniveau die handmatige tabellen nooit tonen:
1. **Direct vertrouwen in onderhandelingen:** als de klant om korting vraagt, weet je meteen dat alles onder **USD 81.54 / $\text{m}^2$** geld verliest.
2. **Leveranciershefboom:** beton en bekisting maken **57%** van je directe kosten uit—5% korting op die twee offertes verhoogt de winst direct.
3. **Geen herwerk na gunning:** op de dag dat je de opdracht wint, heeft het werkboek je hulpbronnenbudget van **USD 70,900** al netjes opgesplitst in materiaal-, arbeids- en apparatuurcodes.

---

## Plug-and-play workflow: van ruwe klant-BOQ tot inschrijving in 4 stappen

Ontworpen voor snelheid en zero Excel-frustratie. Elke dynamische opzoeking, automatische totalisatie en budgetopsplitsing is al in het werkboek bedraad—**je hoeft nooit formules te schrijven of cellen naar beneden te slepen.**

1. **Stel je commerciële regels in (`01_Settings`):** vul de overhead-, risico- en doelmargepercentages van je project in. Moet je een strakkere inschrijving testen om een concurrent te verslaan? Pas één cel aan en zie de hele aanbesteding direct herrekenen.
2. **Plak de BOQ van de klant (`04_Tender_Import`):** kopieer en plak vier standaardkolommen rechtstreeks uit het spreadsheet van de klant: *Postnummer, Omschrijving, Hoeveelheid* en *Eenheid*. De oorspronkelijke nummering van de klant blijft voor 100% intact.
3. **Wijs gestandaardiseerde assemblages toe (`05_Tender_Mapping`):** kies de bijbehorende interne `Assembly ID` voor elke BOQ-regel. Niet-toegewezen posten worden automatisch gemarkeerd als `"Waiting for Mapping..."` zodat niets ongeschat door de mazen glipt.
4. **Controleer het marge-dashboard en exporteer budgetten (`08_Tender_Dashboard` & `07_Procore_Export`):** controleer je totale inschrijvingsprijs, brutomarge en de mix materiaal/arbeid/apparatuur op een helder directiedashboard—en exporteer daarna het WBS-budget op hulpbronnenniveau zodra je het contract wint.

---

## Je opstelling kiezen: gratis web-sandbox vs. offline Excel-werkplek vs. enterprise SaaS

We hebben de **gratis webcalculator** gebouwd zodat je de ramingslogica risicovrij kunt controleren voordat je een euro uitgeeft. Als je klaar bent om echte aanbestedingen te draaien en je eigen privé-prijzendatabase voor het bedrijf op te bouwen, geeft de **offline Excel-werkplek** je 90% van enterprise-ramingsdiscipline voor een fractie van de kosten:

| Functie- en workflowbehoefte | Gratis online webcalculator | **Offline Excel-werkplek (Theseus Workshop)** | Enterprise ramings-SaaS ($300+/mo) |
|---|---|---|---|
| **Waarvoor het beste gebruikt** | Assemblagelogica testen en snelle losse oefening | **Dagelijkse echte aanbestedingen, MKB-aannemers en herbruikbare kostenbibliotheken** | Grote tier-1-bedrijven met eigen ramingsafdelingen |
| **Eigen herbruikbare kosten- en assemblagebibliotheek opslaan** | Alleen tijdens de sessie | **Permanent lokaal `.xlsx`-bedrijfsbezit** | Cloudabonnement vereist |
| **Volledige klant-BOQ's verwerken (honderden–duizenden regels)** | Beperkte sneltestweergave | **Volledig automatische BOQ-import, dekkingsbewaking en totalisatie** | Ja (steile leercurve) |
| **Directie-dashboard voor marge en kostenmix** | Samenvattende voorvertoning | **Volledig visueel commercieel beoordelingsdashboard** | Ja |
| **Procore-klare WBS-budgetontleding** | — | **Automatische export van budget op hulpbronnenniveau inbegrepen** | Vaak een betaalde add-on nodig |
| **Gegevensprivacy (offertes van onderaannemers en marges)** | Lokale browsersessie | **100% offline op je eigen computer (geen cloudrisico)** | Opgeslagen op servers van de leverancier |
| **Prijsmodel** | **$0 gratis** | **Lage eenmalige aankoop (geen terugkerende kosten)** | $3,000–$10,000+ / year |

> 👉 **Klaar om uren te besparen op je volgende aanbesteding?** [**Ontdek de volledige offline Excel-ramingswerkplek bij Theseus Workshop**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README) *(eenmalige betaling · directe `.xlsx`-download · 30 dagen geld-terug-garantie zonder vragen)*
>
> 🌐 **Nog aan het oriëntieren?** [**Test eerst de gratis browsercalculator**](https://hyvoid.github.io/construction-estimating/)

---

## Voor wie deze toolkit is gebouwd (en wanneer je hem vandaag nodig hebt)

Dit werkboek is ontworpen voor professionals die **snelle, betrouwbare commerciële helderheid zonder softwareballast** willen:

- **Kleine en middelgrote hoofdaannemers:** Standaardiseer commerciële, residentiële en renovatie-inschrijvingen binnen je team in plaats van bij elke aanvraag met een lege sheet te beginnen.
- **Junior calculators en eerste inschrijvers:** Vermijd loopbaanbedreigende formulefouten en lever direct gestructureerde, auditklare inschrijvingsspecificaties die projectdirecteuren en klanten imponeren.
- **Gespecialiseerde onderaannemers (beton, MEP, gipsplaat, civiele techniek):** Bouw herhaalbare vakassemblages zodat het prijzen van terugkerende werkzaamheden 15 minuten duurt in plaats van een hele avond.
- **Hoeveelheidsopnemers en zelfstandige calculators:** Breng inconsistente BOQ-formaten van klanten terug naar een schone interne prijzenbibliotheek, voer snelle gevoeligheidstests voor de marge uit en lever transparante rapporten af vanuit een draagbaar lokaal `.xlsx`-bestand.
- **Teams voor preconstructie en projectbeheersing:** Verwijder de pijnlijke overdracht na gunning door vast-prijs aanbestedingstarieven direct om te zetten in gestructureerde WBS-kostencodes en M/L/E/S-hulpbronnenbudgetten.

**Momenten met hoge intentie waarin deze tool zich op dag 1 terugverdient:**
- Een klant mailt een onbekende BOQ van 200 regels die binnen 48 uur moet worden ingediend, midden in het piekseizoen voor aanbestedingen.
- Je historische leveranciersoffertes en arbeidstarieven zitten opgesloten in rommelige oude projectmappen.
- Een geldverstrekker, partner of klant vraagt om de echte kosten-versus-opslag-specificatie achter jouw offerte te zien.
- Je hebt net een opdracht gewonnen en moet je winnende inschrijving meteen omzetten in een terreinbudget.

*Scope-notitie:* dit is een wendige ramings- en commerciële besluitvormingswerkplek. Hij pakt door waar je hoeveelheidsopname (tekeningen/BIM) eindigt en verandert ruwe hoeveelheden in winnende inschrijvingen en gestructureerde budgetten—zonder te proberen zware 3D-BIM-opnamemiddelen of volledige boekhoudkundige ERP-systemen te vervangen.

---

## Drie dure ramingsvallen (zelfs ervaren inschrijvers lopen erin)

Deze drie klassieke valkuilen begrijpen is wat winstgevende aannemers onderscheidt van drukke aannemers die zich aan het einde van het jaar afvragen waar hun geld is gebleven.

### Val 1: Een historisch samengesteld tarief hergebruiken zonder de onderdelen te controleren
- **De fout:** „Betonnen plaat — USD 70.90/$\text{m}^2$" van vorig jaar zien en dat direct in een nieuwe aanbesteding kopiëren.
- **Waarom het mislukt:** een samengesteld tarief verbergt vijf aparte aannames (dikte, wapeningsverhouding, complexiteit van de bekisting, productiviteit van de ploeg, pompen). Als de nieuwe plaat zwaardere wapening of moeilijkere toegang tot het terrein vereist, wist het kopiëren van het oude vaste bedrag je winst stilzwijgend uit.
- **De oplossing:** bewaar tarieven als transparante **assemblages**, zodat je specifieke verbruiksfactoren in seconden kunt controleren en aanpassen terwijl je eenheidsprijzenbibliotheek centraal actueel blijft.

<details>
<summary>Berekeningslogica bekijken — Totalisatie van assemblageonderdelen</summary>

Voor elk onderdeel binnen een assemblage:
$$\text{Extended Cost} = \text{Usage Factor} \times \text{Component Unit Rate}$$

De directe eenheidskosten van de assemblage zijn de som van de onderdelen:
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

### Val 2: Winstmarge alleen op de directe kosten toepassen (basis van overhead en risico vergeten)
- **De fout:** de directe kosten (USD 70,900) nemen en overhead (10%), risico (5%) en marge (12%) allemaal op exact dezelfde kostenbasis optellen ($70,900 \times 27\% = 19,143$), wat **USD 90,043** oplevert.
- **Waarom het mislukt:** overhead en risico zijn echte projectkosten die je kapitaal en toezicht binden. Bij sequentiële commerciële prijsstelling moet je doelmarge worden verdiend op de volledige kostenbasis (direct + overhead + risico = USD 81,535), wat **USD 91,319.20** oplevert. Op één post is dat **USD 1,276** dat op tafel blijft liggen; op een aanbesteding van USD 1M kost deze stille rekenfout meer dan **USD 18,000** aan verloren winst.
- **De oplossing:** scheid directe kosten, overhead, risico en marge netjes in opeenvolgende formulelagen, aangestuurd door `01_Settings`.

<details>
<summary>Berekeningslogica bekijken — Sequentiële commerciële prijsstelling</summary>

$$\text{Sell Price} = \text{Direct Cost} \times (1 + \text{Overhead Rate} + \text{Risk Rate}) \times (1 + \text{Margin Rate})$$

```excel
Overhead Amount      = Base Cost Total * Overhead Rate
Risk Allowance       = Base Cost Total * Risk Rate
Subtotal Before Margin = Base Cost Total + Overhead Amount + Risk Allowance
Margin Amount        = Subtotal Before Margin * Margin Rate
Final Sell Price     = Subtotal Before Margin + Margin Amount
```

*Let op:* dit sequentiële model past het ingestelde margepercentage toe als opslag op het subtotaal vóór marge (niet als deler op de uiteindelijke omzet), waardoor commerciële aanpassingen intuïtief en controleerbaar blijven.

</details>

### Val 3: De verkoopprijs van de aanbesteding aan het terreinteam geven als projectbudget
- **De fout:** het uiteindelijke samengestelde verkoopstarief (USD 91.32/$\text{m}^2$) direct na het winnen van de opdracht exporteren naar de bouwplaatskostenbewaking.
- **Waarom het mislukt:** ten eerste verbergt het geven van de verkoopprijs aan de terreinteams je winstbuffer in hun bestedingsbudget. Ten tweede kan een samengesteld plaatstarief niet aangeven of je te veel uitgeeft aan betonleveringen of arbeidsuren.
- **De oplossing:** verwijder commerciële opslagen automatisch en ontleed elke toegewezen BOQ-assemblage in **directe hulpbronnenbudgetten**, ingedeeld naar Materiaal (`M`), Arbeid (`L`), Apparatuur (`E`) en Onderaanneming (`S`).

<details>
<summary>Berekeningslogica bekijken — Budgetontleding op onderdeelniveau</summary>

Voor elk onderdeel van een toegewezen BOQ-post:
$$\text{Component Budget} = \text{Tender Quantity} \times \text{Usage Factor} \times \text{Component Unit Rate}$$

| Kosten categorie | Standaard exportcode |
|---|---|
| Materiaal | `M` |
| Arbeid | `L` |
| Apparatuur | `E` |
| Onderaanneming | `S` |

</details>

---

## Technische architectuur en formuledocumentatie

<details>
<summary><strong>Klik om uit te vouwen:</strong> architectuur van het 8-tabbladen-werkboek, datastroom, Excel 365-formules en regels voor gegevensvalidatie (voor technische beoordelaars en Excel-beoefenaars)</summary>

### 1. Werkboekarchitectuur en gecontroleerde datastroom

Het werkboek scheidt hoofdkostengegevens, herbruikbare ramingslogica, projectspecifieke BOQ-invoer, prijsregels en directie-outputs over 8 gestructureerde tabbladen:

**`01_Settings` $\rightarrow$ `02_Cost_Library` $\rightarrow$ `03_Assembly_Library` $\rightarrow$ `05_Tender_Mapping` $\rightarrow$ `06_Estimate_Engine` / `07_Procore_Export` $\rightarrow$ `08_Tender_Dashboard`**

| Blad | Module | Hoofdverantwoordelijkheid | Gegevensrol |
|---|---|---|---|
| `01_Settings` | Systeemconfiguratie | Centraliseert overhead-, risicoreserve- en margeparameters. | Handmatige invoer |
| `02_Cost_Library` | Standaard kostendatabase | Slaat gestandaardiseerde eenheidsprijzen op voor materiaal, arbeid, apparatuur en onderaanneming. | Handmatige invoer + berekend basistarief |
| `03_Assembly_Library` | Assemblagefabriek | Combineert kostencodes en verbruiksfactoren tot herbruikbare bouwassemblages. | Handmatige invoer + dynamische opzoeking van onderdelen |
| `04_Tender_Import` | Klant-BOQ-invoer | Bewaart de oorspronkelijke BOQ-postnummers, omschrijvingen, hoeveelheden en eenheden van de klant. | Handmatig plakken |
| `05_Tender_Mapping` | Brug BOQ naar assemblage | Koppelt aanbestedingsregels van de klant aan interne assemblage-ID's en markeert niet-toegewezen posten. | Dynamische import + selectie + totalisatie |
| `06_Estimate_Engine` | Commerciële prijsmotor | Berekent directe kosten, overhead, risicotoeslag, marge en verkoopprijzen per eenheid. | 100% formulegestuurd |
| `07_Procore_Export` | WBS-budgetontleding | Ontvouwt toegewezen assemblages in kostencodes en M/L/E/S-budgetregels. | 100% formulegestuurd |
| `08_Tender_Dashboard` | Directiebesluitweergave | Toont totale aanbestedingswaarde, directe kostenblootstelling, marge % en hulpbronnenmix. | Geautomatiseerde rapportagelaag |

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

### 2. Verschil tussen de belangrijkste gegevensniveaus

| Gegevensniveau | Belangrijkste identificatie | Rol in het systeem |
|---|---|---|
| **Onderdeelniveau** | `Cost Code` | Gestandaardiseerde eenheidsprijs van één onderliggende hulpbron (materiaal, arbeid, apparatuur of onderaanneming). |
| **Assemblageniveau** | `Assembly ID` | Herbruikbaar bouwpakket dat meerdere kostencodes en hun verbruiksverhoudingen per outputeenheid combineert. |

### 3. Referentieformuleblauwdruk (Excel 365 dynamische matrices)

Het productiewerkboek maakt gebruik van moderne Excel 365-functies voor dynamische matrices (`LET`, `FILTER`, `XLOOKUP`, `MAP`, `LAMBDA`, `REDUCE`, `HSTACK`, `VSTACK`), zodat regels automatisch uitbreiden zonder formules handmatig naar beneden te slepen.

#### A. Kostenbibliotheek — totale basistarief (`02_Cost_Library!H2`)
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

#### B. Assemblagebibliotheek — dynamische onderdeelopzoeking en -uitbreiding (`03_Assembly_Library`)
```excel
/* Component Unit (E2) */
=XLOOKUP(C2:INDEX(C:C,COUNTA(C:C)), '02_Cost_Library'!A2:A10000, '02_Cost_Library'!C2:C10000, "Unknown Code")

/* Component Unit Rate (F2) */
=XLOOKUP(C2:INDEX(C:C,COUNTA(C:C)), '02_Cost_Library'!A2:A10000, '02_Cost_Library'!H2:H10000, 0)

/* Extended Cost (G2) */
=D2:INDEX(D:D,COUNTA(D:D)) * F2#
```

#### C. Aanbestedingskoppeling — BOQ-naar-assemblage totalisatie (`05_Tender_Mapping`)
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

#### D. Ramingsmotor — parametrische prijsstelling (`06_Estimate_Engine`)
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

#### E. Procore-export — geautomatiseerde reconstructie van het hulpbronnenbudget (`07_Procore_Export!A2`)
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

### 4. Best practices, compatibiliteit en regels voor gegevenshygiëne

- **Softwarevereiste:** vereist **Microsoft Excel 365** (of Excel 2021+ met dynamische matrices, `LET`, `LAMBDA`, `HSTACK`, `VSTACK`).
- **Houd invoertabellen aaneengesloten:** laat geen lege regels binnen je Kostenbibliotheek, Assemblagebibliotheek of BOQ-importtabel staan zodat dynamische matrices netjes tot 10,000 regels uitbreiden.
- **Eén hoofdcategorie per kostencode:** voor een nauwkeurige `M / L / E / S`-budgetclassificatie in `07_Procore_Export` wijs je elke kostencode aan één hoofdhulpbronnenkolom toe (materiaal, arbeid, apparatuur of onderaanneming).
- **BOQ-regels met hoeveelheid nul:** controleer placeholderposten met hoeveelheid nul vóór de definitieve indiening om eenheidsprijzen door deling door nul te voorkomen.
- **Controle op Procore-import:** `07_Procore_Export` levert directe hulpbronnenbudgetten met het BOQ-postnummer als standaard WBS-code; bevestig vóór de upload dat de kolomkoppen en kostencodes overeenkomen met het specifieke Procore-budgetimportsjabloon van je bedrijf.

| Validatiefase | Belangrijkste controle | Ingebouwd beveiligingsgedrag |
|---|---|---|
| `02_Cost_Library` | Unieke kostencodes en numerieke, niet-negatieve tarieven | Voorkomt dubbele opzoekingen en vertekende basistarieven |
| `03_Assembly_Library` | Geldige kostencodereferenties en compatibele verbruikseenheden | Markeert ongeldige codes direct als `"Unknown Code"` |
| `05_Tender_Mapping` | 100% BOQ-naar-assemblage-dekking | Markeert ongeschatte posten als `"Waiting for Mapping..."` |
| `06_Estimate_Engine` | Geldige instellingen % en positieve hoeveelheden | Isoleert directe kosten, overhead, risico en marge netjes |
| `07_Procore_Export` | Verzoening van het directe budget | De som van de ontlede M/L/E/S-regels sluit aan op de toegewezen directe kosten |

</details>

---

## Over Theseus Workshop en complete bouw-workflowtoolkits

**Theseus Workshop** bouwt lichte, offline-first Excel-besluitvormingswerkplekken voor kleine en middelgrote bedrijven—en geeft aannemers en managers de analytische kracht van enterprise-software **zonder terugkerende abonnementen, steile leercurves of opgeblazen functies die je nooit gebruikt.**

Elke tool in onze catalogus wordt actief onderhouden, voortdurend verfijnd op basis van echte gebruikersfeedback en ontworpen rond één eenvoudige standaard: **besteed weinig, los een terugkerend knelpunt met hoge inzet op en ga elke zakelijke beslissing met volledige helderheid tegemoet.**

- 📥 **Haal dit vlaggenschipwerkboek op:** [**Excel-werkplek voor bouwkostenraming en BOQ-prijsstelling (eenmalige aankoop · 30 dagen garantie)**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README)
- 🏪 **Blader door de complete catalogus voor bouw en bedrijf:** [**Bezoek TheseusWorkshop.com**](https://theseusworkshop.com/?utm_source=github&utm_medium=GitHub%20README)

### Andere plug-and-play tools in onze besluitvormingsserie voor de bouw

Moet je andere fasen van je bouwprojectworkflow afdekken? Ontdek onze aanvullende toolkits:

- 🎁 **[Excel-template voor maandelijkse CVR & accruals in de bouw (gratis · $0+ PWYW)](https://github.com/HyVoid/construction-cvr-accruals-excel-template)** — *Begin hier gratis:* verzoen gecertificeerde waarde, niet-gefactureerde terreinaccruals, wijzigingsrisico en EAC-winstprognoses aan het einde van de maand.
- **[Bouwprojectmanagement & kasstroom in Excel](https://github.com/HyVoid/construction-project-management-excel)** — Verbind goedgekeurde budgetten, wijzigingsopdrachten, SOV-voortgangsfacturering, inhoudingen en doorlopende projectkasstroom in één bestand.
- **[AIA-bouwkostentracker in Excel](https://github.com/HyVoid/aia-construction-cost-tracker-excel)** — Volg raming versus werkelijke kosten gedurende de hele uitvoering met AIA-afgestemde structuren.
- **[Woon-BOQ- en budgettracker-template](https://github.com/HyVoid/residential-boq-template)** — Prijs hoeveelheidsopnamen voor woon-BOQ's en volg de werkelijke uitgaven ten opzichte van goedgekeurde woningbouwbudgetten.
- **[Toolkit voor hoeveelheidsopname van funderingen, BBS & BOQ-kosten](https://github.com/HyVoid/Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit)** — Bereken funderingsbetonvolumes, bekisting, graafwerk, Bar Bending Schedules (BBS) en BOQ-inschrijvingswaarden direct uit constructieafmetingen.
- **[Tunnelkostenraming BOQ in Excel](https://github.com/HyVoid/tunnel-cost-estimator-boq-excel)** — Ram de kosten van boor- en schietgravende tunneluitgraving, ondersteuning, installaties en arbeid in een gestructureerde BOQ.
- **[Industriële energie-TCO-calculator](https://github.com/HyVoid/industrial-energy-tco-calculator)** — Vergelijk industriële energiebronnen op basis van een echte TCO over de levenscyclus van nuttige energie.
- **[DIN 743 asberekeningen](https://github.com/HyVoid/DIN-743-Shaft-Calculations)** — Pas de technische berekeningsnormen van DIN 743 toe op beslissingen in het mechanische asontwerp.

---

## Doorlopend onderhoud, ondersteuning en community-updates

Deze ramingswerkplek is een kernproduct dat actief wordt onderhouden—we verfijnen voortdurend formules, lossen fouten in randgevallen op en breiden de praktische workflowdocumentatie uit op basis van feedback van aannemers.

- **Workflow- en ramingsvragen:** [Vraag naar BOQ-invoer, assemblageopbouw, arbeidstarieven of inschrijvingsoutput](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
- **Functie-ideeën en verzoeken voor vakgebieden:** [Stel een nieuwe ramingsworkflow, vakassemblage of dashboardweergave voor](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Meld een fout of randgeval:** [Open een technisch foutenrapport](https://github.com/HyVoid/construction-estimating/issues/new?template=bug-report.yml)
- **Changelog en productupdates:** [Volg onderhoudsnotities en verbeteringen in versies](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)

*Privacyherinnering: gebruik bij het plaatsen van vragen of foutenrapporten alstublieft geanonimiseerde hoeveelheden en tarieven—upload nooit actuele klant-BOQ's, offertes van onderaannemers of vertrouwelijke aanbestedingsgegevens.*

## Licentie

De documentatie, de interactieve webcalculator en de open formuleblauwdruk in deze repository zijn gelicentieerd onder de **Apache License 2.0**. Zie het bestand [LICENSE](LICENSE) voor details.
