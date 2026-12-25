# Ronde 5, fase 0: inspectie

25 december 2026 · gemeten op commit `aa82bf8` (gelijk aan de live site) · de tabellen beschrijven de stand vóór wijziging

Na de inspectie zijn op verzoek van de eigenaar twee besluiten verwerkt: e-mailadres (B2) en garantie (B1). Verder is er niets aan de site gewijzigd.

Status per regel: **Gevonden** = de tekst staat er (vrijwel) zo · **Al aangepast** = het probleem bestaat niet meer · **Anders** = de huidige tekst wijkt af van "Nu" in RONDE5.md.

## 1. Botsingen met eerdere besluiten

| # | RONDE5.md zegt | Eerder besluit / huidige stand | Advies |
|---|---|---|---|
| B1 | 24 maanden garantie, "tekst uit FIX.md" | FIX.md zegt juist 12 maanden, op basis van artikel 9 van de algemene voorwaarden. De site zegt 12 op `/`, `/algemene-voorwaarden/` en de Engelse versies. | **Besloten 25-12: 24 maanden.** Verwerkt op de site (NL en EN). De eigenaar past artikel 9 in de eigen algemene voorwaarden aan vóór publicatie; anders spreken site en voorwaarden elkaar tegen. |
| B2 | Overal `info@aet-solutions.nl` | Op 4 december op verzoek van de eigenaar gewijzigd van info@ naar `AET-Works@hotmail.com`. Staat op alle 59 pagina's. | **Besloten 25-12: info@aet-solutions.nl.** Verwerkt op alle 59 pagina's. Vóór publicatie testen of de mailbox mail ontvangt: alle formulieren gaan naar dit adres. |
| B3 | "Diploma en certificaat zijn op aanvraag in te zien" op de normenpagina | In november op verzoek van de eigenaar verwijderd. Op `/zakelijk/` staat bij "Documenten op aanvraag" nog "Diploma en NEN 3140 VP-certificaat". | Niet terugzetten op de normenpagina. Op zakelijk laten staan: opdrachtgevers vragen erom. |
| B4 | "Bel direct", telefoon volgens FIX.md | FIX.md: telefoon en WhatsApp niet tonen. | Knop blijft "Bel mij terug". |
| B5 | Foto's direct meesturen (upload of WhatsApp) | Geen van beide bestaat. Formspree ondersteunt uploads alleen op betaalde plannen; WhatsApp staat uit. | "Foto's per e-mail" laten staan tot er een keuze is. |
| B6 | SBB weg bij de vinkjes, elders alleen met link naar het register | Erkenning gecontroleerd op 15 november. | Weghalen bij de vinkjes op de homepage; blijft op `/stage/`, `/over/` en in de footer. Link toevoegen als de eigenaar die aanlevert. |
| B7 | ABB als tekst, tenzij officieel logo | Huidig ABB-logo komt van seeklogo.com, dat van Schneider van Wikimedia. | ABB als tekst. Voor Schneider geldt hetzelfde bezwaar. |
| B8 | SEO-masterplan v5.1 is leidend voor H1 en titles | Alleen v5.0 is aangeleverd, met de mapping uit `docs/SEO-AUDIT-REPORT.md`. | Verder werken met die mapping, tenzij v5.1 wordt aangeleverd. |

## 2. Per pagina

### Home (`/`)
| Blok | Status | Huidige stand |
|---|---|---|
| Hero kop | Gevonden | "Elektrotechniek, goed geregeld. Van meterkast tot thuisbatterij." |
| Hero tekst | Anders | De "Nu"-tekst staat in het blok Over AET Solutions, niet in de hero. In de hero: "Vakkundige installatie. Duidelijke afspraken. Eén aanspreekpunt. …" |
| Hero knoppen | Anders | Hero: "Maak een afspraak" en "Bel mij terug". "Meer over AET Solutions" staat een blok lager. |
| Kop vertrouwensblok | Gevonden | "Waarom AET Solutions" (zonder vraagteken) |
| Vinkjes 1 t/m 4 | Gevonden | Alle vier aanwezig |
| Vinkje 5, garantie | Nieuw | Hangt af van B1 |
| Normenblok kop, teksten, link | Gevonden | Alle vier; "Meer lezen" als knop komt alleen hier voor |
| Dienstenkop | Gevonden | |
| Uitgelicht thuisbatterij | Al aangepast (deels) | "meterkastcheck" staat er al goed; aanleiding salderen en betere linktekst ontbreken |
| Blok Elektra | Anders | Al één lopende zin; utiliteitsbouw staat er nog tussen |
| Blok Meterkast | Gevonden | "Groepenkast installatie", "Groepenkast uitbreiding", "Extra groep" |
| Blok Laadpaal & thuisbatterij | Gevonden | Link naar thuisbatterij ontbreekt |
| Werkwijze 1, 3, 4 | Gevonden | Stap 3 eindigt al op "Meerwerk alleen na uw akkoord" |
| Zakelijk blok | Anders | "thuisbatterijen" staat al goed; zin zonder werkwoord en vage linktekst zijn er nog |
| Contact, FAQ garantie | Gevonden | Zie B1 en B2 |

### Thuisbatterij (`/thuisbatterij/`)
| Blok | Status | Huidige stand |
|---|---|---|
| H1 + intro | Gevonden | "Complete thuisbatterij-installatie"; geen regio, geen aanleiding |
| "Wat verandert er op 1 januari 2027?" | Gevonden | Is over 7 dagen verouderd |
| 50%-regel tot 2030 | Gevonden, bron ontbreekt | Niet in `content/bronnen.md`. Wel te onderbouwen: [NJB over de wet](https://www.njb.nl/wetgeving/staatsbladen/einde-salderingsregeling/). Kan blijven, met bron. |
| Jargon, stijve zinnen | Gevonden | "tot op de centimeter", "nemen de batterij in bedrijf", "Beloftes over terugverdientijd doen wij niet" |
| FAQ-links, verwante diensten, formulier | Gevonden | Geen links in de FAQ; foto's per e-mail (B5) |

### Laadpaal (`/laadpaal/`)
| Blok | Status | Huidige stand |
|---|---|---|
| H1 | Anders | Heeft al een regio, maar drie plaatsnamen |
| "Wat doen wij?" en "Wat kunt u vooraf voorbereiden?" | Al aangepast | Blokken bestaan niet meer |
| VvE | Gevonden | Niet uitgeschreven |
| FAQ | Al aangepast (deels) | Er staan 5 vragen. Nog niet: kosten, load balancing, huur/VvE, duur, garantie |

### Meterkast (`/meterkast/` en subpagina's)
| Blok | Status | Huidige stand |
|---|---|---|
| Intro | Al aangepast | "Hart van de installatie" komt niet meer voor; H1 heeft drie plaatsnamen |
| Jargon | Gevonden | "groep" wordt niet uitgelegd |
| Links naar laadpaal/thuisbatterij | Gevonden | Alleen via het blok onderaan, niet in de tekst |
| Linkteksten | Gevonden | Woordenlijst toepassen |

### Elektra (`/elektra/`)
| Blok | Status | Huidige stand |
|---|---|---|
| H1, dubbele vinkjes, perilex | Gevonden | |
| Kapotte ankers | Al aangepast | Links gaan naar `/#faq` enz.; linkcheck 0 fouten |
| Bedrijfspanden | Gevonden | Kop "Elektra in bedrijfspanden" |

### Contact (`/contact/`)
| Blok | Status | Huidige stand |
|---|---|---|
| Contactgegevens | Gevonden | Alleen e-mail (B4) |
| Voordelen, formulierlabels | Gevonden | |
| Privacyzin dubbel | Anders | Twee formulieren met elk een eigen zin. Advies: beide houden, elk hoort bij zijn formulier. |

### Normen (`/keurmerk/`)
| Blok | Status | Huidige stand |
|---|---|---|
| Naam, H1, menu | Gevonden | Advies: naam wijzigen, URL houden. GitHub Pages kent geen echte 301. |
| "gecertificeerd" in meta en bullet | Al aangepast | 0 treffers op de hele site |
| je-vorm, "Kabeldikte …", "Wij werken spanningsloos …" | Gevonden | {{CHECK: "Wij schakelen de stroom uit voordat wij werken" is absoluut; meten gebeurt onder spanning. Klopt dit altijd?}} |
| SBB | Gevonden | Zie B6 |

### Zakelijk (`/zakelijk/`)
| Blok | Status | Huidige stand |
|---|---|---|
| "zzp elektromonteur", UPS | Al aangepast | 0 treffers |
| "Ruime en brede ervaring" | Anders | Nu: "Ervaring met verdeelinrichtingen, laadpaalinstallaties, …" |
| Formulier | Al aangepast (deels) | Eigen zakelijk formulier bestaat, zonder aansluiting en zonnepanelen. Alleen "omvang" ontbreekt. |
| Herhaling CTA | Gevonden | "Project bespreken" staat er drie keer |

## 3. Zoektermen (Nederlandse pagina's)

| Term | Pagina's | Opmerking |
|---|---|---|
| hotmail | 30 (en 29 Engelse) | B2 |
| UPS · gecertificeerd · metercheck · zzp | 0 | |
| keurmerk | 30 | Menu en footer |
| meer werk | 1 | FAQ verlichting: "In een betonplafond is het meer werk". Correct Nederlands, laten staan. |
| Ik ben (formulierlabel) | 18 | |
| Meer lezen | 14 | 1 keer als knop; verder de kop "Meer lezen in de kennisbank" |
| 12 maanden | 3 | 2 keer garantie, 1 keer bewaartermijn in de privacyverklaring (laten staan) |
| één vast aanspreekpunt | 3 | `/`, `/over/`, `/zakelijk/` |
| eenmanszaak | 1 | `/algemene-voorwaarden/`, bij de bedrijfsgegevens |
| Maak een afspraak | 30 | Wordt "Offerte aanvragen" |

## 4. Eerste visuele indruk (uitwerking in fase 3)

- **Mobiel, eerste scherm:** kop en oranje knop zijn op alle dienstpagina's zichtbaar zonder scrollen. Op `/contact/` staat de knop onder het terugbelformulier, op `/keurmerk/` pas onderaan.
- **Homepage mobiel is lang:** 12.681 px, ongeveer 15 schermen.
- **Regelbreedte desktop:** tot 99 tekens op thuisbatterij en 110 op normen. Doel is ongeveer 70.
- **Ritme:** twee keer twee blokken met dezelfde achtergrond na elkaar op de homepage (kernwaarden + over, zakelijk + merken).
- **Logo's:** merken 40 px hoog, NEN maximaal 62 px. Voldoet al.
- **Dienstkaarten:** de kaart Laadpaal & thuisbatterij is half leeg; de extra link lost dat deels op.

## 5. Screenshots

`docs/screenshots/voor/`: home, thuisbatterij, laadpaal, meterkast, contact, zakelijk, en extra elektra en normen. Elk op 390 en 1440 px breed (`-390.jpg`, `-1440.jpg`), volledige pagina. Gemaakt van de build in deze repo, omdat het domein vanuit deze omgeving niet bereikbaar is.

## 6. Los van deze ronde

1. **Formulieren gaan nog via het mailprogramma van de bezoeker.** Formspree (RONDE4) is niet uitgevoerd. Wie geen mailprogramma heeft ingesteld, kan geen aanvraag versturen.
2. **Engelse versie:** RONDE5.md noemt die niet. Voorstel: inhoudelijke wijzigingen (garantie, e-mail, salderen, knoppen) meteen meenemen, anders spreken de talen elkaar tegen.
3. **Map `shots/`** met oude testafbeeldingen staat in de repo en wordt mee gepubliceerd. Kan weg.
