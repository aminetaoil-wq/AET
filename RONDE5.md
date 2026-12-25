# AET Solutions — Ronde 5: teksten, leesbaarheid en uitstraling

Versie 1.1 · 25 december 2026 (schrijfstijl en referenties toegevoegd) · gebaseerd op de live site en de tekstreview met de eigenaar

**Gebruik:** zet dit bestand als `RONDE5.md` in de root van de website-map en typ in Claude Code:
`Lees RONDE5.md volledig. Voer Fase 0 uit en wacht op mijn akkoord.`

Deze ronde gaat over **hoe de site leest en eruitziet**. Ze loopt naast het SEO-masterplan (v5.1) en `FIX.md`. Bij overlap: de zoekwoord→URL-mapping uit het SEO-masterplan is leidend voor titles, H1's en zoektermen; deze ronde is leidend voor de lopende tekst, knoppen en opbouw.

---

## 0. Harde regels

1. **Toon:** u-vorm, korte zinnen, gewone taal. Eerst wat de klant eraan heeft, daarna pas de norm of het vakwoord als bewijs.
2. **Bedrijfsprofilering:** AET Solutions presenteert zich als professioneel bedrijf. Niet gebruiken: "één (vast) aanspreekpunt", "eenmanszaak", "zzp", "ik". Wel: "wij", "persoonlijk contact van aanvraag tot oplevering".
3. **Kwalificaties, vaste formulering:** "gediplomeerd, ervaren NEN 3140 Vakbekwaam Persoon" en "werkt volgens NEN 1010". Nooit "AET Solutions is gecertificeerd". "Keurmerk" niet als kop of claim gebruiken; NEN 1010 en NEN 3140 zijn normen.
4. **Geen UPS** op de site (bewust besluit eigenaar).
5. **Garantie:** 24 maanden op het installatiewerk; materiaal volgens fabrieksgarantie.
6. **Contact:** overal `info@aet-solutions.nl`; `AET-Works@hotmail.com` verdwijnt volledig. Telefoon en KvK volgens `FIX.md`.
7. **Verzin niets:** geen reviews, aantallen, jaartallen of prijzen die niet zijn aangeleverd.
8. **Geen redesign** van huisstijl of structuur. Visuele verbeteringen alleen binnen de bestaande kleuren en componenten (Fase 3).
9. Eén commit per pagina. Stop na elke fase en rapporteer.


### Schrijfstijl: echt, niet AI-achtig
De site moet klinken als een vakman die aan de deur uitlegt wat hij gaat doen, niet als een brochure.

**Doen**
- Wissel korte en middellange zinnen af. Mag ook eens een zin van vijf woorden.
- Concreet en praktisch: wat de klant merkt op de dag zelf (hoe lang het duurt, dat de stroom even uit gaat, wat hij moet vrijmaken). Alleen details die de eigenaar bevestigt; anders `{{CHECK: …}}`.
- Spreektaal waar het kan: "u weet vooraf wat het kost", niet "u ontvangt transparantie over de kosten".
- Eén gedachte per alinea, maximaal drie zinnen.

**Niet doen (typische AI-tekst)**
- Woorden: naadloos, ontzorgen, oplossingen op maat, in een notendop, essentieel, cruciaal, optimaal, de volgende stap, of het nu gaat om …, wij geloven dat, passie, kwaliteit staat voorop, zorgeloos.
- Gedachtestreepjes (—) als stijlmiddel; gebruik een punt of dubbele punt.
- Steeds drie dingen op een rij ("veilig, snel en betrouwbaar").
- Retorische vragen als kop boven elk blok.
- Afsluitende samenvattingszinnen die herhalen wat er net stond.
- Elke bullet laten beginnen met "Wij".

**Toets per pagina:** lees de tekst hardop. Klinkt een zin alsof niemand dat zo zou zeggen, herschrijf hem.

### Referentiesites (als voorbeeld van toon en opbouw, niets overnemen)
| Site | Wat we ervan leren |
|---|---|
| zonneplan.nl (thuisbatterij en laadpaal) | Korte, concrete claims bovenaan; praktische feiten in gewone taal (welke aansluiting nodig is, hoe zwaar een batterij is, hoe lang de installatie duurt, dat de woning kort zonder stroom zit). |
| feenstra.com | Bedrijfsgegevens, telefoon en KvK direct zichtbaar; zakelijk en rustig van toon. |
| koba-elektro.nl | Menu-opbouw, kernwaardenbalk, normen- en merkenblok, korte FAQ-antwoorden. |

Claude Code bekijkt deze sites alleen om toon, lengte en opbouw te vergelijken. Geen zinnen, koppen, afbeeldingen of cijfers overnemen. Cijfers van die sites (gewicht, duur, vermogens) alleen gebruiken als de eigenaar ze voor zijn eigen werk bevestigt.

### Woordenlijst (overal gelijk)
| Niet | Wel |
|---|---|
| meer werk, meer werk naar uw akkoord | meerwerk alleen na uw akkoord |
| metercheck | meterkastcheck |
| groepenkastinstallatie | groepenkast vervangen |
| groepenkast uitbreiding | groepenkast uitbreiden |
| extra groep | extra groep aanleggen |
| laadpaalinstallatie | laadpaal installeren |
| zakelijke verrekening | zakelijk laden verrekenen |
| vraagt een terugbelverzoek aan | vraagt ons om u terug te bellen |
| Ik ben Particulier / Bedrijf | Particulier / Zakelijk |
| Toelichting | Uw vraag of opmerking |
| Einde van de middag | Late middag |
| vaste scope | vaste omschrijving van het werk |
| Meer lezen | concrete linktekst (zie per blok) |
| Maak een afspraak / Afspraak maken (door elkaar) | overal "Offerte aanvragen" als hoofdknop |

---

## 1. Homepage

| Blok | Nu | Probleem | Nieuw |
|---|---|---|---|
| Hero kop | "Elektrotechniek, goed geregeld. Van meterkast tot thuisbatterij." | Zegt niet wat en waar. | **H1:** "Elektricien in Utrecht en omgeving" · **Sublijn:** "Groepenkast, laadpaal of thuisbatterij: u weet vooraf wat het kost, en u krijgt een installatie die bij oplevering is doorgemeten." (H1 afstemmen op de SEO-mapping) |
| Hero tekst | "...verzorgt elektrotechnische installaties voor particulieren en levert capaciteit in onderaanneming." | Zakelijk jargon schrikt particulieren af. | Weglaten; zakelijk via kleine regel onder de knoppen. |
| Hero knoppen | "Bel mij terug" · "Meer over AET Solutions" | "Meer over" levert geen aanvraag op. | Primair (oranje): **Offerte aanvragen**. Secundair: **Bel direct** (zodra telefoon live is, anders "Bel mij terug"). Daaronder kleine link: "Installatiebedrijf? Bekijk zakelijke inhuur". |
| Kop vertrouwensblok | "Waarom AET Solutions?" | Clichékop. | "Zo werken wij" |
| Vinkje 1 | "Gediplomeerd, ervaren NEN 3140 vakbekwaam persoon" | Jargon zonder voordeel. | "Veilig gewerkt: door een gediplomeerd, ervaren NEN 3140 Vakbekwaam Persoon" |
| Vinkje 2 | "Werkt volgens NEN 1010" | Idem. | "Volgens de norm aangelegd: NEN 1010, de Nederlandse standaard voor elektra" |
| Vinkje 3 | "Erkend leerbedrijf (SBB) – stage lopen" | Niet relevant voor een klant. | Verwijderen hier; naar footer/stagepagina, alleen als de erkenning in het SBB-register staat. |
| Vinkje 4 | "Meerwerk alleen na uw akkoord" | Goed. | "Geen verrassingen: meerwerk alleen na uw akkoord" |
| Vinkje 5 (nieuw) | — | Garantie ontbreekt. | "24 maanden garantie op het installatiewerk" |
| Normenblok kop | "Keurmerken en normen" / "Veilig werk volgens de geldende normen" | "Keurmerk" klopt niet; herhaalt de vinkjes. | **"Veilig en volgens de norm"** |
| Normenblok tekst NEN 3140 | "De norm voor het veilig werken aan en het beheer van elektrische installaties. De werkzaamheden ... gediplomeerd, ervaren NEN 3140 vakbekwaam persoon." | Lang en vaktaal. | "Wij werken veilig aan uw installatie, volgens de regels voor werken aan elektra." |
| Normenblok tekst NEN 1010 | "...veiligheidseisen voor het ontwerpen en aanleggen van laagspanningsinstallaties..." | "Laagspanningsinstallaties" is vaktaal. | "Elke installatie leggen wij aan volgens de Nederlandse norm, en wij meten alles door voordat we opleveren." |
| Normenblok link | "Meer lezen" | Vaag, ook voor SEO. | "Lees hoe wij veilig werken" |
| Dienstenkop | "Elektrotechnisch werk voor woning en bedrijf" | Stijf. | "Onze diensten in Utrecht en omgeving" (zin eronder blijft) |
| Uitgelicht thuisbatterij | "Van advies en metercheck tot werkende batterij, app en registratie. Eerst rekenen wij door..." · link "Lees hoe het werkt" | "metercheck" fout; actuele aanleiding ontbreekt; linktekst vaag. | "Van advies en meterkastcheck tot werkende batterij, app en registratie. Eerst rekenen wij door of een batterij bij uw verbruik past. Sinds 1 januari 2027 is de salderingsregeling gestopt. Benieuwd wat dat voor u betekent?" · link: **"Bekijk de thuisbatterij-installatie"** (Vóór 1-1-2027: "stopt op 1 januari 2027".) |
| Blok Elektra aanleggen | "Nieuwe elektra bij een renovatie. Een keuken die klaar moet voor inductie of verlichting binnen en in de tuin." + links incl. Utiliteitsbouw | Hakkerig, geen werkwoord; utiliteitsbouw is zakelijk. | "Gaat u verbouwen, stapt u over op inductie of wilt u nieuwe verlichting binnen of in de tuin? Wij leggen het netjes en veilig aan." Links: Elektra renovatie · Keukenvoorbereiding · Inductiekookplaat aansluiten · Verlichting · Tuinverlichting. **Utiliteitsbouw naar het zakelijke blok.** Foto blijft. |
| Blok Meterkast | Tekst goed; links "Groepenkastinstallatie, groepenkast uitbreiding, extra groep, 3-fase voorbereiding" | Linkteksten sluiten niet aan op zoekgedrag. | Links: **Groepenkast vervangen · Groepenkast uitbreiden · Extra groep aanleggen · 3-fase voorbereiding** |
| Blok Laadpaal & thuisbatterij | Links: "Laadpaalinstallatie", "Zakelijke verrekening" | Link naar thuisbatterij ontbreekt. | Links: **Laadpaal installeren · Thuisbatterij installeren · Zakelijk laden verrekenen** |
| Werkwijze stap 1 | "...vraagt een terugbelverzoek aan en stuurt foto's van uw meterkast mee." | Dubbelop; formulier heeft geen upload. | "U vraagt een offerte aan of vraagt ons om u terug te bellen. Foto's van uw meterkast kunt u direct meesturen." (alleen als upload bestaat; anders "via WhatsApp meesturen") |
| Werkwijze stap 2-3 | Goed. | — | Stap 3 eindigt op "Meerwerk alleen na uw akkoord." |
| Werkwijze stap 4 | "Wij meten en testen ... uitleg over het gebruik." | Sluit niet af. | Toevoegen: "Met 24 maanden garantie op het werk." |
| Zakelijk blok | "Voor installatiebedrijven, projectorganisaties en leveranciers van laadpalen en thuisbatterij per klus of per project landelijk." · links "Project bespreken", "Zakelijke dienstverlening" | Rijtje zonder werkwoord; "thuisbatterij" enkelvoud; linktekst vaag. | "Wij werken als onderaannemer voor installatiebedrijven, projectorganisaties en leveranciers van laadpalen en thuisbatterijen, per klus of per project, door heel Nederland." Links: **Project bespreken · Bekijk zakelijke inhuur · Utiliteitsbouw** |
| Contact | Hotmail-adres | — | info@aet-solutions.nl + telefoon (FIX.md) |
| FAQ garantie | 12 maanden | Verouderd. | 24 maanden, tekst uit `FIX.md` |

---

## 2. Thuisbatterij (`/thuisbatterij/`) — tweede prioriteit, hoofddienst

| Blok | Probleem | Nieuw |
|---|---|---|
| H1 + intro | Prima inhoud, maar zonder regio en zonder aanleiding. | H1 volgens SEO-mapping, bv. "Thuisbatterij laten installeren in Utrecht". Intro max. 60 woorden, eindigt met de salderingsregel (zie homepage). |
| "Wat verandert er op 1 januari 2027?" | Tekst wordt na 1 januari verleden tijd. | Kop: "Wat betekent het einde van salderen?" Tekst in de verleden/tegenwoordige tijd. Het cijfer "minimaal de helft van het kale leveringstarief tot 2030" alleen laten staan met bron in `content/bronnen.md`, anders weghalen. |
| 7 stappen | Goed, maar overlapt met FAQ. | Stappen houden; FAQ-antwoorden die stappen herhalen inkorten en linken naar de stap of pagina. |
| Jargon | meterkastcheck, omvormer, groep, inbedrijfstelling, kale leveringstarief. | Bij eerste gebruik één bijzin uitleg, bv. "omvormer (het apparaat dat zonnestroom geschikt maakt voor uw huis)". |
| Stijve zinnen | "tot op de centimeter", "Wij nemen de batterij in bedrijf", "Beloftes doen wij niet". | "precies", "Wij zetten de batterij aan en stellen hem in", "Wij beloven geen terugverdientijd, omdat energieprijzen veranderen." |
| FAQ-links | Geen links. | "Meterkast aanpassen?" → `/meterkast/groepenkast-uitbreiden/`; "Aanmelden?" → uitleg + extern energieleveren.nl. |
| Verwante diensten | "Groepenkast uitbreiding", "Extra groep" | Woordenlijst toepassen. |
| Formulier | Foto's per e-mail. | Upload of WhatsApp (ronde 2 F3.2). |

## 3. Laadpaal (`/laadpaal/`)
*Let op: de gelezen versie kan verouderd zijn; eerst de huidige bestanden controleren.*

| Blok | Probleem | Nieuw |
|---|---|---|
| H1 | "Laadpaal laten installeren" zonder regio. | Volgens mapping, bv. "Laadpaal laten installeren in Utrecht". |
| "Wat doen wij?" | Alle bullets beginnen met "Wij"; "Wij zorgen dat uw installatie het aankan" is vaag. | Werkwoord voorop: "Uw meterkast en aansluiting beoordelen · Een eigen groep met de juiste beveiliging aanleggen · De laadpaal monteren, instellen en testen · Uitleg over laden en de app". |
| VvE | Afkorting niet uitgeschreven. | "Vereniging van Eigenaren (VvE)". |
| "Wat kunt u vooraf voorbereiden?" | Stijf. | "Handig om alvast klaar te hebben" |
| FAQ | Menu linkt naar een FAQ die er niet is. | 4-6 zichtbare vragen toevoegen: kosten waar het van afhangt, 1- of 3-fase, load balancing, huur/VvE, duur, garantie. |

## 4. Meterkast (`/meterkast/` en subpagina's)
*Idem: eerst de huidige versie controleren.*

| Blok | Probleem | Nieuw |
|---|---|---|
| Intro | "Hart van de installatie" is cliché. | "Is uw meterkast vol of verouderd, dan kunt u geen laadpaal, inductiekookplaat of thuisbatterij veilig aansluiten. Wij breiden hem uit of vervangen hem." |
| Jargon | groep, groepenkast. | Eén keer uitleggen: "een groep is één stroomkring met een eigen beveiliging". |
| Links in tekst | Geen links naar laadpaal/thuisbatterij. | Contextuele links toevoegen. |
| Linkteksten | Woordenlijst. | Toepassen. |

## 5. Elektra (`/elektra/`)

| Blok | Probleem | Nieuw |
|---|---|---|
| H1 | "Elektra aanleggen in Utrecht, Amersfoort en Amsterdam" | Opsomming van plaatsen. | Eén regio in H1 volgens mapping; plaatsen alleen in het werkgebiedblok. |
| "Vrijblijvend: u zit nergens aan vast" + "U weet de prijs voordat u beslist" | Dubbel. | Eén regel: "Vrijblijvende offerte met vaste prijs." |
| Jargon | perilex. | "perilex-aansluiting (de speciale stekker voor een kookplaat)". |
| Kapotte ankers | `#faq`, `#werkwijze`, `#werkgebied` bestaan niet op deze pagina. | Naar `/#faq` enz. of sectie toevoegen. |
| Bedrijfspanden-blok | Utiliteitsbouw tussen particulier. | Blok houden, maar kop "Voor bedrijven" en link naar `/zakelijk/`. |

## 6. Contact (`/contact/`)

| Blok | Probleem | Nieuw |
|---|---|---|
| Contactgegevens | Alleen e-mail. | Telefoon (klikbaar), WhatsApp (als ja), e-mail, reactietijd. |
| Voordelen | "u zit nergens aan vast", "vaste scope", "foto's per e-mail". | "Vrijblijvende offerte met vaste prijs · Duidelijke omschrijving van het werk · Foto's direct meesturen". |
| Formulierlabels | "Ik ben Particulier", "Toelichting", "Einde van de middag". | Woordenlijst. |
| Privacyzin | Twee keer. | Eén keer, onder het formulier. |

## 7. Normen (`/keurmerk/`)

| Blok | Probleem | Nieuw |
|---|---|---|
| Paginanaam en URL | "Keurmerk" terwijl de tekst zegt dat het geen keurmerk is. | Menu en H1: **"Veilig en volgens de norm"**. URL `/keurmerk/` mag blijven of 301 naar `/normen/` (afstemmen met SEO-masterplan). |
| Meta description | "is gecertificeerd als NEN 3140 VP" | "Hoe AET Solutions werkt volgens NEN 1010 en NEN 3140, en wat u terugziet bij de oplevering." |
| Bullet | "AET Solutions is gecertificeerd als NEN 3140 Vakbekwaam Persoon" | "Het werk wordt uitgevoerd door een gediplomeerd, ervaren NEN 3140 Vakbekwaam Persoon. Diploma en certificaat zijn op aanvraag in te zien." |
| Register | "hoe je veilig..." (je-vorm) | u-vorm. |
| Stroeve zinnen | "Kabeldikte en beveiliging kiezen wij op elkaar afgestemd"; "Wij werken spanningsloos waar dat kan". | "Kabels en beveiligingen stemmen wij op elkaar af." · "Wij schakelen de stroom uit voordat wij werken, en beveiligen tegen per ongeluk weer inschakelen." |
| SBB | Claim zonder bewijs. | Alleen met link naar SBB-registratie, anders verwijderen. |

## 8. Zakelijk (`/zakelijk/`)

| Blok | Probleem | Nieuw |
|---|---|---|
| H1/intro | "zzp elektromonteur" | Propositie: "Uw elektrotechnische partner voor projectmatige installatie en montage, van verdeelinrichtingen en laadinfrastructuur tot energieopslag. Zelfstandig uitgevoerd, technisch onderbouwd en compleet opgeleverd." |
| UPS | Genoemd bij specialisaties. | Verwijderen. |
| "Ruime en brede ervaring" | Algemeen, dubbele zin. | Vervangen door concrete lijst van wat zelfstandig wordt uitgevoerd + opleverpakket (meetresultaten, aangepaste schema's). |
| Formulier | Aansluiting en zonnepanelen. | Eigen zakelijk formulier: bedrijfsnaam, contactpersoon, projectlocatie, periode, soort werk, omvang, toelichting. |
| Herhaling | "Zakelijke aanvraag" meerdere keren. | Eén CTA-blok. |

---

## Fase 0 — Inspectie (niets wijzigen)
1. Zoek elke "Nu"-tekst uit dit bestand op in de bronbestanden; markeer per regel: gevonden / al aangepast / anders. De pagina's laadpaal, meterkast, contact en normen zijn gelezen uit een mogelijk oudere versie.
2. Zoek op: `hotmail`, `UPS`, `gecertificeerd`, `keurmerk`, `metercheck`, `meer werk`, `Ik ben Particulier`, `Meer lezen`, `12 maanden`, `één vast`, `zzp`.
3. Maak screenshots (Playwright of vergelijkbaar, headless) van home, thuisbatterij, laadpaal, meterkast, contact en zakelijk op 390 px en 1440 px breed, volledige pagina. Sla op in `docs/screenshots/voor/`.
4. Rapporteer: tabel per pagina + lijst van screenshots.

## Fase 1 — Teksten
Gebruik voor elke nieuwe of herschreven zin de schrijfstijlregels uit sectie 0. Lever per pagina eerst de nieuwe teksten in het rapport (oud → nieuw) en wacht op akkoord van de eigenaar vóór je ze in de bestanden zet.
Voer secties 1 t/m 8 uit, pagina voor pagina, in de volgorde: home → thuisbatterij → laadpaal → meterkast → elektra → contact → normen → zakelijk. Pas de woordenlijst site-breed toe (ook menu, footer, formulieren, alt-teksten, meta).

## Fase 2 — SEO-afstemming
Titles, meta descriptions, H1's en interne links volgens het SEO-masterplan v5.1. Controleer: H1 wijkt af van title; geen plaatsnamen opgesomd buiten werkgebiedblok en contact; elke dienstpagina krijgt minimaal 2 contextuele links.

## Fase 3 — Visuele check en verfijning
Bekijk de screenshots uit Fase 0 en beoordeel per pagina:
- **Eerste scherm op mobiel (390 px):** zijn H1, sublijn en de oranje knop zichtbaar zonder scrollen? Zo niet: hero-afbeelding lager of kleiner, tekst korter.
- **Ritme:** wisselen lichte en grijze secties elkaar af? Geen twee blokken met dezelfde achtergrond direct na elkaar.
- **Herhaling:** staan dezelfde knoppen of teksten binnen één scherm dubbel? Zo ja, één weghalen.
- **Leesbaarheid:** regelbreedte maximaal ca. 70 tekens op desktop; tekstgrootte minimaal 16 px; voldoende witruimte boven elke H2.
- **Kaarten:** dienstkaarten even hoog, foto's in dezelfde verhouding, links onderaan op één lijn.
- **Vinkjesblok:** iconen even groot, tekst links uitgelijnd, voordeel vet en de norm in gewone tekst erachter.
- **Normenblok:** NEN-logo's maximaal 64 px, niet groter dan het eigen logo.
- **Merkenblok:** logo's even hoog (32-40 px), ruime witruimte, ABB als tekst tenzij een officieel logo is aangeleverd.
- **Knoppen:** één primaire oranje knop per scherm; andere knoppen als secundaire stijl.
- **Contrast:** alle tekst minimaal WCAG AA.
Voer alleen verbeteringen door binnen de bestaande huisstijl (regel 0.8). Maak daarna nieuwe screenshots in `docs/screenshots/na/` en zet voor en na naast elkaar in het rapport.

## Fase 4 — Controle
- Linkcheck 0 fouten, inclusief ankers.
- Zoekopdrachten uit Fase 0 stap 2: 0 treffers (behalve waar bewust).
- Lighthouse mobiel op home en thuisbatterij: niet slechter dan vóór deze ronde.
- Eindrapport: gewijzigde bestanden, oude → nieuwe tekst per blok, screenshots voor/na, open punten.
