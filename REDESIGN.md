# feliznavidad.nl — redesign (bold & playful)

Design canvas (visuele spec): https://claude.ai/code/artifact/329e2eae-f326-4899-bf4f-e1a5eedaee63
Theme: Dawn 15.3.0

## Gedaan in deze branch

### Fundering
- `config/settings_data.json` — actieve color scheme → palette (crème / ink / kerstrood),
  `buttons_radius` 40, `buttons_border_thickness` 2, `cart_type` → `drawer`.
- `assets/redesign.css` — redesign-laag: self-hosted `@font-face` (6 woff2), display-typografie,
  pill-knoppen, rode primaire knop, mono/rode prijzen, kaart-styling + hover, PDP-styling
  (titel, prijs, quantity, accordion, "Onbreekbaar plastic"-badge via ::before),
  announcement-bar (pine + mono), mega-menu- en cart-drawer-styling, footer-koppen,
  plus alle CSS voor de custom secties hieronder.
- `layout/theme.liquid` — `redesign.css` ingehaakt na `base.css`.
- `assets/fn-*.woff2` — Bricolage Grotesque + Instrument Sans + Space Mono (latin + latin-ext).
- `locales/nl.json` — `add_to_cart` → "In m'n boom".

### Nieuwe secties (in `templates/index.json` geplaatst)
- `sections/fn-hero.liquid` — hero met twee overlappende foto-frames + gouden "vanaf €8,50"-sticker.
  Pakt standaard de eerste 2 productfoto's uit een collectie (instelbaar in de editor).
- `sections/fn-category-split.liquid` — twee gekleurde panelen (groen / rood) met foto, kop, tekst, link.
- `sections/fn-trust.liquid` — groene trust-strip, 3 punten met inline SVG-iconen.

`templates/index.json` volgorde: fn-hero → fn-category-split → featured-collection →
fn-trust → "niet compleet zonder"-tekst → reviews-kop → Elfsight reviews → merk-verhaal.
De oude `image-banner` / `collection-list` / disabled `multicolumn` zijn eruit.

## Nog handmatig in Shopify (geen code)
- **Mega-menu content**: bouw het menu met dropdown-items in *Online Store → Navigation*.
  De styling staat al klaar in `redesign.css` (`.mega-menu__*`).
- Hero-/categorie-foto's eventueel handmatig kiezen in de theme-editor (anders worden
  automatisch productfoto's gebruikt).

## Ronde 5–6 toegevoegd
- PDP: statische Google-rating (custom_liquid block), spec incl. "Onbreekbaar: Ja".
- Homepage: `fn-statement` (tekst + 4-foto collage) i.p.v. rich-text; review-kaarten (multicolumn).
- Footer: 3 kolommen + nieuwsbrief + social ingeschakeld (footer-group.json).
- Over ons: volledig herbouwd (`page.over-ons.json` + `fn-stats`).
- Contact: `fn-contact` sectie — 2-koloms formulier + info-kaarten.
- Winkelmand: verzendbalk in de drawer (`fn-shipping-progress` snippet); cart-pagina 2-koloms via CSS (`#MainContent:has(...)`).
- Kruimelpad op artikel-templates.
- Mobiel menu: grote-typografie-styling.

## Nog te doen / bewust benadering
- PDP-galerij: Dawn's thumbnail-layout (canvas heeft strip links) — niet 1-op-1.
- Filter-paneel: Dawn's facet-UI gestyled als pills (geen uitklap-checkbox-paneel).
- Cart 2-koloms leunt op `:has()` + sectie-id's — check in preview.
- Announcement-tekst, hoofdmenu/mega-menu, social links, collectie-omschrijvingen,
  productt tags (Klassiek/Grappig-badge), blogposts: handmatig in de Shopify-admin.

## 3 voor 2-actie (papieren ornamenten)
- `snippets/fn-deal-badge.liquid` — gouden "3 voor 2"-chip op productkaarten (naast Klassiek/Grappig).
- `snippets/fn-deal-banner.liquid` — banner op de collectiepagina en productpagina's van de actiecollectie.
- `snippets/fn-deal-cart.liquid` — melding in drawer en winkelmand ("Voeg nog 1 toe, dan is die gratis").
- Aan/uit, collectie-handle, label en bannertekst: *Thema-instellingen → 3 voor 2-actie*.
- De korting zelf staat niet in het thema: *Kortingen → Automatische korting → Koop X krijg Y*
  (koopt 2 uit Papieren ornamenten, krijgt 1 uit dezelfde collectie 100% korting, geen maximum per bestelling).

## Upsell in winkelmand
- `snippets/fn-cart-upsell.liquid` + `assets/fn-cart-upsell.js` — in de cart drawer tot 3 producten
  zolang de bestelling onder €25 zit. Eerst producten die het gat in één keer dichten.
  Aan/uit en bron-collectie onder Thema-instellingen → Upsell in winkelmand.

## Staffelkorting (Kerstdeal: 15% vanaf 2 hangers, t/m 24 december)
- `snippets/fn-volume-cart.liquid` — melding in drawer en winkelmand ("Voeg nog 1 hanger toe en je krijgt 15% korting").
  Hergebruikt de stijl van `.fn-deal-cart`.
- Aankondigingsbalk bovenaan de site (`sections/header-group.json`): "Kerstdeal: 15% korting vanaf 2 hangers, t/m 24 december".
  Tekst aanpassen kan in de thema-editor onder Koptekst → Aankondigingsbalk.
- Aan/uit, minimaal aantal en percentage: *Thema-instellingen → Staffelkorting*.
- De korting zelf staat niet in het thema: *Kortingen → Automatische korting → "Kerstdeal: 15% korting vanaf 2 kersthangers"*
  (alle producten, vanaf 2 stuks, loopt tot 24 december 23:59, combineert met gratis verzending).
- De 3 voor 2-actie en de oude 10% vanaf 4 staan sinds 10 december uit; de 3 voor 2-weergave staat standaard uit
  (*Thema-instellingen → 3 voor 2-actie → Actie tonen*).
