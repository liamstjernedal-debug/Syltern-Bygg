# Syltern Bygg og Rehabilitering AS – førsteutkast til nettside

## Designidé: «Mål og merk»

Siden er tegnet som en arbeidstegning: målelinjer med skråstreker, posisjonsnummer, et oppriss der alt står på samme terrenglinje, og et tegningshode nederst. Inngangene heter **A** og **B**, som arkene i et tegningssett. Blyantrødt merker det vi *bygger* (A), målebåndgult merker det vi *selger* (B), og den fargen følger kunden hele veien ned siden.
Det passer Syltern fordi firmaet er to ting på én adresse, byggeplassen og lagerhylla, og begge begynner med det samme: noen som måler. Dette er utkast som skal fylles ut, og en tegning med åpne felt sier ærlig hva det er.

## Åpne siden

Ingen byggesteg. To måter:

1. Dobbeltklikk `index.html`. Alt fungerer, men noen nettlesere klager på font-preload fra `file://`.
2. Bedre, og slik den ble testet: start en liten lokal server i denne mappen

   ```bash
   python3 -m http.server 8000
   ```

   og åpne <http://localhost:8000>.

## Filer

| Fil | Hva |
| --- | --- |
| `index.html` | Hele siden. SVG-tegningene ligger inline. |
| `css/style.css` | All stil, mobil først (brytepunkt 760 og 1024 px). |
| `js/main.js` | Ett lite skript som tegner målelinjene inn når de vises. Siden virker uten. |
| `fonts/` | Barlow Condensed (600, 700) og Barlow (400, 500), lokale woff2-filer, SIL OFL (`OFL.txt`). |
| `img/maalebaand.svg` | Målebåndet øverst. |
| `img/rutenett.svg`, `img/grunn.svg` | Rutepapir og terrengskravur. |
| `img/og.png` | Delingsbilde 1200×630 for Facebook, Messenger og lignende. |
| `img/favicon.svg` | Fanikon. |

## Farger og skrift

| Navn | Kode | Brukes til | Kontrast |
| --- | --- | --- | --- |
| Papir | `#F3EFE5` | bakgrunn | – |
| Blekk | `#1D1C1A` | tekst, streker | 14,8:1 på papir |
| Grafitt | `#5E584E` | sekundærtekst | 6,1:1 på papir |
| Blyantrødt | `#A8321F` | A / bygge, plassholdere | 5,8:1 på papir |
| Lys rød | `#E8735F` | rødt på mørk bunn | 5,7:1 på blekk |
| Målebåndgult | `#F2BE22` | B / byggevarer, kun med blekk-tekst | 9,9:1 med blekk |

Skrift: **Barlow Condensed** til overskrifter og mål (smal, teknisk, som skrift på en tegning) og **Barlow** til brødtekst. Ingen Google Fonts-lenke, alt ligger lokalt.

## Plassholdere som må fylles ut

Søk etter teksten i klammer og bytt den ut. Plassholderne er røde og stiplet understreket med vilje, så de ikke blir glemt.

| Plassholder | Hvor | Merknad |
| --- | --- | --- |
| `[TELEFON]` | kontaktseksjonen, tegningshodet | Visningsformat, f.eks. `75 00 00 00` |
| `[TELEFON-LENKE]` | alle `href="tel:..."` (toppknappen, kontaktseksjonen, tegningshodet) | Uten mellomrom, med landkode: `+4775000000` |
| `[ÅR ETABLERT]` | tegningshodet nederst | |
| `[ADRESSE BUTIKK]` | byggevarehandelen, hyllelapp | Bare butikken. Siden viser ellers bare «Brønnøysund». |
| `[ÅPNINGSTIDER]` | byggevarehandelen, hyllelapp | |
| `[VAREUTVALG]` | byggevarehandelen, hyllelapp | Kort, f.eks. hovedgruppene dere har på lager |
| `[DOMENE]` | `og:url` og `og:image` i `<head>` | Må være full adresse for at delingsbildet skal vises |
| `[BILDE 1]` | inngang A (tegning av bindingsverk) | Kan byttes med foto fra byggeplass |
| `[BILDE 2]` | inngang B (tegning av trelast i hylle) | Kan byttes med foto fra butikk eller lager |
| `[BILDE 3]` | byggevarehandelen (stor hylletegning) | Kan byttes med foto av butikken |

Når telefonnummeret er klart, legg også til `"telephone": "+47..."` i JSON-LD-blokken i `<head>`. Det samme gjelder `streetAddress` og `openingHours` når de er bekreftet.

### Slik bytter du en tegning med et foto

Hver bildeflate er kommentert i `index.html` (`<!-- BILDEFLATE 1 -->` osv.). Erstatt `<svg>…</svg>` med for eksempel
`<img src="img/byggeplass.jpg" alt="Kort beskrivelse av hva bildet viser" width="640" height="420" loading="lazy">`
og fjern lappen `[BILDE n]`. Er bildet bare pynt, sett `alt=""`.

## Bevisst utelatt

- Ingen referanseprosjekter, anmeldelser, sitater, antall jobber, årstall, sertifiseringer, priser eller garantier.
- Ingen gateadresse og ingen kart for firmaet.
- Ingen logo. «Syltern» øverst er bare satt med skriften, og en ekte logo kan erstatte den.
- Ingen kontaktskjema. Knappene i kontaktseksjonen åpner e-post med et ferdig utfylt emne og noen spørsmål.
- Ingen informasjonskapsler, sporing eller eksterne skript.

## Testet

Lokal server og Chromium ved 375, 768 og 1440 px: ingen horisontal rulling og ingen konsollfeil. Tastaturnavigasjon med synlig fokus. `prefers-reduced-motion` slår av all bevegelse.
