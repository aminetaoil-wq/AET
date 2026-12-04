# SEO fase 2 — technische SEO

Datum: 4 december 2026 · Branch `seo/phase-2-technical` · Basis: `docs/SEO-AUDIT-REPORT.md` (fase 1)

## 1. Wat er is gewijzigd

| # | Onderdeel | Wijziging | Bestand |
|---|---|---|---|
| 1 | Titles | 9 NL-dienstpagina's ingekort tot ≤ 60 tekens (incl. " \| AET Solutions"). H1, description en URL ongewijzigd. | `src/diensten.js` |
| 2 | Description | `/elektra/tuinverlichting/` van 159 naar 141 tekens. Geen nieuwe claims; "geschikt materiaal" vervallen. | `src/diensten.js` |
| 3 | Sitemap `lastmod` | Per pagina in plaats van builddatum voor alles. Hash over title + description + pagina-inhoud; datum wijzigt alleen als die hash wijzigt. Opslag in `content/lastmod.json` (niet gepubliceerd, `content` staat in `_config.yml` exclude). | `tools/build.js`, `content/lastmod.json` |
| 4 | Sitemap alternates | Per url `xhtml:link` nl / en / x-default (= nl). | `tools/build.js` |
| 5 | JSON-LD | `Electrician.url` is nu op alle pagina's `https://aet-solutions.nl/` (was op Engelse pagina's `/en/`). Eén bedrijf, één url. Geen adres, geen telefoon. `sameAs` blijft leeg tot de Google-link er is. | `tools/build.js` |
| 6 | Controle | `check.js` faalt bij title > 60, description > 155 of ontbrekend op indexeerbare pagina's (NL en EN); sitemap: XML-structuur, lastmod-formaat, alleen indexeerbare url's, elke indexeerbare url aanwezig, alternates compleet. | `tools/check.js` |

Overige gewijzigde bestanden zijn gegenereerde HTML (titles, og:title, JSON-LD-url) en `sitemap.xml`. Geen URL's, formulieren, `assets/site.js` of `site.config.json` aangeraakt.

## 2. Titles voor/na

| Pagina | Voor | Na | Nieuwe title |
|---|---|---|---|
| /meterkast/extra-groep/ | 67 | 51 | Extra groep laten aanleggen Utrecht \| AET Solutions |
| /meterkast/3-fase/ | 70 | 53 | Meterkast 3-fase voorbereiden Utrecht \| AET Solutions |
| /elektra/renovatie/ | 66 | 55 | Elektra renovatie Utrecht en Amersfoort \| AET Solutions |
| /elektra/keukenvoorbereiding/ | 67 | 51 | Elektra keuken voorbereiden Utrecht \| AET Solutions |
| /elektra/inductiekookplaat/ | 65 | 58 | Inductiekookplaat laten aansluiten Utrecht \| AET Solutions |
| /elektra/verlichting/ | 67 | 51 | Verlichting laten aanleggen Utrecht \| AET Solutions |
| /elektra/tuinverlichting/ | 62 | 55 | Tuinverlichting laten aanleggen Utrecht \| AET Solutions |
| /laadpaal/zakelijk-verrekenen/ | 68 | 52 | Laadpaal zakelijk verrekenen Utrecht \| AET Solutions |
| /thuisbatterij/ | 63 | 50 | Thuisbatterij installateur Utrecht \| AET Solutions |

INSCHATTING: Amersfoort en Amsterdam verdwijnen uit deze titles, maar staan nog in description, pagina-inhoud en werkgebied. In de Search Console-export is Utrecht de plaatsnaam waarop deze thema's vertoningen krijgen. 60 tekens is een vuistregel; Google kort af op pixelbreedte, niet op tekens.

## 3. Verificatie (uitgevoerd)

- `node tools/build.js`: 59 pagina's. `node tools/check.js .`: 0 fouten, 3956 links.
- Tweede build zonder wijziging: `sitemap.xml` en `content/lastmod.json` identiek (hash stabiel).
- `xmllint --noout sitemap.xml`: geldig. 56 url's = alle indexeerbare pagina's (404, bedanktpagina's en doorverwijzing staan er niet in).
- JSON-LD `/` en `/en/`: `url` beide `https://aet-solutions.nl/`, geen `address`, geen `telephone`.
- Regressietest: title kunstmatig verlengd → `check.js` meldt "TITLE TE LANG".

FEIT: bij deze eerste run krijgen alle pagina's lastmod 2026-12-04 (er is geen eerdere wijzigingshistorie per pagina). Vanaf de volgende wijziging verschuift alleen de datum van pagina's waarvan de inhoud echt verandert.

## 4. Wat alleen de eigenaar kan doen (hosting en Google)

Vanuit deze omgeving is aet-solutions.nl niet bereikbaar (proxy), dus redirects zijn **niet** getest.

| Actie | Waar | Waarom |
|---|---|---|
| "Enforce HTTPS" aanzetten | GitHub → repository AET → Settings → Pages | `http://aet-solutions.nl/` heeft eigen vertoningen in Search Console (fase 1). |
| `www` als CNAME naar `aminetaoil-wq.github.io` | DNS bij de domeinregistrar | Zodat www netjes doorverwijst naar het hoofddomein. |
| Controle | Browser: `http://aet-solutions.nl`, `http://www.aet-solutions.nl`, `https://www.aet-solutions.nl` | Alle drie moeten eindigen op `https://aet-solutions.nl/`. |
| Sitemap opnieuw indienen na merge | Search Console → Sitemaps → `sitemap.xml` | Nieuwe lastmod en alternates laten oppikken. |
| Indexering aanvragen | Search Console → URL-inspectie: `/kennisbank/` en de 4 NL-kennisbankartikelen zonder vertoningen | NL-artikelen bestaan, maar hebben 0 vertoningen (fase 1). |

## 5. Open punten

| Punt | Status |
|---|---|
| Google Bedrijfsprofiel koppelen (`sameAs`, reviewlink) | Wacht op eigenaar: eerst in een incognitovenster controleren dat het profiel geen adres of privénaam toont, daarna deellink sturen. |
| Btw-id | {{TODO}} — wordt niet getoond. |
| Formspree, CSP-meta, algemene voorwaarden | RONDE4, buiten deze fase. |
| Fase 3 (commerciële content) | Start pas na akkoord. |
