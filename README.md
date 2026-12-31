<p align="center">
  <img src="public/favicon.svg" alt="Claqueta — El Gran Joc del Cinema" width="96" />
</p>

<h1 align="center">Claqueta · El Gran Joc del Cinema</h1>

<p align="center">
  <strong>Joc social de cinema bilingüe (català i castellà) per a Smart TV amb comandament, tauleta, mòbil amb QR i tauler físic imprimible en A4.</strong>
</p>

<p align="center">
  <a href="https://elcordones.github.io/claqueta/">
    <img src="https://img.shields.io/badge/Demo-GitHub%20Pages-c82333?style=flat-square" alt="Demo en directe a GitHub Pages" />
  </a>
  <img src="https://img.shields.io/badge/Versi%C3%B3-1.2.2-d4a238?style=flat-square" alt="Versió 1.2.2" />
  <img src="https://img.shields.io/badge/Cat%C3%A0leg-264%20Pel%C2%B7l%C3%ADcules%20CA%2FES-2b5f8c?style=flat-square" alt="264 pel·lícules en català i castellà" />
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/Codi-AGPL%20v3-2d6a4f?style=flat-square" alt="Llicència GNU AGPL v3" />
  </a>
  <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.ca">
    <img src="https://img.shields.io/badge/Continguts-CC%20BY--SA%204.0-5c4d7d?style=flat-square" alt="Continguts CC BY-SA 4.0" />
  </a>
</p>

<p align="center">
  <a href="https://elcordones.github.io/claqueta/"><strong>▶ Obrir l'Aplicació en directe</strong></a>
  &nbsp;·&nbsp;
  <a href="#-guia-ràpida-dús">Guia d'ús</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/elCordones/claqueta/issues">Informar d'un error o millora</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/home-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/screenshots/home-light.png">
    <img src="docs/screenshots/home-light.png" alt="Pantalla principal de Claqueta" width="100%">
  </picture>
</p>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/gameplay-challenge.png" alt="Prova Fotograma a Fotograma (Framed) amb selector TV" width="100%" /><br />
      <sub><strong>Fotograma a Fotograma (Framed)</strong> · 5 fotogrames progressius, Canvi de Bobina i selector 4 Opcions per a Smart TV</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/print-studio.png" alt="Estudi d'Impressió A4 integrat" width="100%" /><br />
      <sub><strong>Estudi d'Impressió A4</strong> · 24 Cartes <em>Tall del Director</em>, targetes amb QR i tauler físic <em>Passeig de la Fama</em></sub>
    </td>
  </tr>
</table>

---

## 🎯 Què és i a qui s'adreça?

**Claqueta** és un joc de festa i coneixement cinematogràfic pensat per jugar **en família, amb amistats o a l'aula** (en equips o de manera individual), combinant dinàmiques presencials clàssiques (*Mímica*, *Tabú*, *Cita / BSO*) amb proves visuals i de deducció inspirades en *Framed*, *Screendle* i *Actorle*.

- **Tres nivells seleccionables**: 🍿 *Familiar / Infantil*, 🎬 *Taquillazos* i 🎞️ *Cinèfil / Clàssics* (inclou cinema català, espanyol i internacional).
- **100 % privat i *client-side***: no requereix registre, no utilitza cap servidor propi ni rastreja dades personals. L'estat de la partida i la clau opcional de TMDB es desen exclusivament al `localStorage` del navegador local.

---

## ✨ Funcionalitats principals

- **5 categories d'Estatueta i 8 submodes de joc**:
  - 🎭 *Interpretació*: **Mímica** (sense parlar) i **Cita / BSO**.
  - 📝 *Guió Censurat*: **Paraules Tabú** (5 paraules prohibides per idioma) i **1 Paraula / 3 Pistes**.
  - 🎞️ *Fotografia*: **Fotograma a Fotograma (*Framed*)** i **Cartell Desenfocat amb Brunzidor** en 2 fases.
  - 🔎 *Expedient (*Screendle*)*: deducció progressiva per dècada, gènere, direcció, repartiment i sinopsi censurada.
  - 🌟 *Connexió d'Estrelles (*Actorle*)*: identifica la pel·lícula a partir de la filmografia compartida de 3 intèrprets.
- **Experiència nativa per a Smart TV («10-Foot UI»)**: navegació espacial 2D completa amb el comandament (`▲▼◄►` + `OK`), auto-focus al botó principal, **selector ràpid de 4 opcions A/B/C/D sense teclat virtual**, anell de focus d'alt contrast i marges segurs d'Overscan.
- **Targetes secretes amb QR sense servidor**: a la TV o projector, el jugador que fa Mímica o Tabú escaneja un codi QR generat localment (`#secret=...`) per veure la pel·lícula i les paraules prohibides al seu mòbil sense espòilers a pantalla. En tauleta, sistema *Mantén premut per veure*.
- **3 modes de partida + mecàniques de ritme**: *Gala dels Oscars* (5 Estatuetes + Gran Estrena final), *Sessió Ràpida* (a punts o rondes) i *Assistent de Tauler Físic*, amb **Rebot**, **Canvi de Bobina** (comodins per canviar pel·lícula) i **Manual d'Instruccions interactiu**.
- **Catàleg bilingüe integrat de 264 pel·lícules (CA / ES / Original)**: jugable al 100 % *offline* amb pòsters Art-Déco de reserva i cerca difusa trilingüe amb protecció estricta de seqüeles.
- **Estudi d'Impressió A4 integrat**: imprimeix o desa en PDF les 24 cartes d'acció *Tall del Director*, targetes físiques de pel·lícula (amb QR opcional) i el tauler *Passeig de la Fama* (2× A4) amb peons retallables.

---

## 🚀 Guia ràpida d'ús

### Opció 1 · Jugar en directe (Web, Tauleta i Smart TV)
Obre directament l'aplicació publicada a GitHub Pages — sense instal·lar res:

👉 **[https://elcordones.github.io/claqueta/](https://elcordones.github.io/claqueta/)**

> 💡 **Consell per a Android TV / Google TV**: per moure el selector directament amb les fletxes del comandament (`▲▼◄►` + `OK`), recomanem obrir Claqueta amb **TV Bro** en mode de navegació directa. Altres navegadors com *BrowseHere* intercepten les fletxes per moure un cursor virtual i no les envien a l'aplicació.

### Opció 2 · Activar fotogrames HD i pòsters sense text (TMDB gratuït, opcional)
L'aplicació funciona sense clau externa (amb fitxes completes i pòsters Art-Déco *offline*). Si vols carregar fotogrames reals en alta definició i pòsters sense títol des de [The Movie Database (TMDB)](https://www.themoviedb.org/settings/api):

1. Obre **⚙️ Configuració** a la barra superior de Claqueta i enganxa la teva clau API v3 o token Bearer v4 gratuït de TMDB.
2. **Drecera per a Smart TV (1 clic sense escriure amb el comandament)**: obre l'URL afegint el fragment `#tmdb=LA_TEVA_CLAU` (per exemple `https://elcordones.github.io/claqueta/#tmdb=...`). Claqueta desarà la clau localment al navegador i netejarà el fragment de la barra d'adreces a l'instant.

### Opció 3 · Executar en local
Requisits: **Node.js 20+**.

```bash
git clone https://github.com/elCordones/claqueta.git
cd claqueta
npm install
npm run dev
```

Si vols injectar una clau TMDB durant el desenvolupament local, copia `.env.example` a `.env` i omple `VITE_TMDB_READ_TOKEN` (el fitxer `.env` està ignorat per Git).

Per executar els tests unitaris i la compilació de producció:

```bash
npm test
npm run build
```

---

<details>
<summary><strong>🧱 Arquitectura tècnica i estructura del projecte</strong></summary>

- **Stack**: React 18.3, TypeScript 5.6, Vite 5.4 (`base: './'`), `lucide-react`, `qrcode` (generació local client-side), `canvas-confetti` i `vitest` + `jsdom`.
- **Plataforma Web Moderna (Baseline 1.0)**: `<dialog>` natiu, Popover API (`popover="auto"`), `<details>`, `:has()`, Container Queries (`@container`), View Transitions API, Screen Wake Lock API, Fullscreen API, Web Audio API sintetitzada (sense fitxers MP3 externs) i `@media print` A4.

```text
claqueta/
├── docs/screenshots/              # Captures HD (clar, fosc, partida i estudi d'impressió)
├── public/favicon.svg             # Icona oficial de Claqueta
├── scripts/
│   ├── deploy-pages.mjs           # Build neta sense secrets i desplegament a GitHub Pages (gh-pages)
│   └── expand-catalog.mjs         # Script CLI per ampliar el catàleg amb TMDB (ca-ES/es-ES)
├── src/
│   ├── components/
│   │   ├── challenges/            # Les 5 proves + ReboundPanel + ChallengeHelpStrip
│   │   ├── print/                 # PrintStudioModal (Cartes Director, Targetes QR, Tauler A4)
│   │   └── ...                    # SetupLobby, RulesModal, TvMultipleChoicePad, SecretMobileCardView
│   ├── data/
│   │   ├── movies/                # 264 pel·lícules (Familiar, Taquillazos, Cinèfil)
│   │   └── directorCards.ts       # 24 cartes «Tall del Director» (CA/ES)
│   ├── hooks/                     # useGameEngine.ts, useTvSpatialNav.ts
│   ├── i18n/translations.ts       # Traducció completa Català / Castellà
│   ├── services/                  # tmdbService.ts, syncTransport.ts
│   ├── styles/                    # tokens.css, global.css, print.css
│   └── utils/                     # fuzzyMovieSearch.ts, secretQrCodec.ts, soundEffects.ts
└── index.html                     # Metadades SEO i Open Graph
```

</details>

<details>
<summary><strong>🖨️ Joc físic imprimible i ampliació del catàleg</strong></summary>

- **Estudi d'Impressió A4**: accessible des del botó **🖨️ Imprimir Joc Físic** a la capçalera. Permet triar l'idioma d'impressió (Català o Castellà) i generar en PDF/paper:
  1. **Baralla *Tall del Director*** (24 cartes d'acció tàctica).
  2. **Targetes de Pel·lícula** (amb títol, paraules Tabú, pista i codi QR opcional).
  3. **Tauler *Passeig de la Fama*** (2 fulls A4 acoblables + fitxes i peons).
- **Ampliar el catàleg de pel·lícules**:

```bash
TMDB_TOKEN="LA_TEVA_CLAU" node scripts/expand-catalog.mjs --tier=blockbusters --pages=2
```

</details>

---

## 📄 Llicència i autoria

- **Autoria**: © **David Cordones** · 2026
- **Codi font**: publicat sota llicència **[GNU AGPL v3](LICENSE)**.
- **Continguts, textos i materials imprimibles**: publicats sota llicència **[Creative Commons BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.ca)**.
- **Dades audiovisuals opcionals**: proporcionades per [TMDB](https://www.themoviedb.org/) quan l'usuari activa la seva pròpia clau gratuïta (*aquest producte utilitza l'API de TMDB però no està avalat ni certificat per TMDB*).
