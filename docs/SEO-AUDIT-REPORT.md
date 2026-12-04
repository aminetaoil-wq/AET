# SEO-auditrapport AET Solutions — Fase 1

Datum: 4 december 2026 · Basis: SEO Masterplan v5.0 · Alleen analyse, geen wijzigingen aan de site.

**Bronnen**
- Gebouwde site op `main` (commit `6829f3e`): 56 indexeerbare url's (28 NL, 28 EN), 2 noindex-pagina's (`/bedankt/`, `/en/thank-you/`), 1 doorverwijspagina (`/overige-elektrotechniek/`) en `404.html`.
- Search Console-export `aet-solutions.nl-Performance-on-Search-2026-12-04.xlsx` (filter: web, "afgelopen 3 maanden"; werkelijke data van **11 november t/m 1 december 2026**, 21 dagen). Het bestand is bewust **niet** in de repository gezet, omdat die openbaar is (besluit eigenaar, 4-12).
- `FIX.md` (kwalificaties, garantie, bedrijfsgegevens), `RONDE3.md`, `site.config.json`.

**Wat de export níet bevat:** de combinatie zoekopdracht × pagina, Core Web Vitals-veldgegevens en de indexeringsstatus per url. Die worden in dit rapport niet geraden; waar ze nodig zijn staat een handmatige actie.

---

## 1. Samenvatting

1. **De site is nog jong in Google.** Data loopt pas vanaf 11 november. De vertoningen stijgen van 0–6 per dag (11–19 nov.) naar 80–101 per dag (24 nov.–1 dec.). Totaal: **870 vertoningen, 5 klikken** (CTR 0,6 %). Conclusies over posities zijn daarom voorlopig; er is nog geen stabiel patroon.
2. **Commerciële Nederlandse zoekwoorden staan ver weg.** De gemiddelde positie per thema ligt tussen 72 en 87: laadpaal 75,8 · groepenkast/meterkast 78,2 · thuisbatterij 86,6 · 3-fase 75,0. Google test de pagina's al wel op de juiste zoekwoorden (bijv. "laadpaal installateur utrecht", 47 vertoningen).
3. **De Engelse kennisbank presteert relatief het best.** Voorbeelden: `/en/knowledge-base/whats-in-my-meter-cupboard/` pos. 8,8 (50 vertoningen), `/en/knowledge-base/induction-hob-separate-circuit/` pos. 11,3 (71), `/en/standards/` pos. 8,8 (27, 1 klik).
4. **De Nederlandse kennisbankartikelen bestaan al, maar zijn nog onzichtbaar.** Het masterplan (fase 4) gaat ervan uit dat Nederlandse versies ontbreken. Dat klopt niet: alle vijf zijn sinds 13 november live, met hreflang naar het Engelse tegenstuk. Vier van de vijf hebben 0 vertoningen. Het probleem is vindbaarheid of indexatie, niet het ontbreken van content.
5. **De technische basis is in orde.** Elke pagina heeft een eigen canonical, precies één H1, wederzijdse hreflang (nl/en/x-default) en JSON-LD. Sitemap en robots.txt kloppen, en interne links zijn 0 kapot (laatste controle 3956 links). Lighthouse (lab, mobiel) gaf in de laatste rondes 98–100.
6. **Grootste aandachtspunten:**
   - het Google Bedrijfsprofiel is niet aan de site gekoppeld;
   - `http://aet-solutions.nl/` heeft eigen vertoningen (https-afdwinging controleren);
   - 9 Nederlandse titles zijn te lang;
   - Google toont de site op plaatsen buiten het genoemde werkgebied;
   - er is mogelijke overlap tussen dienst- en kennisbankpagina's.

## 2. Technische problemen

Per punt: **[code]** = op te lossen in de repository, **[hosting/DNS]** = buiten de repository, **[Google]** = in Search Console of het Bedrijfsprofiel.

| # | Probleem | Waar | Bewijs | Ernst |
|---|---|---|---|---|
| T1 | `http://aet-solutions.nl/` heeft eigen vertoningen (3 vertoningen, 1 klik, pos. 1,3) naast `https://aet-solutions.nl/` | **[hosting/DNS]** GitHub Pages → Settings → Pages → "Enforce HTTPS" | GSC-tabblad Pagina's. Live testen kon niet: deze omgeving kan het domein niet bereiken (DNS/proxy). Het GitHub-API-pad voor de Pages-instelling is hier geblokkeerd. | Middel |
| T2 | Redirect `www` → zonder www niet geverifieerd | **[hosting/DNS]** DNS-record `www` (CNAME naar `aminetaoil-wq.github.io`) | Niet testbaar vanuit deze omgeving | Middel |
| T3 | 9 NL-titles langer dan 60 tekens, met dubbele scheidingstekens ("… \| Utrecht en Amersfoort \| AET Solutions"): inductiekookplaat (65), keukenvoorbereiding (67), renovatie (66), tuinverlichting (62), verlichting (67), zakelijk-verrekenen (68), 3-fase (70), extra-groep (67), thuisbatterij (63) | **[code]** `src/diensten.js` (`title`) | Inventaris hoofdstuk 3 | Middel |
| T4 | Description `/elektra/tuinverlichting/` 159 tekens (> 155) | **[code]** `src/diensten.js` | Inventaris | Laag |
| T5 | `lastmod` in de sitemap is voor alle 56 url's de builddatum, niet de datum van de laatste inhoudelijke wijziging; Google negeert lastmod dan vaak | **[code]** `tools/build.js` | `sitemap.xml` | Laag |
| T6 | Google Bedrijfsprofiel niet gekoppeld: `sameAs` in de JSON-LD is leeg (`googleProfiel` leeg in `site.config.json`) | **[code]** zodra de eigenaar de link levert | `site.config.json` | Middel |
| T7 | Het merk "aet solutions" staat op gem. pos. 3,2 (5 vertoningen, 1 klik), niet op 1 | **[Google]** + T6 | GSC Zoekopdrachten | Middel |
| T8 | Op Engelse pagina's heeft het `Electrician`-object hetzelfde `@id` als op de Nederlandse, maar een andere `url` (`/en/`) en een Engelse beschrijving. Dat is niet fout, maar het bedrijf wordt zo twee keer verschillend beschreven. | **[code]** `tools/build.js` (`business()`) | JSON-LD | Laag |
| T9 | Geen adres in de structured data (bewust, besluit eigenaar). Gevolg: geen lokale rich results via de site. Het Google Bedrijfsprofiel (servicegebied) is daarom de lokale bron. | Besluit, geen fout | `site.config.json` | Info |
| T10 | Schema-type: `Electrician` (schema.org, subtype van LocalBusiness) is passend. `ElectricalContractor` bestaat in schema.org niet; wijzigen wordt afgeraden. | Geen actie | schema.org | Info |
| T11 | Core Web Vitals: geen veldgegevens in de export. Lab-scores (Lighthouse mobiel, eerdere rondes): Performance 98–100, LCP 1,7–2,1 s, CLS 0. | **[Google]** Search Console → Core Web Vitals controleren zodra er data is | – | Info |

**In orde (gecontroleerd in de build):**
- canonical naar zichzelf op alle 56 url's;
- hreflang nl/en/x-default wederzijds op alle paren;
- precies één H1 per pagina;
- noindex op de bedankpagina's;
- robots.txt staat alles toe en verwijst naar de sitemap;
- de sitemap bevat alle 56 indexeerbare url's en geen noindex-pagina's;
- de doorverwijspagina `/overige-elektrotechniek/` heeft noindex, een canonical naar `/elektra/renovatie/` en staat niet in de sitemap;
- afbeeldingen als AVIF/WebP/JPG met vaste afmetingen, lazy loading en alt-teksten in beide talen.

## 3. Contentproblemen

### 3.1 Pagina-inventaris

Legenda zoekintentie: C = commercieel, I = informatief, T = transactioneel/navigatie. "Interne links in" = aantal andere pagina's dat in de hoofdinhoud naar deze url linkt; menu en footer zijn niet meegeteld, die linken naar alle hoofdpagina's. Vertoningen en positie komen uit het GSC-tabblad Pagina's ("–" = niet in de export, dus 0 vertoningen in de periode). Secundaire zoekintenties staan per dienst in hoofdstuk 5.

| URL | Taal | H1 | Title (tekens) | Descr. | Primaire zoekintentie | Interne links in | Vertoningen / pos. (GSC) | SEO-punt |
|---|---|---|---|---|---|---|---|---|
| `/en/` | en | Electrical work, done right. From fuse box to home battery. | 59 | 153 | EN-tegenstuk (zie NL) | 28 | 10 / 39.9 | – |
| `/en/about/` | en | About AET Solutions | 24 | 152 | EN-tegenstuk (zie NL) | 1 | 11 / 17.7 | – |
| `/en/business/` | en | Electrical subcontracting, per job or per project | 54 | 155 | EN-tegenstuk (zie NL) | 4 | – | 0 vertoningen |
| `/en/contact/` | en | Contact us | 56 | 153 | EN-tegenstuk (zie NL) | 19 | 5 / 18.6 | – |
| `/en/electrical-work/` | en | Electrical work in Utrecht, Amersfoort and Amsterdam | 52 | 155 | EN-tegenstuk (zie NL) | 9 | 3 / 53.3 | – |
| `/en/electrical-work/garden-lighting/` | en | Garden lighting and outdoor sockets | 54 | 153 | EN-tegenstuk (zie NL) | 3 | 1 / 10.0 | – |
| `/en/electrical-work/induction-hob/` | en | Induction hob installation | 52 | 150 | EN-tegenstuk (zie NL) | 5 | 9 / 24.4 | – |
| `/en/electrical-work/kitchen-preparation/` | en | Electrical preparation for your new kitchen | 55 | 152 | EN-tegenstuk (zie NL) | 6 | 1 / 9.0 | – |
| `/en/electrical-work/lighting/` | en | Lighting installation for homes and businesses | 58 | 142 | EN-tegenstuk (zie NL) | 4 | 8 / 29.4 | – |
| `/en/electrical-work/renovation/` | en | Electrical installation and renovation | 57 | 150 | EN-tegenstuk (zie NL) | 4 | 8 / 19.5 | – |
| `/en/ev-charger/` | en | EV charger installation in Utrecht, Amersfoort and Amsterdam | 60 | 148 | EN-tegenstuk (zie NL) | 9 | 13 / 70.9 | – |
| `/en/ev-charger/business-reimbursement/` | en | Home charging for your company car | 51 | 154 | EN-tegenstuk (zie NL) | 2 | 4 / 52.3 | – |
| `/en/fuse-box/` | en | Meter cupboards and fuse boxes in Utrecht, Amersfoort and Amsterdam | 51 | 145 | EN-tegenstuk (zie NL) | 11 | 3 / 13.0 | – |
| `/en/fuse-box/extension/` | en | Fuse box extension in Utrecht, Amersfoort and Amsterdam | 55 | 141 | EN-tegenstuk (zie NL) | 7 | – | 0 vertoningen |
| `/en/fuse-box/extra-circuit/` | en | A dedicated circuit for your high-power appliances | 57 | 146 | EN-tegenstuk (zie NL) | 7 | – | 0 vertoningen |
| `/en/fuse-box/replacement/` | en | Fuse box replacement in Utrecht, Amersfoort and Amsterdam | 57 | 142 | EN-tegenstuk (zie NL) | 6 | – | 0 vertoningen |
| `/en/fuse-box/three-phase/` | en | Preparing your fuse box for three-phase power | 58 | 152 | EN-tegenstuk (zie NL) | 8 | – | 0 vertoningen |
| `/en/home-battery/` | en | Complete home battery installation | 54 | 154 | EN-tegenstuk (zie NL) | 9 | 7 / 41.3 | – |
| `/en/internship/` | en | An electrical engineering internship at an accredited training company | 49 | 150 | EN-tegenstuk (zie NL) | 3 | 1 / 8.0 | – |
| `/en/knowledge-base/` | en | Knowledge base: your meter cupboard and installation explained | 57 | 145 | EN-tegenstuk (zie NL) | 5 | 8 / 54.1 | – |
| `/en/knowledge-base/induction-hob-separate-circuit/` | en | Induction cooking: do you need a separate circuit? | 50 | 148 | EN-tegenstuk (zie NL) | 6 | 71 / 11.3 | – |
| `/en/knowledge-base/meter-cupboard-ready-for-ev-charger-or-home-battery/` | en | Is my meter cupboard ready for an EV charger or home battery? | 56 | 141 | EN-tegenstuk (zie NL) | 9 | 7 / 5.7 | – |
| `/en/knowledge-base/rcd-keeps-tripping/` | en | Your RCD keeps tripping: how to find the cause | 41 | 151 | EN-tegenstuk (zie NL) | 5 | 50 / 68.9 | – |
| `/en/knowledge-base/single-phase-or-three-phase/` | en | Single-phase or three-phase: what do I have, and when should I upgrade? | 44 | 155 | EN-tegenstuk (zie NL) | 10 | 7 / 26.6 | – |
| `/en/knowledge-base/whats-in-my-meter-cupboard/` | en | What's in my meter cupboard? | 49 | 128 | EN-tegenstuk (zie NL) | 12 | 50 / 8.8 | – |
| `/en/privacy-statement/` | en | Privacy statement | 33 | 117 | EN-tegenstuk (zie NL) | 18 | 4 / 43.0 | – |
| `/en/standards/` | en | Our standards: NEN 3140 and NEN 1010 | 52 | 142 | EN-tegenstuk (zie NL) | 15 | 27 / 8.8 | – |
| `/en/terms-and-conditions/` | en | Terms and conditions | 36 | 133 | EN-tegenstuk (zie NL) | 1 | 3 / 16.3 | – |
| `/` | nl | Elektrotechniek, goed geregeld. Van meterkast tot thuisbatterij. | 60 | 147 | C: elektricien Utrecht/Amersfoort/Amsterdam (merk) | 28 | 45 / 59.7 | – |
| `/algemene-voorwaarden/` | nl | Algemene voorwaarden | 36 | 114 | T: voorwaarden | 1 | 1 / 10.0 | – |
| `/contact/` | nl | Contact: afspraak maken of teruggebeld worden | 52 | 151 | T: contact / afspraak | 19 | 4 / 4.5 | – |
| `/elektra/` | nl | Elektra aanleggen in Utrecht, Amersfoort en Amsterdam | 55 | 148 | C: elektra laten aanleggen | 9 | 13 / 94.3 | – |
| `/elektra/inductiekookplaat/` | nl | Inductiekookplaat laten aansluiten | 65 | 154 | C: inductiekookplaat laten aansluiten | 5 | 19 / 91.7 | title > 60 |
| `/elektra/keukenvoorbereiding/` | nl | Elektra voorbereiden voor uw nieuwe keuken | 67 | 155 | C: elektra keuken voorbereiden | 6 | 14 / 71.3 | title > 60 |
| `/elektra/renovatie/` | nl | Elektra aanleggen en renovatie | 66 | 148 | C: elektra renovatie / installatie vernieuwen | 4 | 1 / 2.0 | title > 60 |
| `/elektra/tuinverlichting/` | nl | Tuinverlichting en buitenstopcontacten aanleggen | 62 | 159 | C: tuinverlichting laten aanleggen | 3 | 21 / 88.9 | title > 60; descr. > 155 |
| `/elektra/verlichting/` | nl | Verlichting aanleggen in huis of bedrijfspand | 67 | 143 | C: verlichting laten aanleggen | 4 | 38 / 84.0 | title > 60 |
| `/kennisbank/` | nl | Kennisbank: uw meterkast en installatie uitgelegd | 47 | 135 | I: kennisbank (overzicht) | 5 | 4 / 51.3 | – |
| `/kennisbank/1-fase-of-3-fase/` | nl | 1-fase of 3-fase: wat heb ik, en wanneer moet ik verzwaren? | 50 | 131 | I: 1-fase of 3-fase herkennen | 10 | – | 0 vertoningen |
| `/kennisbank/aardlekschakelaar-valt-uit/` | nl | De aardlekschakelaar valt steeds uit: zo vindt u de oorzaak | 56 | 152 | I: aardlekschakelaar valt steeds uit | 5 | – | 0 vertoningen |
| `/kennisbank/inductie-koken-aparte-groep/` | nl | Inductie koken: heeft u een aparte groep nodig? | 47 | 133 | I: inductie aparte groep nodig? | 6 | – | 0 vertoningen |
| `/kennisbank/meterkast-geschikt-laadpaal-thuisbatterij/` | nl | Is mijn meterkast geschikt voor een laadpaal of thuisbatterij? | 50 | 126 | I: meterkast geschikt voor laadpaal/batterij | 9 | 4 / 67.0 | – |
| `/kennisbank/wat-zit-er-in-mijn-meterkast/` | nl | Wat zit er in mijn meterkast? | 50 | 129 | I: wat zit er in de meterkast | 12 | – | 0 vertoningen |
| `/keurmerk/` | nl | Keurmerk en normen: NEN 3140 en NEN 1010 | 56 | 130 | I/T: NEN 3140 en NEN 1010 (vertrouwen) | 15 | 24 / 32.5 | – |
| `/laadpaal/` | nl | Laadpaal laten installeren in Utrecht, Amersfoort en Amsterdam | 59 | 152 | C: laadpaal installeren | 9 | 109 / 74.7 | – |
| `/laadpaal/zakelijk-verrekenen/` | nl | Laadpaal thuis met zakelijke verrekening | 68 | 152 | C: laadpaal zakelijk verrekenen | 2 | 19 / 71.0 | title > 60 |
| `/meterkast/` | nl | Meterkast en groepenkast in Utrecht, Amersfoort en Amsterdam | 53 | 141 | C: meterkast/groepenkast (overzicht) | 11 | 42 / 84.0 | – |
| `/meterkast/3-fase/` | nl | Meterkast voorbereiden op 3-fase | 70 | 146 | C: meterkast 3-fase / verzwaren | 8 | 60 / 77.0 | title > 60 |
| `/meterkast/extra-groep/` | nl | Extra groep aanleggen voor uw zware apparaten | 67 | 142 | C: extra groep laten aanleggen | 7 | – | title > 60; 0 vertoningen |
| `/meterkast/groepenkast-uitbreiden/` | nl | Groepenkast uitbreiden in Utrecht, Amersfoort en Amsterdam | 60 | 150 | C: groepenkast uitbreiden | 7 | 43 / 75.3 | – |
| `/meterkast/groepenkast-vervangen/` | nl | Groepenkast vervangen in Utrecht, Amersfoort en Amsterdam | 59 | 151 | C: groepenkast vervangen | 6 | 30 / 80.3 | – |
| `/over/` | nl | Over AET Solutions | 24 | 152 | T: over het bedrijf | 1 | – | 0 vertoningen |
| `/privacyverklaring/` | nl | Privacyverklaring | 33 | 124 | T: privacy | 18 | – | 0 vertoningen |
| `/stage/` | nl | Stage lopen bij een erkend leerbedrijf in de elektrotechniek | 51 | 153 | T: stage elektrotechniek | 3 | 8 / 9.5 | – |
| `/thuisbatterij/` | nl | Complete thuisbatterij-installatie | 63 | 148 | C: thuisbatterij installeren | 9 | 67 / 85.4 | title > 60 |
| `/zakelijk/` | nl | Onderaanneming elektrotechniek, per klus of per project | 56 | 145 | C: elektromonteur inhuren / onderaanneming | 4 | 13 / 57.7 | – |

### 3.2 Bevindingen

| # | Probleem | Bewijs |
|---|---|---|
| C1 | **12 indexeerbare url's zonder vertoningen:** 4 NL-kennisbankartikelen (`wat-zit-er-in-mijn-meterkast`, `1-fase-of-3-fase`, `aardlekschakelaar-valt-uit`, `inductie-koken-aparte-groep`), `/over/`, `/privacyverklaring/`, `/meterkast/extra-groep/`, `/en/business/` en 4 Engelse meterkastsubpagina's. Of ze geïndexeerd zijn, blijkt niet uit de export. | GSC Pagina's vs. sitemap |
| C2 | **Engelse artikelen sterk, Nederlandse tegenhangers zwak.** Een Engels artikel ranking op pos. 5–11, het Nederlandse equivalent heeft 0–4 vertoningen. Waarschijnlijke oorzaken (INSCHATTING): het Nederlandse zoekveld is concurrerender en de pagina's zijn pas 3 weken oud. Verwisseling door hreflang is technisch uitgesloten, de tags kloppen. | GSC + build |
| C3 | **Mogelijke kannibalisatie (zelfde hoofdintentie op twee pagina's):** (a) `/elektra/inductiekookplaat/` vs. `/kennisbank/inductie-koken-aparte-groep/`, en in het Engels induction-hob (pos. 24,4) vs. induction-hob-separate-circuit (pos. 11,3); (b) `/meterkast/3-fase/` (60 vertoningen, pos. 77) vs. `/kennisbank/1-fase-of-3-fase/` (0) — informatieve zoekopdrachten als "wat is 3 fase aansluiting" en "heb ik een 3 fase aansluiting" landen waarschijnlijk op de dienstpagina; (c) `/meterkast/` vs. `/meterkast/groepenkast-vervangen/` en `-uitbreiden/` voor "groepenkast …"-zoekopdrachten. De export bevat geen zoekopdracht × pagina, dus dit is een INSCHATTING op basis van thema en paginacijfers. | GSC Zoekopdrachten + Pagina's |
| C4 | **Zoekopdrachten buiten het werkgebied.** Werkgebied op de site: Utrecht, Amersfoort, Amsterdam, Nieuwegein, Zeist, Houten, Veenendaal, Hilversum, Woerden. Google test de site voor: Beverwijk (35 vertoningen), Purmerend (20), Heemskerk (19), Zutphen (7), Heerenveen (6), en met 1–2 vertoningen Den Bosch, Gouda, Rotterdam, Tilburg, Voorburg, Barendrecht, Uitgeest. Binnen het werkgebied: Utrecht (220), Amersfoort (31), De Meern (17), Hilversum (14), Duivendrecht (5), Amstelveen (2). Waarschijnlijke oorzaak (INSCHATTING): de vermelding "zakelijk landelijk". Dit vraagt een besluit, geen plaatspagina's. | GSC Zoekopdrachten |
| C5 | **Informatieve NEN-zoekopdrachten scoren relatief goed** (thema gem. pos. 39,8): "installatieverantwoordelijke wetgeving" pos. 8,2, "is nen 3140 verplicht" pos. 2, "nen 3140" pos. 20,2. "installatieverantwoordelijke inhuren" (7 vertoningen) is commercieel. **Let op:** de site mag geen IV-bevoegdheid (installatieverantwoordelijke) claimen; de kwalificatie is NEN 3140 VP (FIX.md). | GSC |
| C6 | **Engelse zoekopdrachten van buiten Nederland met weinig commerciële waarde:** "rcd keeps tripping", "rcd tripping" en "residual current device…" (samen 36 vertoningen, gem. pos. 73,4), vooral uit het VK (73 vertoningen) en andere landen. Er hoeft niets aan te gebeuren, maar het is geen prioriteit. | GSC Landen + Zoekopdrachten |
| C7 | `/over/` en `/algemene-voorwaarden/` krijgen in de hoofdinhoud maar 1 interne link (wel in de footer). `/laadpaal/zakelijk-verrekenen/` krijgt er 2. | Inventaris |
| C8 | Er staan geen prijzen, praktijkvoorbeelden of reviews op de site (bewust, regel 0). Dat beperkt de overtuigingskracht van de commerciële pagina's. | `site.config.json`, `content/*.json` |

## 4. Search Console-analyse

### 4.1 Totalen en trend
| Periode | Vertoningen | Klikken | Opmerking |
|---|---|---|---|
| 11–19 nov. | 20 | 2 | Posities 1–2 (merk), daarna 41–77 |
| 20–23 nov. | 168 | 0 | Pos. 50–70 |
| 24 nov.–1 dec. | 682 | 3 | 63–101 vertoningen/dag, pos. 51–64 |
| **Totaal** | **870** | **5** | CTR 0,6 % |

De zoekopdrachten-tab telt 607 vertoningen; de overige 263 vallen onder anonieme zoekopdrachten die Google niet toont.

### 4.2 Apparaten en landen
- **Apparaten:** desktop 595 vertoningen (pos. 65,2, 1 klik), mobiel 253 (pos. 38,0, 4 klikken), tablet 22. Mobiel staat hoger en levert de meeste klikken.
- **Landen:** Nederland 631 vertoningen (pos. 68,8, 2 klikken), VK 73 (pos. 24,8, 2 klikken), daarna Australië 21, VS 16, India 16. De rest heeft 1–12 vertoningen.

### 4.3 Thema's (zoekopdrachten gegroepeerd)
| Thema | Vertoningen | Klikken | Gem. positie | Zoekopdrachten |
|---|---|---|---|---|
| Laadpaal | 139 | 0 | 75,8 | 13 |
| Groepenkast/meterkast | 127 | 0 | 78,2 | 32 |
| Thuisbatterij | 66 | 0 | 86,6 | 7 |
| Verlichting | 47 | 0 | 84,0 | 8 |
| 3-fase | 42 | 0 | 75,0 | 19 |
| Elektricien algemeen | 37 | 0 | 81,2 | 8 |
| Inductie/keuken/kookgroep | 36 | 0 | 80,5 | 15 |
| RCD/aardlek (vooral Engels) | 36 | 0 | 73,4 | 18 |
| NEN/IV | 33 | 0 | 39,8 | 10 |
| Renovatie/elektra | 27 | 0 | 71,6 | 7 |
| Merk ("aet …") | 9 | 1 | 9,0 | 5 |

### 4.4 Gevraagde analyses
- **Veel vertoningen, weinig klikken:** `/laadpaal/` (109, 0 klikken, pos. 74,7), `/en/knowledge-base/induction-hob-separate-circuit/` (71, 0 klikken, **pos. 11,3**), `/thuisbatterij/` (67, pos. 85,4), `/meterkast/3-fase/` (60, pos. 77,1), `/en/knowledge-base/whats-in-my-meter-cupboard/` (50, 0 klikken, **pos. 8,8**). Echt CTR-potentieel (posities rond pagina 1) is er nu alleen bij de Engelse kennisbank en `/en/standards/`. Bij de Nederlandse pagina's verklaart de positie het gebrek aan klikken, niet de title of description.
- **Commerciële zoekwoorden met lage posities:**
  - laadpaal installateur utrecht (47 / 72,0);
  - laadpaal installeren utrecht (45 / 79,4);
  - thuisbatterij installateur utrecht (33 / 87,0);
  - groepenkast vervangen utrecht (32 / 81,8);
  - groepenkast uitbreiden utrecht (25 / 77,2);
  - verlichting aanleggen utrecht (19 / 74,9);
  - laadpaal installeren amersfoort (16 / 73,4);
  - thuisbatterij amersfoort (13 / 84,9).
- **Pagina's die elkaar mogelijk beconcurreren:** zie C3.
- **Sterke Engelse artikelen:** whats-in-my-meter-cupboard (pos. 8,8), induction-hob-separate-circuit (11,3), meter-cupboard-ready-for-ev-charger-or-home-battery (5,7, 1 klik), `/en/standards/` (8,8, 1 klik), `/en/fuse-box/` (13,0), `/en/about/` (17,7, 1 klik).
- **Zwakke Nederlandse equivalenten:**
  - `/kennisbank/wat-zit-er-in-mijn-meterkast/`, `/kennisbank/inductie-koken-aparte-groep/` en `/kennisbank/1-fase-of-3-fase/` hebben 0 vertoningen;
  - `/kennisbank/meterkast-geschikt-laadpaal-thuisbatterij/` heeft 4 vertoningen (pos. 67);
  - `/keurmerk/` heeft 24 vertoningen (pos. 32,5), tegenover `/en/standards/` op pos. 8,8.
- **Zoekintenties zonder passende pagina:**
  - "installatieverantwoordelijke inhuren" en "installatieverantwoordelijke wetgeving": alleen een pagina maken als de eigenaar IV-dienstverlening aantoonbaar kan leveren ({{TODO}}). Anders hoogstens informatief, zonder claim.
  - "nen 3140" / "wat is nen 3140" / "is nen 3140 verplicht": er is geen informatief NEN 3140-artikel; `/keurmerk/` dekt het deels.
  - Kosten-zoekopdrachten ("meterkast verzwaren naar 3 fase kosten", "tuinverlichting aanleggen kosten", "wat kost een 3 fase aansluiting") vragen om prijsinformatie. Die mag niet worden gepubliceerd zonder aangeleverde prijzen ({{TODO: prijsindicaties toegestaan?}}); de prijsopbouw staat er al.
  - "hoe ziet een 3 fase meterkast eruit" / "hoe herken je 3 fase meterkast": wordt gedekt door `/kennisbank/1-fase-of-3-fase/`, die nog geen vertoningen heeft.

## 5. Zoekwoord-URL-mapping

Eén primaire intentie per url. Zoekwoorden komen uit de export (met vertoningen / gemiddelde positie). Secundaire zoekwoorden zijn varianten uit dezelfde export. De mapping is een voorstel voor fase 3; er is nog niets aangepast.

| URL | Primaire intentie | Zoekopdrachten uit de export (vert. / pos.) |
|---|---|---|
| `/` | elektricien + regio, merk | aet solutions (5 / 3,2), elektricien de meern (17 / 95,6), elektricien duivendrecht (5 / 81,8), electrical house (7 / 56,4) |
| `/laadpaal/` | laadpaal installeren + regio | laadpaal installateur utrecht (47 / 72,0), laadpaal installeren utrecht (45 / 79,4), laadpaal installeren amersfoort (16 / 73,4), laadpaal meterkast (1 / 42) |
| `/laadpaal/zakelijk-verrekenen/` | laadpaal zakelijk verrekenen | laadkosten verrekenen (8 / 98,4), laadpaal zakelijk verrekenen (4 / 58,5), zakellijke laadpaal (4 / 55,5), laadpaal thuis zakelijk verrekenen (1 / 100) |
| `/thuisbatterij/` | thuisbatterij installeren + regio | thuisbatterij installateur utrecht (33 / 87,0), thuisbatterij amersfoort (13 / 84,9), thuisbatterij installeren utrecht (11 / 83,1), thuisbatterij utrecht (6 / 92,3), batterijopslag utrecht/amersfoort (1+1) |
| `/meterkast/` | meterkast/groepenkast (overzicht) | meterkast uitbreiden (2 / 33), groepenkast laadpalen (2 / 82,5), meterkast aanpassen voor laadpaal (1 / 61) |
| `/meterkast/groepenkast-vervangen/` | groepenkast vervangen | groepenkast vervangen utrecht (32 / 81,8), groepenkast vervangen gouda (2 / 89,5), groepenkast vervangen bedrijfspand (1 / 92), installatie/nieuwe groepenkast + plaatsnaam (4 × 1) |
| `/meterkast/groepenkast-uitbreiden/` | groepenkast uitbreiden | groepenkast uitbreiden utrecht (25 / 77,2), groepenkast uitbreiden purmerend (18 / 89,1), groepenkast uitbreiden (1 / 40), overige plaatsen (16, o.a. Heerenveen 6, Zutphen 6) |
| `/meterkast/extra-groep/` | extra groep laten aanleggen | extra groep aanleggen heemskerk (3 / 87,3) |
| `/meterkast/3-fase/` | meterkast 3-fase / verzwaren (commercieel) | meterkast 3 fase (9 / 91,8), 3 fase aansluiting heemskerk (16 / 83,9), 3 fase aansluiting beverwijk (9 / 88,9), nieuwe meterkast 3 fasen (1 / 86), meterkast verzwaren naar 3 fase kosten (1 / 73), krachtstroom aanleggen utrecht (1 / 60) |
| `/kennisbank/1-fase-of-3-fase/` | 1-fase of 3-fase herkennen (informatief) | wat is 3 fase aansluiting, heb ik een 3 fase aansluiting, hoe herken je 3 fase meterkast, hoe ziet een 3 fase meterkast eruit, 3 fase aansluiting kleuren, drie fasen aansluiting (elk 1–2 / 29–90) |
| `/elektra/inductiekookplaat/` | inductiekookplaat laten aansluiten | inductiekookplaat aansluiten beverwijk (8 / 98,3), kookgroep aansluiten beverwijk (5 / 99,2), fornuisgroep installeren, aansluiting fornuis, kookgroep aanleggen (elk 1) |
| `/kennisbank/inductie-koken-aparte-groep/` | inductie aparte groep nodig? (informatief) | (nog geen NL-vertoningen); EN: induction hob power supply (2 / 35), do induction stoves require special wiring (1 / 11) |
| `/elektra/keukenvoorbereiding/` | elektra keuken voorbereiden | elektrische installatie keuken (9 / 85,6), keuken elektra (2 / 76), elektra aanleggen in keuken (1 / 39), stopcontact in keuken aansluiten (1 / 36) |
| `/elektra/verlichting/` | verlichting laten aanleggen | verlichting aanleggen utrecht (19 / 74,9), verlichting aanleggen hilversum (14 / 99,3), verlichting laten plaatsen (5 / 90,4) |
| `/elektra/tuinverlichting/` | tuinverlichting laten aanleggen | elektra aanleggen tuin (6 / 92,7), tuinverlichting aan laten leggen (3 / 96,3), tuinverlichting laten aanleggen (2 / 89), tuinverlichting aanleggen kosten (2 / 95) |
| `/elektra/renovatie/` | elektra renovatie | renovatie elektrische installatie (2 / 3,5), renovatie elektrotechnische installatie (2 / 6,0), elektrische installatie renovatie (1 / 3), elektra aanleggen beverwijk (13 / 94,3) |
| `/elektra/` | elektra laten aanleggen (overzicht) | — (secundair: elektra aanleggen + regio) |
| `/zakelijk/` | elektromonteur inhuren / onderaanneming / utiliteit | elektrotechnisch installateur utiliteitsbouw projecten nederland (2 / 7,0), elektrotechnisch onderhoud utiliteitsgebouw (2 / 61), installatieverantwoordelijke inhuren (7 / 83,6) — zie C5 |
| `/keurmerk/` | NEN 3140 / NEN 1010 (vertrouwen, informatief) | nen 3140 (6 / 20,2), nen 1010 (5 / 66), nen1010 (2 / 6), is nen 3140 verplicht (1 / 2), wat is nen 3140 (1 / 78), installatieverantwoordelijke wetgeving (5 / 8,2) |
| `/kennisbank/aardlekschakelaar-valt-uit/` | aardlekschakelaar valt uit (informatief) | NL: geen; EN-tegenstuk: rcd keeps tripping (8 / 74,4) e.a. |
| `/kennisbank/wat-zit-er-in-mijn-meterkast/` | wat zit er in de meterkast (informatief) | hoe werkt een stoppenkast (2 / 60), 3 fase stoppenkast (1 / 15), meterkast in het engels (1+1) |
| `/stage/` | stage elektrotechniek | — (8 vertoningen op de pagina, pos. 9,5) |

## 6. Risico's

| # | Risico | Gevolg | Maatregel |
|---|---|---|---|
| R1 | Te vroeg ingrijpen op basis van 21 dagen data | Wijzigingen op ruis; ranking verandert nog vanzelf | Fase 2 (techniek) kan direct. Inhoudelijke herschrijvingen (fase 3) pas na nog 3–4 weken data, of beperkt tot titles en interne links. |
| R2 | Url's wijzigen voor "betere" zoekwoorden | Verlies van de opgebouwde vertoningen; GitHub Pages kent geen echte 301 | Geen url-wijzigingen (masterplan regel 0). |
| R3 | Plaatspagina's voor Beverwijk, Purmerend en dergelijke | Dunne of dubbele content, mogelijke penalty, en werk buiten het werkgebied | Eerst een werkgebiedbesluit; geen plaatspagina's zonder echt project. |
| R4 | Claims rond installatieverantwoordelijke (IV) | Onjuiste kwalificatieclaim (in strijd met FIX.md) | Alleen met aangeleverd bewijs. |
| R5 | Openbare repository | Concurrenten kunnen SEO-strategie en GSC-cijfers in dit rapport lezen | Besluit eigenaar: rapport wel, ruwe export niet. Eventueel later een privérepo (vereist een betaald GitHub-abonnement voor Pages). |
| R6 | Masterplan sectie 10 heropent eerder genomen besluiten (werkgebied 12-11, Amsterdam, garantie 12 maanden via FIX.md) | Site en masterplan lopen uiteen | De site volgt nu de eerdere besluiten. Herbevestiging staat in hoofdstuk 8. |
| R7 | Technische claims in de bestaande teksten (kW-waarden, 16 A, 3x25 A, zones) | Onjuiste info wordt als feit gelezen | In fase 3/4 een `REVIEW`-markering waar de eigenaar nog niet heeft bevestigd. De bestaande cijfers komen uit `content/bronnen.md`. |

## 7. Prioriteiten

| Prio | Actie | Fase | Waarom |
|---|---|---|---|
| 1 | Https-afdwinging en www-redirect controleren (T1, T2) | Eigenaar (hosting) | Dubbele indexatie van http en https |
| 2 | Google Bedrijfsprofiel koppelen: link in config → `sameAs`, reviewlink (T6, T7) | 2 | Merk en lokale vindbaarheid; profiel bestaat al |
| 3 | Te lange titles inkorten, één scheidingsteken, dienst + regio vooraan (T3, T4) | 2 | Afgekapte titles in de zoekresultaten |
| 4 | URL-inspectie en indexering aanvragen voor de 12 url's zonder vertoningen (C1) | Eigenaar (Search Console) | Indexatiestatus is onbekend |
| 5 | Kannibalisatie scheiden: dienstpagina commercieel, kennisbank informatief, met een duidelijke wederzijdse link (C3) | 3 | Eén pagina per hoofdintentie |
| 6 | NL-kennisbank versterken naar het voorbeeld van de sterke EN-artikelen: titles en lead op de NL-zoekintentie, interne links vanuit de dienstpagina's (C2) | 4 | De artikelen bestaan, maar ze worden nog niet gevonden |
| 7 | Sitemap-lastmod per pagina (T5) | 2 | Betrouwbaarder signaal voor Google |
| 8 | Besluiten over werkgebied, prijzen en praktijkvoorbeelden (C4, C8) | Eigenaar | Bepaalt fase 3 |
| 9 | Eventueel een informatief NEN 3140-artikel, zonder IV-claim (C5) | 4 (na akkoord) | Er zijn al posities 2–20 op NEN-zoekopdrachten |

## 8. Handmatige acties voor de eigenaar

**Hosting (GitHub)**
- [ ] GitHub → repository AET → Settings → Pages: "Enforce HTTPS" aanzetten (of controleren dat het aanstaat).
- [ ] DNS bij je domeinregistrar: `www` als CNAME naar `aminetaoil-wq.github.io` (als dat nog niet zo is).
- [ ] Test in je browser: `http://aet-solutions.nl`, `http://www.aet-solutions.nl` en `https://www.aet-solutions.nl` moeten alle drie uitkomen op `https://aet-solutions.nl/`.

**Google Search Console**
- [ ] Sitemaps: `sitemap.xml` ingediend en status "Geslaagd"? (56 url's)
- [ ] URL-inspectie en "Indexering aanvragen" voor: `/kennisbank/wat-zit-er-in-mijn-meterkast/`, `/kennisbank/1-fase-of-3-fase/`, `/kennisbank/aardlekschakelaar-valt-uit/`, `/kennisbank/inductie-koken-aparte-groep/`, `/meterkast/extra-groep/`, `/over/`.
- [ ] Rapport "Pagina's" (indexering): staan er url's op "Gecrawld, momenteel niet geïndexeerd" of "Gevonden, momenteel niet geïndexeerd"? Zo ja, deel de lijst.
- [ ] Over 3–4 weken een nieuwe export, liefst met de dimensie **Pagina + Zoekopdracht**, zodat kannibalisatie (C3) met data kan worden bevestigd.

**Google Bedrijfsprofiel**
- [ ] Deellink sturen (voor `sameAs` en de reviewlink).
- [ ] Controleren: naam AET Solutions, categorie Elektricien, servicegebied (geen adres tonen), website `https://aet-solutions.nl/`, e-mailadres, diensten (laadpaal, thuisbatterij, groepenkast, elektra).
- [ ] Na elke klus om een review vragen; het sjabloon staat in `docs/mailsjablonen.md`.

**Te herbevestigen besluiten (masterplan sectie 10)**
- [ ] Particulier werkgebied: nu Utrecht, Amersfoort, Amsterdam + Nieuwegein, Zeist, Houten, Veenendaal, Hilversum, Woerden (besluit 12-11). Blijft dit zo? Wat doen we met de zoekvraag uit Beverwijk, Purmerend en Heemskerk?
- [ ] Amsterdam opnemen: staat er nu in (besluit 12-11). Bevestigen.
- [ ] Garantie: de site zegt **12 maanden** (FIX.md, artikel 9 algemene voorwaarden). Het masterplan noemt "12 of 24". Bij 24 moet de site worden aangepast.
- [ ] Prijsindicaties publiceren: ja/nee + bedragen.
- [ ] Praktijkvoorbeelden aanleveren (met toestemming van de klant).
- [ ] Kwalificatieregels: FIX.md blijft leidend ("gediplomeerd, ervaren NEN 3140 Vakbekwaam Persoon", geen "gecertificeerd", geen IV-claim).

## 9. Aanbevelingen per volgende fase

**Fase 2 — Technisch** (kan direct na akkoord; raakt de inhoud niet)
- Titles van de 9 te lange NL-pagina's inkorten tot ≤ 60 tekens; description tuinverlichting tot ≤ 155.
- `sameAs` en de reviewlink zodra de profiellink er is.
- Sitemap: `lastmod` per pagina op basis van de laatste wijziging (bijv. git-datum van de bronbestanden), optioneel met `xhtml:link`-alternates.
- JSON-LD: één consistente `Electrician`-beschrijving per taal (T8) en controleren met de Rich Results Test.
- Https/www staat in de handmatige acties; daarvoor is geen codewijziging nodig.

**Fase 3 — Commerciële content** (bij voorkeur na een nieuwe export met pagina × zoekopdracht)
- Volgorde volgens het masterplan: home, laadpaal, thuisbatterij, meterkast, groepenkast vervangen, uitbreiden, 3-fase, inductie.
- Per pagina de primaire intentie uit hoofdstuk 5 aanhouden. Dienstpagina's commercieel ("laten aansluiten/installeren + regio"), informatieve vragen naar de kennisbank.
- Geen nieuwe prijzen of projecten ({{TODO}}); geen plaatspagina's.

**Fase 4 — Nederlandse kennisbank**
- **Correctie op het masterplan:** de Nederlandse artikelen bestaan al. De opdracht is ze **versterken**, niet opnieuw maken: titles en lead op de Nederlandse zoekvragen ("hoe herken je een 3 fase meterkast", "heb ik een aparte groep nodig voor inductie"), en links vanuit de bijbehorende dienstpagina's.
- Eventueel nieuw: een informatief artikel over NEN 3140 (zonder IV-claim; technische inhoud met `REVIEW`).
- Engelse url's blijven ongewijzigd.

**Fase 5 — Interne links**
- Dienst ↔ kennisbank wederzijds koppelen per intentiepaar (inductie, 3-fase, meterkast, laadpaal/batterij).
- `/over/` en `/laadpaal/zakelijk-verrekenen/` vaker vanuit de hoofdinhoud linken.
- Er zijn geen verweesde pagina's en geen dode links. Er is één bewuste doorverwijzing, die niet in de sitemap staat.

**Fase 6 — Validatie**
- `node tools/build.js` en `node tools/check.js .`, Playwright-sweep (taalknop, formulieren, mobiel), Lighthouse en een Rich Results-test. Daarnaast de GSC-cijfers vergelijken met deze nulmeting (hoofdstuk 4).
