import {
  ChallengeCategory,
  ChallengeSubmode,
  Decade,
  DifficultyTier,
  GameMode,
  Language,
  MovieGenre,
} from '../types/game';

export const CATEGORY_ORDER: ChallengeCategory[] = [
  'performance',
  'censored',
  'visual',
  'dossier',
  'cast',
];

export const CATEGORY_ICONS: Record<ChallengeCategory, string> = {
  performance: '🎭',
  censored: '✂️',
  visual: '📽️',
  dossier: '🕵️',
  cast: '🌟',
};

export const CATEGORY_SUBMODES: Record<ChallengeCategory, ChallengeSubmode[]> = {
  performance: ['mime', 'quote_hum'],
  censored: ['taboo', 'one_word'],
  visual: ['framed', 'poster_blur'],
  dossier: ['screendle'],
  cast: ['actorle_link'],
};

export const SECRET_CATEGORIES: ChallengeCategory[] = ['performance', 'censored'];

export interface TranslationDict {
  appName: string;
  appSubtitle: string;
  resumeBannerTitle: string;
  resumeBannerBtn: string;
  discardMatchBtn: string;
  navRules: string;
  navPrint: string;
  navDirectorDeck: string;
  navSettings: string;
  navHome: string;
  navFullscreen: string;
  navMute: string;
  navUnmute: string;
  navMusicOn: string;
  navMusicOff: string;
  navThemeDark: string;
  navThemeLight: string;
  navMainAria: string;
  tvRemoteHint: string;
  navTvModeOn: string;
  navTvModeOff: string;
  navTvModeTitle: string;
  navSwitchLangTitle: string;
  lobbyAdvancedFilters: string;
  lobbyHeroTag: string;
  lobbyHeroDesc: string;
  lobbyTeamsTitle: string;
  lobbyAddTeam: string;
  lobbyTeamPlaceholder: string;
  lobbyModeTitle: string;
  lobbyDisplayTitle: string;
  displayTablet: string;
  displayTabletDesc: string;
  displayTv: string;
  displayTvDesc: string;
  lobbyFiltersTitle: string;
  lobbyTiersLabel: string;
  lobbyDecadesLabel: string;
  lobbyGenresLabel: string;
  lobbyCategoriesLabel: string;
  lobbyCatalogAvailable: string;
  lobbyStartBtn: string;
  lobbyNotEnoughMovies: string;
  lobbyTmdbNotice: string;
  lobbyTmdbActive: string;
  lobbyReboundToggle: string;
  lobbyTurnSeconds: string;
  lobbyReelSwaps: string;
  lobbyTargetRounds: string;
  lobbyTargetPoints: string;
  lobbyByRounds: string;
  lobbyByPoints: string;
  modes: Record<GameMode, { title: string; desc: string }>;
  tiers: Record<DifficultyTier, { label: string; emoji: string }>;
  decades: Record<Decade, string>;
  genres: Record<MovieGenre, string>;
  categories: Record<ChallengeCategory, { name: string; statuette: string; shortDesc: string }>;
  submodes: Record<ChallengeSubmode, { name: string; instruction: string }>;
  turnIntroTurnOf: string;
  turnIntroRound: string;
  turnIntroFinaleBadge: string;
  turnIntroChooseSubmode: string;
  turnIntroActionBtn: string;
  secretTitle: string;
  secretSubtitleTv: string;
  secretSubtitleTablet: string;
  secretTabQr: string;
  secretTabHold: string;
  secretTabTvCountdown: string;
  secretHoldBtn: string;
  secretHoldRelease: string;
  secretStartPlayingBtn: string;
  secretCountdownBtn: string;
  secretCountdownWarning: string;
  secretQrLocalhostTip: string;
  secretQrBaseUrlLabel: string;
  secretQrErrorFallback: string;
  secretQrTryTvModeBtn: string;
  secretMobileHeader: string;
  secretMobileTabooLabel: string;
  secretMobileHintLabel: string;
  secretMobileQuoteLabel: string;
  secretMobileReadyTip: string;
  challengePointsAvailable: string;
  challengeReelSwapBtn: string;
  challengeWinBtn: string;
  challengeFailBtn: string;
  challengeTabooFaultBtn: string;
  challengeNextClueBtn: string;
  challengeBuzzerBtn: string;
  challengeResumeBlurBtn: string;
  challengeGuessPlaceholder: string;
  challengeSubmitGuess: string;
  challengeWrongGuess: string;
  challengeCouchCheckBtn: string;
  challengeCouchRevealTitle: string;
  challengeCouchYesBtn: string;
  challengeCouchNoBtn: string;
  challengeReboundBanner: string;
  challengeReboundDesc: string;
  challengeReboundOralBtn: string;
  challengeReboundSkip: string;
  challengeTimeUpBadge: string;
  timerPause: string;
  timerResume: string;
  timerSecondsAria: string;
  tabooRefereeShow: string;
  tabooRefereeHide: string;
  inputModeChoices: string;
  inputModeSearch: string;
  posterMysteryAlt: string;
  frameAlt: string;
  blurMeterAria: string;
  challengeCastLockedActor: string;
  challengeOneWordCount: string;
  challengeOneWordAdd: string;
  challengeFallbackPosterTag: string;
  challengeStoryboardFrame: string;
  challengeCastPrompt: string;
  challengeCastYearOlder: string;
  challengeCastYearNewer: string;
  challengeCastYearExact: string;
  challengeCastGenreMatch: string;
  challengeCastDirectorMatch: string;
  envelopes: [string, string, string, string, string];
  boardTitle: string;
  boardSubtitle: string;
  boardDrawDirectorBtn: string;
  resolutionCorrect: string;
  resolutionReboundWin: string;
  resolutionMissed: string;
  resolutionOscarEarned: string;
  resolutionDirector: string;
  resolutionCast: string;
  resolutionOriginalTitle: string;
  resolutionNextTurnBtn: string;
  victoryTitle: string;
  victorySubtitle: string;
  victoryRematchBtn: string;
  victoryLobbyBtn: string;
  victoryStatCorrect: string;
  victoryStatStreak: string;
  victoryStatOscars: string;
  settingsTitle: string;
  settingsLangLabel: string;
  settingsThemeLabel: string;
  settingsDisplayLabel: string;
  settingsMusicLabel: string;
  settingsMusicOff: string;
  settingsMusicLow: string;
  settingsMusicMedium: string;
  settingsTmdbLabel: string;
  settingsTmdbHelp: string;
  settingsTmdbTestBtn: string;
  settingsTmdbOk: string;
  settingsTmdbFail: string;
  settingsResetHistoryBtn: string;
  settingsResetHistoryDone: string;
  closeBtn: string;
  rulesTitle: string;
  directorDeckTitle: string;
  directorDeckDrawBtn: string;
  printTitle: string;
  printBtn: string;
  printTabDirector: string;
  printTabMovies: string;
  printTabBoard: string;
  printIncludeQr: string;
  printPackSize: string;
  printLangLabel: string;
  printTierLabel: string;
  printAllTiers: string;
  printShuffleBtn: string;
  printLocalhostQrNote: string;
  footerCodeLabel: string;
  footerContentLabel: string;
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  ca: {
    appName: 'Claqueta',
    appSubtitle: 'El Gran Joc del Cinema',
    resumeBannerTitle: 'Tens una partida en curs guardada!',
    resumeBannerBtn: 'Reprendre partida',
    discardMatchBtn: 'Descartar',
    navRules: 'Instruccions',
    navPrint: 'Imprimir Joc Físic',
    navDirectorDeck: 'Cartes Director',
    navSettings: 'Configuració',
    navHome: 'Vestíbul',
    navFullscreen: 'Pantalla completa',
    navMute: 'Silenciar sons',
    navUnmute: 'Activar sons',
    navMusicOn: 'Silenciar música de fons',
    navMusicOff: 'Activar música de fons',
    navThemeDark: 'Sala Fosca',
    navThemeLight: 'Matinée Clar',
    navMainAria: 'Navegació principal',
    tvRemoteHint: 'Comandament TV: ▲▼◄► + OK',
    navTvModeOn: 'Mode TV',
    navTvModeOff: 'Mode Tauleta',
    navTvModeTitle: 'Canviar entre Mode Smart TV (16:9 sense scroll + D-Pad) i Mode Tauleta/PC',
    navSwitchLangTitle: 'Canviar idioma Català / Castellano',
    lobbyAdvancedFilters: 'Filtres avançats: Dècades, Gèneres i Categories',
    lobbyHeroTag: 'Festa · Família · TV & Tauleta',
    lobbyHeroDesc:
      'Endevina pel·lícules per torns amb Mímica, Tabú, Fotogrames (Framed), Expedient Screendle i Connexió d’Estrelles (Actorle).',
    lobbyTeamsTitle: '1. Equips o Jugadors',
    lobbyAddTeam: 'Afegir equip',
    lobbyTeamPlaceholder: 'Nom de l’equip',
    lobbyModeTitle: '2. Mode de Partida',
    lobbyDisplayTitle: 'Pantalla de Joc',
    displayTablet: 'Tauleta / Portàtil (Passa la Claqueta)',
    displayTabletDesc: 'Botó «Mantén premut» per veure cartes secretes al mateix dispositiu.',
    displayTv: 'TV / Projector (Gran Pantalla + QR Mòbil)',
    displayTvDesc: 'Tipografia gran a 3 metres i codis QR instantanis per a l’actor.',
    lobbyFiltersTitle: '3. Cartellera i Proves',
    lobbyTiersLabel: 'Nivell de Crispetes',
    lobbyDecadesLabel: 'Dècades',
    lobbyGenresLabel: 'Gèneres',
    lobbyCategoriesLabel: 'Les 5 Categories d’Estatueta',
    lobbyCatalogAvailable: 'pel·lícules disponibles amb aquests filtres',
    lobbyStartBtn: '1, 2, 3... ACCIÓ!',
    lobbyNotEnoughMovies: 'Amplia algun filtre: calen almenys 4 pel·lícules disponibles.',
    lobbyTmdbNotice: 'Fotos reals TMDB opcionals (ara jugues amb pòsters Art-Déco offline). Activa-les a Configuració.',
    lobbyTmdbActive: 'Connexió TMDB activa: fotogrames HD i pòsters sense títol habilitats!',
    lobbyReboundToggle: 'Permetre Rebot (un altre equip pot robar punts si fallen)',
    lobbyTurnSeconds: 'Temps de bobina (segons)',
    lobbyReelSwaps: 'Comodins «Canvi de Bobina» (canviar pel·lícula) / equip',
    lobbyTargetRounds: 'Rondes totals',
    lobbyTargetPoints: 'Meta de punts',
    lobbyByRounds: 'Per rondes',
    lobbyByPoints: 'Per punts',
    modes: {
      oscars_gala: {
        title: '🏆 Gala dels Oscars',
        desc: 'Aconsegueix 1 Estatueta de cadascuna de les 5 categories i supera la Gran Estrena final.',
      },
      quick: {
        title: '⚡ Sessió Ràpida',
        desc: 'Partida àgil a un nombre de rondes o meta de punts. Guanya qui més encerti!',
      },
      board_companion: {
        title: '🎲 Assistent de Tauler Físic',
        desc: 'Juga amb el tauler imprès sobre la taula i toca a la pantalla la casella on caiguis.',
      },
    },
    tiers: {
      family: { label: 'Familiar / Infantil', emoji: '🍿' },
      blockbuster: { label: 'Taquillazos', emoji: '🎬' },
      cinephile: { label: 'Cinèfil / Clàssics', emoji: '🎞️' },
    },
    decades: {
      pre80s: 'Clàssics (<1980)',
      '1980s': '80s',
      '1990s': '90s',
      '2000s': '2000s',
      '2010s': '2010s',
      '2020s': '2020s',
    },
    genres: {
      animation: 'Animació',
      adventure: 'Aventures',
      scifi: 'Ciència-Ficció',
      comedy: 'Comèdia',
      drama: 'Drama',
      action: 'Acció',
      thriller: 'Thriller / Misteri',
      fantasy: 'Fantasia',
      musical: 'Musical',
      romance: 'Romàntica',
    },
    categories: {
      performance: {
        name: 'Interpretació',
        statuette: 'Oscar a la Millor Interpretació',
        shortDesc: 'Mímica sense parlar o Cita / Taral·leja la BSO',
      },
      censored: {
        name: 'Guió Censurat',
        statuette: 'Oscar al Millor Guió Censurat',
        shortDesc: 'Paraules Tabú (5 prohibides) o Una Sola Paraula',
      },
      visual: {
        name: 'Fotografia',
        statuette: 'Oscar a la Millor Fotografia',
        shortDesc: 'Fotograma a fotograma (Framed) o Pòster Desenfocat',
      },
      dossier: {
        name: 'Muntatge',
        statuette: 'Oscar al Millor Muntatge',
        shortDesc: 'Expedient Screendle amb 5 sobres de pistes',
      },
      cast: {
        name: 'Repartiment',
        statuette: 'Oscar al Millor Repartiment',
        shortDesc: 'Connexió d’Estrelles i filmografia censurada (Actorle)',
      },
    },
    submodes: {
      mime: {
        name: 'Mímica de Claqueta',
        instruction: 'Representa la pel·lícula o una escena icònica sense dir ni una paraula ni fer sons.',
      },
      quote_hum: {
        name: 'Cita o Taral·leja la BSO',
        instruction: 'Taral·leja la banda sonora o interpreta un tràiler èpic sense dir noms propis ni paraules del títol.',
      },
      taboo: {
        name: 'Paraules Tabú',
        instruction: 'Fes que el teu equip endevini la pel·lícula sense pronunciar cap de les 5 paraules prohibides.',
      },
      one_word: {
        name: 'Una Sola Paraula',
        instruction: 'Només pots dir 1 paraula pista per intent (fins a 5 paraules). Com menys en diguis, més punts!',
      },
      framed: {
        name: 'Fotograma a Fotograma (Framed)',
        instruction: 'Endevina el títol destapant fins a 5 fotogrames progressius. Com abans l’encertis, més punts (5→1)!',
      },
      poster_blur: {
        name: 'Cartell Desenfocat',
        instruction: 'El cartell s’enfoca cada 6 segons i perd 1 punt a cada pas (5→1 pts). Prem el BRUNZIDOR (o ESPAI) per congelar els punts i respondre!',
      },
      screendle: {
        name: 'Expedient Secret (Screendle)',
        instruction: 'Obre sobres de pistes pas a pas (Any, Direcció, Actors, Pista i Sinopsi censurada) per deduir el film.',
      },
      actorle_link: {
        name: 'Connexió d’Estrelles (Actorle)',
        instruction: 'Quina pel·lícula uneix aquest repartiment? Destapa les seves filmografies censurades o prova un títol!',
      },
    },
    turnIntroTurnOf: 'Torn de',
    turnIntroRound: 'Ronda',
    turnIntroFinaleBadge: '✨ GRAN ESTRENA FINAL — GUANYA AQUESTA PROVA PER EMPEORTAR-TE LA GALA!',
    turnIntroChooseSubmode: 'Tria la modalitat de prova:',
    turnIntroActionBtn: '1, 2, 3... ACCIÓ!',
    secretTitle: 'Guió Secret per a l’Actor / Actriu',
    secretSubtitleTv: 'Que només ho vegi qui fa la prova! Escaneja el QR amb el mòbil o demana que tanquin els ulls.',
    secretSubtitleTablet: 'Passa la tauleta només a la persona que interpretarà o donarà les pistes.',
    secretTabQr: '📱 QR Mòbil (TV)',
    secretTabHold: '👆 Mantén Premut (Tauleta)',
    secretTabTvCountdown: '👀 5 segons a la TV',
    secretHoldBtn: 'MANTÉN PREMUT AQUÍ PER VEURE LA PEL·LÍCULA SECRETA',
    secretHoldRelease: 'Deixa anar per tornar-ho a amagar abans de començar!',
    secretStartPlayingBtn: 'Ja ho tinc! Engega el cronòmetre 🎬',
    secretCountdownBtn: 'Tothom aparta la vista! Mostrar 6 segons',
    secretCountdownWarning: 'Aparteu la vista de la pantalla! Es mostrarà en...',
    secretQrLocalhostTip: 'Consell TV local: si estàs en localhost, posa la IP de la teva Wi-Fi (ex. http://192.168.1.50:5173) perquè el mòbil ho obri.',
    secretQrBaseUrlLabel: 'URL base per al QR (opcional)',
    secretQrErrorFallback: 'No s’ha pogut generar el codi QR en aquest navegador de TV.',
    secretQrTryTvModeBtn: '👀 Usar mode 5 segons a la TV',
    secretMobileHeader: 'Targeta Secreta · Claqueta',
    secretMobileTabooLabel: 'PARAULES PROHIBIDES (TABÚ)',
    secretMobileHintLabel: 'Pista d’ajuda per inspirar-te',
    secretMobileQuoteLabel: 'Cita / BSO suggerida',
    secretMobileReadyTip: 'Quan estiguis a punt, premeu «Engega el cronòmetre» a la pantalla principal!',
    challengePointsAvailable: 'En joc',
    challengeReelSwapBtn: 'Canvi de Bobina',
    challengeWinBtn: 'Encertat! 🏆',
    challengeFailBtn: 'Temps esgotat / Passar',
    challengeTabooFaultBtn: 'Ha dit Tabú! 🚨',
    challengeNextClueBtn: 'Següent pista (-1 pt)',
    challengeBuzzerBtn: '🔔 BRUNZIDOR! Congela i respon',
    challengeResumeBlurBtn: 'Seguir enfocant (-1 pt)',
    challengeGuessPlaceholder: 'Escriu el títol en català, castellà o original...',
    challengeSubmitGuess: 'Comprovar',
    challengeWrongGuess: 'No és aquesta! Segueix provant o obre una pista.',
    challengeCouchCheckBtn: 'Mode Sofà TV: Dir en veu alta i comprovar 👁️',
    challengeCouchRevealTitle: 'La resposta correcta és:',
    challengeCouchYesBtn: 'L’hem encertat! ✅',
    challengeCouchNoBtn: 'Hem fallat ❌',
    challengeReboundBanner: '⚡ OPORTUNITAT DE REBOT!',
    challengeReboundDesc: '1 únic intent! Algun altre equip sap quina pel·lícula és? Qui l’encerti s’emporta +{points} punts!',
    challengeReboundOralBtn: 'Encertat oral (+{points} pts)',
    challengeReboundSkip: 'Ningú la sap — Revelar pel·lícula',
    challengeTimeUpBadge: 'TEMPS!',
    timerPause: 'Pausa',
    timerResume: 'Reprendre',
    timerSecondsAria: '{seconds} segons',
    tabooRefereeShow: 'Mostrar les 5 paraules Tabú per a l’àrbitre',
    tabooRefereeHide: 'Amagar paraules Tabú (àrbitre)',
    inputModeChoices: '4 Opcions · màx. 3 pts',
    inputModeSearch: 'Escriure títol · fins a 5 pts',
    posterMysteryAlt: 'Cartell de la pel·lícula misteriosa',
    frameAlt: 'Fotograma {n}',
    blurMeterAria: 'Nivells d’enfocament',
    challengeCastLockedActor: 'Intèrpret #{n} (bloquejat)',
    challengeOneWordCount: 'Paraules pista utilitzades',
    challengeOneWordAdd: 'Dir una altra paraula (-1 pt)',
    challengeFallbackPosterTag: 'Cartell Art-Déco (Mode Offline)',
    challengeStoryboardFrame: 'Fotograma Storyboard',
    challengeCastPrompt: 'Quina pel·lícula protagonitzen junts aquests intèrprets?',
    challengeCastYearOlder: 'Més antiga ↓',
    challengeCastYearNewer: 'Més recent ↑',
    challengeCastYearExact: 'Any exacte!',
    challengeCastGenreMatch: 'Gènere compartit',
    challengeCastDirectorMatch: 'Mateix director!',
    envelopes: [
      '1. Fitxa Tècnica (Any, Gènere i Durada)',
      '2. Direcció',
      '3. Protagonistes Principals',
      '4. Pista Icònica / Cita / BSO',
      '5. Sinopsi Censurada',
    ],
    boardTitle: 'Tauler Físic «Passeig de la Fama»',
    boardSubtitle: 'Mou el teu peó sobre el tauler imprès i toca aquí la casella on hagis caigut:',
    boardDrawDirectorBtn: '🃏 Casella Catifa Vermella (Robar Carta Director)',
    resolutionCorrect: 'TALLAT I PERFECTE! 🏆',
    resolutionReboundWin: 'ROBATORI DE REBOT MAGISTRAL! ⚡',
    resolutionMissed: 'FI DE BOBINA!',
    resolutionOscarEarned: 'Nova Estatueta guanyada:',
    resolutionDirector: 'Direcció',
    resolutionCast: 'Repartiment',
    resolutionOriginalTitle: 'Títol original',
    resolutionNextTurnBtn: 'Següent torn →',
    victoryTitle: 'I L’OSCAR ÉS PER A...',
    victorySubtitle: 'Gran Gala Final de Claqueta',
    victoryRematchBtn: 'Nova partida amb els mateixos equips 🎬',
    victoryLobbyBtn: 'Tornar al Vestíbul',
    victoryStatCorrect: 'Encerts',
    victoryStatStreak: 'Millor ratxa',
    victoryStatOscars: 'Estatuetes',
    settingsTitle: 'Configuració de la Sala',
    settingsLangLabel: 'Idioma de la interfície i pistes',
    settingsThemeLabel: 'Ambientació visual',
    settingsDisplayLabel: 'Mida i mode de pantalla',
    settingsMusicLabel: 'Música de fons (Sala de cinema)',
    settingsMusicOff: '🔇 Apagada',
    settingsMusicLow: '🎵 Suau',
    settingsMusicMedium: '🎶 Normal',
    settingsTmdbLabel: 'Token TMDB API (Opcional — Fotogrames i Pòsters HD reals)',
    settingsTmdbHelp: 'Pots obtenir un Read Access Token gratuït a themoviedb.org/settings/api. Es desa només al teu navegador.',
    settingsTmdbTestBtn: 'Provar connexió',
    settingsTmdbOk: 'Connexió correcta amb TMDB! Fotogrames HD activats.',
    settingsTmdbFail: 'No s’ha pogut validar el token. Revisa que no hi hagi espais sobrers.',
    settingsResetHistoryBtn: 'Reiniciar historial de pel·lícules ja jugades',
    settingsResetHistoryDone: 'Historial reiniciat! Totes les pel·lícules tornen a la baralla.',
    closeBtn: 'Tancar',
    rulesTitle: 'Com es juga a Claqueta',
    directorDeckTitle: 'Baralla «Tall del Director»',
    directorDeckDrawBtn: 'Robar una carta aleatòria 🃏',
    printTitle: 'Estudi d’Impressió A4 (Joc Físic)',
    printBtn: 'Imprimir / Desar com a PDF (A4)',
    printTabDirector: '🃏 24 Cartes Director',
    printTabMovies: '🎟️ Targetes de Pel·lícula',
    printTabBoard: '🗺️ Tauler Físic + Peons',
    printIncludeQr: 'Incloure codi QR a cada targeta de pel·lícula',
    printPackSize: 'Nombre de targetes',
    printLangLabel: 'Idioma d’impressió',
    printTierLabel: 'Nivell de pel·lícules',
    printAllTiers: 'Tots els nivells',
    printShuffleBtn: 'Nou paquet aleatori',
    printLocalhostQrNote: 'Mode local detectat: els QR impresos apunten automàticament a la web pública (elcordones.github.io/claqueta) perquè funcionin sempre en paper.',
    footerCodeLabel: 'Codi',
    footerContentLabel: 'Contingut',
  },
  es: {
    appName: 'Claqueta',
    appSubtitle: 'El Gran Juego del Cine',
    resumeBannerTitle: '¡Tienes una partida en curso guardada!',
    resumeBannerBtn: 'Reanudar partida',
    discardMatchBtn: 'Descartar',
    navRules: 'Instrucciones',
    navPrint: 'Imprimir Juego Físico',
    navDirectorDeck: 'Cartas Director',
    navSettings: 'Ajustes',
    navHome: 'Vestíbulo',
    navFullscreen: 'Pantalla completa',
    navMute: 'Silenciar sonidos',
    navUnmute: 'Activar sonidos',
    navMusicOn: 'Silenciar música de fondo',
    navMusicOff: 'Activar música de fondo',
    navThemeDark: 'Sala Oscura',
    navThemeLight: 'Matinée Claro',
    navMainAria: 'Navegación principal',
    tvRemoteHint: 'Mando TV: ▲▼◄► + OK',
    navTvModeOn: 'Modo TV',
    navTvModeOff: 'Modo Tablet',
    navTvModeTitle: 'Cambiar entre Modo Smart TV (16:9 sin scroll + D-Pad) y Modo Tablet/PC',
    navSwitchLangTitle: 'Cambiar idioma Català / Castellano',
    lobbyAdvancedFilters: 'Filtros avanzados: Décadas, Géneros y Categorías',
    lobbyHeroTag: 'Fiesta · Familia · TV & Tablet',
    lobbyHeroDesc:
      'Adivina películas por turnos con Mímica, Tabú, Fotogramas (Framed), Expediente Screendle y Conexión de Estrellas (Actorle).',
    lobbyTeamsTitle: '1. Equipos o Jugadores',
    lobbyAddTeam: 'Añadir equipo',
    lobbyTeamPlaceholder: 'Nombre del equipo',
    lobbyModeTitle: '2. Modo de Partida',
    lobbyDisplayTitle: 'Pantalla de Juego',
    displayTablet: 'Tablet / Portátil (Pasa la Claqueta)',
    displayTabletDesc: 'Botón «Mantén pulsado» para ver cartas secretas en el mismo dispositivo.',
    displayTv: 'TV / Proyector (Gran Pantalla + QR Móvil)',
    displayTvDesc: 'Tipografía grande a 3 metros y códigos QR instantáneos para el actor.',
    lobbyFiltersTitle: '3. Cartelera y Pruebas',
    lobbyTiersLabel: 'Nivel de Palomitas',
    lobbyDecadesLabel: 'Décadas',
    lobbyGenresLabel: 'Géneros',
    lobbyCategoriesLabel: 'Las 5 Categorías de Estatuilla',
    lobbyCatalogAvailable: 'películas disponibles con estos filtros',
    lobbyStartBtn: '1, 2, 3... ¡ACCIÓN!',
    lobbyNotEnoughMovies: 'Amplía algún filtro: se necesitan al menos 4 películas disponibles.',
    lobbyTmdbNotice: 'Fotos reales TMDB opcionales (ahora juegas con carteles Art-Déco offline). Actívalas en Ajustes.',
    lobbyTmdbActive: 'Conexión TMDB activa: ¡fotogramas HD y pósters sin título habilitados!',
    lobbyReboundToggle: 'Permitir Rebote (otro equipo puede robar puntos si fallan)',
    lobbyTurnSeconds: 'Tiempo de bobina (segundos)',
    lobbyReelSwaps: 'Comodines «Cambio de Bobina» (cambiar película) / equipo',
    lobbyTargetRounds: 'Rondas totales',
    lobbyTargetPoints: 'Meta de puntos',
    lobbyByRounds: 'Por rondas',
    lobbyByPoints: 'Por puntos',
    modes: {
      oscars_gala: {
        title: '🏆 Gala de los Óscar',
        desc: 'Consigue 1 Estatuilla de cada una de las 5 categorías y supera el Gran Estreno final.',
      },
      quick: {
        title: '⚡ Sesión Rápida',
        desc: 'Partida ágil a un número de rondas o meta de puntos. ¡Gana quien más acierte!',
      },
      board_companion: {
        title: '🎲 Asistente de Tablero Físico',
        desc: 'Juega con el tablero impreso sobre la mesa y pulsa en pantalla la casilla en la que caigas.',
      },
    },
    tiers: {
      family: { label: 'Familiar / Infantil', emoji: '🍿' },
      blockbuster: { label: 'Taquillazos', emoji: '🎬' },
      cinephile: { label: 'Cinéfilo / Clásicos', emoji: '🎞️' },
    },
    decades: {
      pre80s: 'Clásicos (<1980)',
      '1980s': '80s',
      '1990s': '90s',
      '2000s': '2000s',
      '2010s': '2010s',
      '2020s': '2020s',
    },
    genres: {
      animation: 'Animación',
      adventure: 'Aventuras',
      scifi: 'Ciencia Ficción',
      comedy: 'Comedia',
      drama: 'Drama',
      action: 'Acción',
      thriller: 'Thriller / Misterio',
      fantasy: 'Fantasía',
      musical: 'Musical',
      romance: 'Romántica',
    },
    categories: {
      performance: {
        name: 'Interpretación',
        statuette: 'Óscar a Mejor Interpretación',
        shortDesc: 'Mímica sin hablar o Cita / Tararea la BSO',
      },
      censored: {
        name: 'Guion Censurado',
        statuette: 'Óscar a Mejor Guion Censurado',
        shortDesc: 'Palabras Tabú (5 prohibidas) o Una Sola Palabra',
      },
      visual: {
        name: 'Fotografía',
        statuette: 'Óscar a Mejor Fotografía',
        shortDesc: 'Fotograma a fotograma (Framed) o Póster Desenfocado',
      },
      dossier: {
        name: 'Montaje',
        statuette: 'Óscar a Mejor Montaje',
        shortDesc: 'Expediente Screendle con 5 sobres de pistas',
      },
      cast: {
        name: 'Reparto',
        statuette: 'Óscar a Mejor Reparto',
        shortDesc: 'Conexión de Estrellas y filmografía censurada (Actorle)',
      },
    },
    submodes: {
      mime: {
        name: 'Mímica de Claqueta',
        instruction: 'Representa la película o una escena icónica sin decir ni una palabra ni hacer sonidos.',
      },
      quote_hum: {
        name: 'Cita o Tararea la BSO',
        instruction: 'Tararea la banda sonora o interpreta un tráiler épico sin decir nombres propios ni el título.',
      },
      taboo: {
        name: 'Palabras Tabú',
        instruction: 'Haz que tu equipo adivine la película sin pronunciar ninguna de las 5 palabras prohibidas.',
      },
      one_word: {
        name: 'Una Sola Palabra',
        instruction: 'Solo puedes decir 1 palabra pista por intento (hasta 5 palabras). ¡Cuantas menos digas, más puntos!',
      },
      framed: {
        name: 'Fotograma a Fotograma (Framed)',
        instruction: 'Adivina el título destapando hasta 5 fotogramas progresivos. ¡Cuanto antes aciertes, más puntos (5→1)!',
      },
      poster_blur: {
        name: 'Cartel Desenfocado',
        instruction: 'El cartel se enfoca cada 6 segundos y pierde 1 punto en cada paso (5→1 pts). ¡Pulsa el TIMBRE (o ESPACIO) para congelar los puntos y responder!',
      },
      screendle: {
        name: 'Expediente Secreto (Screendle)',
        instruction: 'Abre sobres de pistas paso a paso (Año, Dirección, Actores, Pista y Sinopsis censurada) para deducirlo.',
      },
      actorle_link: {
        name: 'Conexión de Estrellas (Actorle)',
        instruction: '¿Qué película une a este reparto? Destapa sus filmografías censuradas o prueba un título.',
      },
    },
    turnIntroTurnOf: 'Turno de',
    turnIntroRound: 'Ronda',
    turnIntroFinaleBadge: '✨ GRAN ESTRENO FINAL — ¡GANA ESTA PRUEBA PARA LLEVARTE LA GALA!',
    turnIntroChooseSubmode: 'Elige la modalidad de prueba:',
    turnIntroActionBtn: '1, 2, 3... ¡ACCIÓN!',
    secretTitle: 'Guion Secreto para el Actor / Actriz',
    secretSubtitleTv: '¡Que solo lo vea quien hace la prueba! Escanea el QR con el móvil o pedid que cierren los ojos.',
    secretSubtitleTablet: 'Pasa la tablet solo a la persona que va a interpretar o dar las pistas.',
    secretTabQr: '📱 QR Móvil (TV)',
    secretTabHold: '👆 Mantén Pulsado (Tablet)',
    secretTabTvCountdown: '👀 5 segundos en TV',
    secretHoldBtn: 'MANTÉN PULSADO AQUÍ PARA VER LA PELÍCULA SECRETA',
    secretHoldRelease: '¡Suelta para volver a ocultarlo antes de empezar!',
    secretStartPlayingBtn: '¡Lo tengo! Arranca el cronómetro 🎬',
    secretCountdownBtn: '¡Todos apartad la vista! Mostrar 6 segundos',
    secretCountdownWarning: '¡Apartad la vista de la pantalla! Se mostrará en...',
    secretQrLocalhostTip: 'Consejo TV local: si estás en localhost, escribe tu IP Wi-Fi (ej. http://192.168.1.50:5173) para abrirlo desde el móvil.',
    secretQrBaseUrlLabel: 'URL base para el QR (opcional)',
    secretQrErrorFallback: 'No se pudo generar el código QR en este navegador de TV.',
    secretQrTryTvModeBtn: '👀 Usar modo 5 segundos en TV',
    secretMobileHeader: 'Tarjeta Secreta · Claqueta',
    secretMobileTabooLabel: 'PALABRAS PROHIBIDAS (TABÚ)',
    secretMobileHintLabel: 'Pista de ayuda para inspirarte',
    secretMobileQuoteLabel: 'Cita / BSO sugerida',
    secretMobileReadyTip: '¡Cuando estés listo/a, pulsad «Arranca el cronómetro» en la pantalla principal!',
    challengePointsAvailable: 'En juego',
    challengeReelSwapBtn: 'Cambio de Bobina',
    challengeWinBtn: '¡Acertado! 🏆',
    challengeFailBtn: 'Tiempo agotado / Pasar',
    challengeTabooFaultBtn: '¡Dijo Tabú! 🚨',
    challengeNextClueBtn: 'Siguiente pista (-1 pt)',
    challengeBuzzerBtn: '🔔 ¡TIMBRE! Congela y responde',
    challengeResumeBlurBtn: 'Seguir enfocando (-1 pt)',
    challengeGuessPlaceholder: 'Escribe el título en español, catalán u original...',
    challengeSubmitGuess: 'Comprobar',
    challengeWrongGuess: '¡No es esa! Sigue probando o abre otra pista.',
    challengeCouchCheckBtn: 'Modo Sofá TV: Decir en voz alta y comprobar 👁️',
    challengeCouchRevealTitle: 'La respuesta correcta es:',
    challengeCouchYesBtn: '¡Hemos acertado! ✅',
    challengeCouchNoBtn: 'Hemos fallado ❌',
    challengeReboundBanner: '⚡ ¡OPORTUNIDAD DE REBOTE!',
    challengeReboundDesc: '¡1 único intento! ¿Algún otro equipo sabe qué película es? ¡Quien acierte se lleva +{points} puntos!',
    challengeReboundOralBtn: 'Acertado oral (+{points} pts)',
    challengeReboundSkip: 'Nadie la sabe — Revelar película',
    challengeTimeUpBadge: '¡TIEMPO!',
    timerPause: 'Pausa',
    timerResume: 'Reanudar',
    timerSecondsAria: '{seconds} segundos',
    tabooRefereeShow: 'Mostrar las 5 palabras Tabú para el árbitro',
    tabooRefereeHide: 'Ocultar palabras Tabú (árbitro)',
    inputModeChoices: '4 Opciones · máx. 3 pts',
    inputModeSearch: 'Escribir título · hasta 5 pts',
    posterMysteryAlt: 'Cartel de la película misteriosa',
    frameAlt: 'Fotograma {n}',
    blurMeterAria: 'Niveles de enfoque',
    challengeCastLockedActor: 'Intérprete #{n} (bloqueado)',
    challengeOneWordCount: 'Palabras pista utilizadas',
    challengeOneWordAdd: 'Decir otra palabra (-1 pt)',
    challengeFallbackPosterTag: 'Cartel Art-Déco (Modo Offline)',
    challengeStoryboardFrame: 'Fotograma Storyboard',
    challengeCastPrompt: '¿Qué película protagonizan juntos estos intérpretes?',
    challengeCastYearOlder: 'Más antigua ↓',
    challengeCastYearNewer: 'Más reciente ↑',
    challengeCastYearExact: '¡Año exacto!',
    challengeCastGenreMatch: 'Género compartido',
    challengeCastDirectorMatch: '¡Mismo director!',
    envelopes: [
      '1. Ficha Técnica (Año, Género y Duración)',
      '2. Dirección',
      '3. Protagonistas Principales',
      '4. Pista Icónica / Cita / BSO',
      '5. Sinopsis Censurada',
    ],
    boardTitle: 'Tablero Físico «Paseo de la Fama»',
    boardSubtitle: 'Mueve tu peón sobre el tablero impreso y pulsa aquí la casilla donde hayas caído:',
    boardDrawDirectorBtn: '🃏 Casilla Alfombra Roja (Robar Carta Director)',
    resolutionCorrect: '¡CORTEN Y PERFECTO! 🏆',
    resolutionReboundWin: '¡ROBO DE REBOTE MAGISTRAL! ⚡',
    resolutionMissed: '¡FIN DE BOBINA!',
    resolutionOscarEarned: 'Nueva Estatuilla ganada:',
    resolutionDirector: 'Dirección',
    resolutionCast: 'Reparto',
    resolutionOriginalTitle: 'Título original',
    resolutionNextTurnBtn: 'Siguiente turno →',
    victoryTitle: 'Y EL ÓSCAR ES PARA...',
    victorySubtitle: 'Gran Gala Final de Claqueta',
    victoryRematchBtn: 'Nueva partida con los mismos equipos 🎬',
    victoryLobbyBtn: 'Volver al Vestíbulo',
    victoryStatCorrect: 'Aciertos',
    victoryStatStreak: 'Mejor racha',
    victoryStatOscars: 'Estatuillas',
    settingsTitle: 'Ajustes de la Sala',
    settingsLangLabel: 'Idioma de la interfaz y pistas',
    settingsThemeLabel: 'Ambientación visual',
    settingsDisplayLabel: 'Tamaño y modo de pantalla',
    settingsMusicLabel: 'Música de fondo (Sala de cine)',
    settingsMusicOff: '🔇 Apagada',
    settingsMusicLow: '🎵 Suave',
    settingsMusicMedium: '🎶 Normal',
    settingsTmdbLabel: 'Token TMDB API (Opcional — Fotogramas y Pósters HD reales)',
    settingsTmdbHelp: 'Consigue un Read Access Token gratuito en themoviedb.org/settings/api. Se guarda solo en tu navegador.',
    settingsTmdbTestBtn: 'Probar conexión',
    settingsTmdbOk: '¡Conexión correcta con TMDB! Fotogramas HD activados.',
    settingsTmdbFail: 'No se pudo validar el token. Revisa que no haya espacios sobrantes.',
    settingsResetHistoryBtn: 'Reiniciar historial de películas ya jugadas',
    settingsResetHistoryDone: '¡Historial reiniciado! Todas las películas vuelven a la baraja.',
    closeBtn: 'Cerrar',
    rulesTitle: 'Cómo se juega a Claqueta',
    directorDeckTitle: 'Baraja «Montaje del Director»',
    directorDeckDrawBtn: 'Robar una carta aleatoria 🃏',
    printTitle: 'Estudio de Impresión A4 (Juego Físico)',
    printBtn: 'Imprimir / Guardar como PDF (A4)',
    printTabDirector: '🃏 24 Cartas Director',
    printTabMovies: '🎟️ Tarjetas de Película',
    printTabBoard: '🗺️ Tablero Físico + Peones',
    printIncludeQr: 'Incluir código QR en cada tarjeta de película',
    printPackSize: 'Número de tarjetas',
    printLangLabel: 'Idioma de impresión',
    printTierLabel: 'Nivel de películas',
    printAllTiers: 'Todos los niveles',
    printShuffleBtn: 'Nuevo paquete aleatorio',
    printLocalhostQrNote: 'Modo local detectado: los QR impresos apuntan automáticamente a la web pública (elcordones.github.io/claqueta) para que funcionen siempre en papel.',
    footerCodeLabel: 'Código',
    footerContentLabel: 'Contenido',
  },
};
