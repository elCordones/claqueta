import { MovieEntry } from '../../types/game';

export const FAMILY_MOVIES: MovieEntry[] = [
  {
    id: 'toy-story',
    tmdbId: 862,
    year: 1995,
    decade: '1990s',
    runtimeMin: 81,
    genres: ['animation', 'adventure', 'comedy'],
    tier: 'family',
    director: 'John Lasseter',
    cast: [
      { name: 'Tom Hanks', knownFor: [{ titleCa: 'Forrest Gump', titleEs: 'Forrest Gump', year: 1994 }, { titleCa: 'Nàufrag', titleEs: 'Náufrago', year: 2000 }] },
      { name: 'Tim Allen', knownFor: [{ titleCa: 'Vaja Santa Claus', titleEs: '¡Vaya Santa Claus!', year: 1994 }, { titleCa: 'Herois fora d’òrbita', titleEs: 'Héroes fuera de órbita', year: 1999 }] },
      { name: 'Don Rickles', knownFor: [{ titleCa: 'Casino', titleEs: 'Casino', year: 1995 }, { titleCa: 'Els violents de Kelly', titleEs: 'Los violentos de Kelly', year: 1970 }] }
    ],
    title: { ca: 'Toy Story', es: 'Toy Story', original: 'Toy Story' },
    taboo: {
      ca: ['Joguines', 'Woody', 'Buzz', 'Vaquero', 'Astronauta'],
      es: ['Juguetes', 'Woody', 'Buzz', 'Vaquero', 'Astronauta']
    },
    censoredSynopsis: {
      ca: 'Un nino de drap favorit sent gelosia quan arriba un nou regal espacial a l’habitació del seu nen i tots dos es perden fora de casa.',
      es: 'Un muñeco de trapo favorito siente celos cuando llega un nuevo regalo espacial a la habitación de su niño y ambos se pierden fuera de casa.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Fins a l’infinit i més enllà!» / Cançó «Hi ha un amic en mi»',
      es: '«¡Hasta el infinito y más allá!» / Canción «Hay un amigo en mí»'
    },
    iconicHint: {
      ca: 'Un gos moll, una guardiola porc i el nom d’un nen escrit a la sola d’una bota.',
      es: 'Un perro muelle, una hucha cerdito y el nombre de un niño escrito en la suela de una bota.'
    }
  },
  {
    id: 'lion-king',
    tmdbId: 8587,
    year: 1994,
    decade: '1990s',
    runtimeMin: 88,
    genres: ['animation', 'adventure', 'musical'],
    tier: 'family',
    director: 'Roger Allers & Rob Minkoff',
    cast: [
      { name: 'Matthew Broderick', knownFor: [{ titleCa: 'Tot en un dia', titleEs: 'Todo en un día', year: 1986 }, { titleCa: 'Jocs de guerra', titleEs: 'Juegos de guerra', year: 1983 }] },
      { name: 'Jeremy Irons', knownFor: [{ titleCa: 'La missió', titleEs: 'La misión', year: 1986 }, { titleCa: 'La jungla de cristall: La venjança', titleEs: 'Jungla de cristal: La venganza', year: 1995 }] },
      { name: 'James Earl Jones', knownFor: [{ titleCa: 'La guerra de les galàxies', titleEs: 'La guerra de las galaxias', year: 1977 }, { titleCa: 'El príncep de Zamunda', titleEs: 'El príncipe de Zamunda', year: 1988 }] }
    ],
    title: { ca: 'El rei lleó', es: 'El rey león', original: 'The Lion King' },
    taboo: {
      ca: ['Simba', 'Mufasa', 'Àfrica', 'Sabana', 'Hakuna'],
      es: ['Simba', 'Mufasa', 'África', 'Sabana', 'Hakuna']
    },
    censoredSynopsis: {
      ca: 'Un jove cadell hereu fuig del seu regne després de la traïció del seu oncle i creix amb un suricata i un facoquer abans de reclamar el tron.',
      es: 'Un joven cachorro heredero huye de su reino tras la traición de su tío y crece con un suricato y un facóquero antes de reclamar el trono.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja «El cicle de la vida» o «Hakuna Matata»!',
      es: '¡Tararea «El ciclo sin fin» o «Hakuna Matata»!'
    },
    iconicHint: {
      ca: 'Un mandril aixeca un cadell al capdamunt d’una roca davant de tots els animals.',
      es: 'Un mandril levanta a un cachorro en lo alto de una roca ante todos los animales.'
    }
  },
  {
    id: 'shrek',
    tmdbId: 808,
    year: 2001,
    decade: '2000s',
    runtimeMin: 90,
    genres: ['animation', 'comedy', 'fantasy'],
    tier: 'family',
    director: 'Andrew Adamson & Vicky Jenson',
    cast: [
      { name: 'Mike Myers', knownFor: [{ titleCa: 'Austin Powers', titleEs: 'Austin Powers', year: 1997 }, { titleCa: 'El món de Wayne', titleEs: 'Wayne’s World', year: 1992 }] },
      { name: 'Eddie Murphy', knownFor: [{ titleCa: 'Superdetectiu a Hollywood', titleEs: 'Superdetective en Hollywood', year: 1984 }, { titleCa: 'El professor guillat', titleEs: 'El profesor chiflado', year: 1996 }] },
      { name: 'Cameron Diaz', knownFor: [{ titleCa: 'La màscara', titleEs: 'La máscara', year: 1994 }, { titleCa: 'Alguna cosa passa amb la Mary', titleEs: 'Algo pasa con Mary', year: 1998 }] }
    ],
    title: { ca: 'Shrek', es: 'Shrek', original: 'Shrek' },
    taboo: {
      ca: ['Ogre', 'Verd', 'Ase', 'Fiona', 'Pantà'],
      es: ['Ogro', 'Verde', 'Asno', 'Fiona', 'Pantano']
    },
    censoredSynopsis: {
      ca: 'Una criatura solitària veu la seva llar envaïda per personatges de contes i accepta rescatar una princesa custodiada per un drac per recuperar la pau.',
      es: 'Una criatura solitaria ve su hogar invadido por personajes de cuentos y acepta rescatar a una princesa custodiada por un dragón para recuperar la paz.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Els [████] són com les cebes, tenen capes!» / Cançó «All Star»',
      es: '«¡Los [████] son como las cebollas, tienen capas!» / Canción «All Star»'
    },
    iconicHint: {
      ca: 'Un animal xerraire que vol fer gofres al matí i una galeta de gingebre interrogada.',
      es: 'Un animal parlanchín que quiere hacer gofres por la mañana y una galleta de jengibre interrogada.'
    }
  },
  {
    id: 'finding-nemo',
    tmdbId: 12,
    year: 2003,
    decade: '2000s',
    runtimeMin: 100,
    genres: ['animation', 'adventure', 'comedy'],
    tier: 'family',
    director: 'Andrew Stanton',
    cast: [
      { name: 'Albert Brooks', knownFor: [{ titleCa: 'Drive', titleEs: 'Drive', year: 2011 }, { titleCa: 'Al fil de la notícia', titleEs: 'Al filo de la noticia', year: 1987 }] },
      { name: 'Ellen DeGeneres', knownFor: [{ titleCa: 'Buscant la Dory', titleEs: 'Buscando a Dory', year: 2016 }, { titleCa: 'EDtv', titleEs: 'EDtv', year: 1999 }] },
      { name: 'Willem Dafoe', knownFor: [{ titleCa: 'Spider-Man', titleEs: 'Spider-Man', year: 2002 }, { titleCa: 'Platoon', titleEs: 'Platoon', year: 1986 }] }
    ],
    title: { ca: 'Buscant en Nemo', es: 'Buscando a Nemo', original: 'Finding Nemo' },
    taboo: {
      ca: ['Peix', 'Pallasso', 'Dory', 'Oceà', 'Dentista'],
      es: ['Pez', 'Payaso', 'Dory', 'Océano', 'Dentista']
    },
    censoredSynopsis: {
      ca: 'Un pare sobreprotector travessa milers de quilòmetres sota l’aigua amb una companya molt oblidadissa per rescatar el seu fill capturat en una peixera a Sydney.',
      es: 'Un padre sobreprotector cruza miles de kilómetros bajo el agua con una compañera muy olvidadiza para rescatar a su hijo capturado en una pecera en Sídney.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Continua nedant, continua nedant!» / «P. Sherman, carrer Wallaby 42, Sydney»',
      es: '«¡Sigue nadando, sigue nadando!» / «P. Sherman, calle Wallaby 42, Sídney»'
    },
    iconicHint: {
      ca: 'Un tauró vegetarià en teràpia de grup i gavines que només criden «Meu!».',
      es: 'Un tiburón vegetariano en terapia de grupo y gaviotas que solo gritan «¡Mío!». '
    }
  },
  {
    id: 'coco',
    tmdbId: 354912,
    year: 2017,
    decade: '2010s',
    runtimeMin: 105,
    genres: ['animation', 'musical', 'fantasy'],
    tier: 'family',
    director: 'Lee Unkrich',
    cast: [
      { name: 'Anthony Gonzalez', knownFor: [{ titleCa: 'Icebox', titleEs: 'Icebox', year: 2018 }, { titleCa: 'Shameless', titleEs: 'Shameless', year: 2017 }] },
      { name: 'Gael García Bernal', knownFor: [{ titleCa: 'Amores perros', titleEs: 'Amores perros', year: 2000 }, { titleCa: 'Diaris de motocicleta', titleEs: 'Diarios de motocicleta', year: 2004 }] },
      { name: 'Benjamin Bratt', knownFor: [{ titleCa: 'Miss Agent Especial', titleEs: 'Miss Agente Especial', year: 2000 }, { titleCa: 'Traffic', titleEs: 'Traffic', year: 2000 }] }
    ],
    title: { ca: 'Coco', es: 'Coco', original: 'Coco' },
    taboo: {
      ca: ['Mèxic', 'Guitarra', 'Morts', 'Àvia', 'Música'],
      es: ['México', 'Guitarra', 'Muertos', 'Abuela', 'Música']
    },
    censoredSynopsis: {
      ca: 'Un nen d’una família de sabaters que prohibeix tocar instruments creua un pont de pètals taronges cap al món dels avantpassats per descobrir el seu origen.',
      es: 'Un niño de una familia de zapateros que prohíbe tocar instrumentos cruza un puente de pétalos naranjas hacia el mundo de los antepasados para descubrir su origen.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Cançó «Recorda’m» («Recuérdame») amb guitarra acústica.',
      es: 'Canción «Recuérdame» con guitarra acústica.'
    },
    iconicHint: {
      ca: 'Un gos sense pèl anomenat Dante, fotos a l’altar i una foto estripada sense cap.',
      es: 'Un perro sin pelo llamado Dante, fotos en el altar y una fotografía rota sin cabeza.'
    }
  },
  {
    id: 'inside-out',
    tmdbId: 150540,
    year: 2015,
    decade: '2010s',
    runtimeMin: 95,
    genres: ['animation', 'comedy', 'drama'],
    tier: 'family',
    director: 'Pete Docter',
    cast: [
      { name: 'Amy Poehler', knownFor: [{ titleCa: 'Noies dolentes', titleEs: 'Chicas malas', year: 2004 }, { titleCa: 'Parks and Recreation', titleEs: 'Parks and Recreation', year: 2009 }] },
      { name: 'Phyllis Smith', knownFor: [{ titleCa: 'Bad Teacher', titleEs: 'Bad Teacher', year: 2011 }, { titleCa: 'The Office', titleEs: 'The Office', year: 2005 }] },
      { name: 'Bill Hader', knownFor: [{ titleCa: 'Supersortits', titleEs: 'Supersalidos', year: 2007 }, { titleCa: 'It: Capítol 2', titleEs: 'It: Capítulo 2', year: 2019 }] }
    ],
    title: { ca: 'Del revés', es: 'Del revés', original: 'Inside Out', aliases: ['Intensamente'] },
    taboo: {
      ca: ['Emocions', 'Alegria', 'Tristesa', 'Cervell', 'Riley'],
      es: ['Emociones', 'Alegría', 'Tristeza', 'Cerebro', 'Riley']
    },
    censoredSynopsis: {
      ca: 'Quan una nena d’onze anys es muda a San Francisco, cinc personatges de colors dins la seva ment perden les boles de records principals i han de tornar a la sala de control.',
      es: 'Cuando una niña de once años se muda a San Francisco, cinco personajes de colores dentro de su mente pierden las bolas de recuerdos esenciales y deben volver al cuartel.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Porta-la a la lluna per mi...» i la melodia enganxosa de l’anunci de xiclets.',
      es: '«Llévamela a la luna por mí...» y la melodía pegadiza del anuncio de chicles.'
    },
    iconicHint: {
      ca: 'Un amic imaginari fet de cotó de sucre anomenat Bing Bong i illes de personalitat.',
      es: 'Un amigo imaginario de algodón de azúcar llamado Bing Bong e islas de personalidad.'
    }
  },
  {
    id: 'frozen',
    tmdbId: 109445,
    year: 2013,
    decade: '2010s',
    runtimeMin: 102,
    genres: ['animation', 'musical', 'fantasy'],
    tier: 'family',
    director: 'Chris Buck & Jennifer Lee',
    cast: [
      { name: 'Kristen Bell', knownFor: [{ titleCa: 'Passo de tu', titleEs: 'Paso de ti', year: 2008 }, { titleCa: 'Veronica Mars', titleEs: 'Veronica Mars', year: 2014 }] },
      { name: 'Idina Menzel', knownFor: [{ titleCa: 'Encantada', titleEs: 'Encantada', year: 2007 }, { titleCa: 'Diamants en brut', titleEs: 'Diamantes en bruto', year: 2019 }] },
      { name: 'Josh Gad', knownFor: [{ titleCa: 'La Bella i la Bèstia', titleEs: 'La Bella y la Bestia', year: 2017 }, { titleCa: 'Assassinat a l’Orient Express', titleEs: 'Asesinato en el Orient Express', year: 2017 }] }
    ],
    title: { ca: 'Frozen: El regne del gel', es: 'Frozen: El reino del hielo', original: 'Frozen', aliases: ['Frozen'] },
    taboo: {
      ca: ['Elsa', 'Anna', 'Neu', 'Gel', 'Olaf'],
      es: ['Elsa', 'Anna', 'Nieve', 'Hielo', 'Olaf']
    },
    censoredSynopsis: {
      ca: 'Una reina amb poders hivernals fuig a la muntanya deixant el seu país sota un fred etern, i la seva germana emprèn un viatge amb un venedor i un ren per portar-la de tornada.',
      es: 'Una reina con poderes invernales huye a la montaña dejando su país bajo un frío eterno, y su hermana emprende un viaje con un montañero y un reno para traerla de vuelta.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja «Let It Go / ¡Suéltalo!» o «Vols fer un ninot?»',
      es: '¡Tararea «¡Suéltalo! / Let It Go» o «¿Hazme un muñeco?»'
    },
    iconicHint: {
      ca: 'Un personatge fet de boles blanques que somia amb l’estiu i els banys de sol.',
      es: 'Un personaje hecho de bolas blancas que sueña con el verano y tomar el sol.'
    }
  },
  {
    id: 'up',
    tmdbId: 14160,
    year: 2009,
    decade: '2000s',
    runtimeMin: 96,
    genres: ['animation', 'adventure', 'comedy'],
    tier: 'family',
    director: 'Pete Docter',
    cast: [
      { name: 'Ed Asner', knownFor: [{ titleCa: 'Elf', titleEs: 'Elf', year: 2003 }, { titleCa: 'JFK', titleEs: 'JFK', year: 1991 }] },
      { name: 'Christopher Plummer', knownFor: [{ titleCa: 'Somriures i llàgrimes', titleEs: 'Sonrisas y lágrimas', year: 1965 }, { titleCa: 'Punyalades per l’esquena', titleEs: 'Puñales por la espalda', year: 2019 }] },
      { name: 'Jordan Nagai', knownFor: [{ titleCa: 'Els Simpson', titleEs: 'Los Simpson', year: 2010 }, { titleCa: 'La missió especial de Dug', titleEs: 'La misión especial de Dug', year: 2009 }] }
    ],
    title: { ca: 'Up', es: 'Up', original: 'Up' },
    taboo: {
      ca: ['Globus', 'Casa', 'Vell', 'Escoltes', 'Volar'],
      es: ['Globos', 'Casa', 'Anciano', 'Boy Scout', 'Volar']
    },
    censoredSynopsis: {
      ca: 'Un venedor vidu fa enlairar la seva llar de fusta cap a Sud-amèrica per complir una promesa, però descobreix un nen explorador amagat al porxo.',
      es: 'Un vendedor viudo hace despegar su hogar de madera hacia Sudamérica para cumplir una promesa, pero descubre a un niño explorador escondido en el porche.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«L’aventura és allà fora!» / «Esquirol!»',
      es: '«¡La aventura está ahí fuera!» / «¡Ardilla!»'
    },
    iconicHint: {
      ca: 'Un gos amb un collar traductor, un ocell gegant de colors i els primers 10 minuts més emotius del cinema.',
      es: 'Un perro con un collar traductor, un pájaro gigante de colores y los primeros 10 minutos más emotivos del cine.'
    }
  },
  {
    id: 'wall-e',
    tmdbId: 10681,
    year: 2008,
    decade: '2000s',
    runtimeMin: 98,
    genres: ['animation', 'scifi', 'romance'],
    tier: 'family',
    director: 'Andrew Stanton',
    cast: [
      { name: 'Ben Burtt', knownFor: [{ titleCa: 'Star Wars', titleEs: 'Star Wars', year: 1977 }, { titleCa: 'E.T., l’extraterrestre', titleEs: 'E.T., el extraterrestre', year: 1982 }] },
      { name: 'Elissa Knight', knownFor: [{ titleCa: 'Cars', titleEs: 'Cars', year: 2006 }, { titleCa: 'Monstres University', titleEs: 'Monstruos University', year: 2013 }] },
      { name: 'Jeff Garlin', knownFor: [{ titleCa: 'Toy Story 3', titleEs: 'Toy Story 3', year: 2010 }, { titleCa: 'Papa guarderia', titleEs: 'Papá canguro', year: 2003 }] }
    ],
    title: { ca: 'WALL·E', es: 'WALL·E', original: 'WALL·E', aliases: ['Wall-E', 'Walle'] },
    taboo: {
      ca: ['Robot', 'Escombraries', 'Planta', 'Eva', 'Espai'],
      es: ['Robot', 'Basura', 'Planta', 'Eva', 'Espacio']
    },
    censoredSynopsis: {
      ca: 'Després de segles netejant un planeta abandonat, una petita màquina compactadora s’enamora d’una sonda moderna i la segueix fins a un creuer espacial ple d’humans en cadires flotants.',
      es: 'Tras siglos limpiando un planeta abandonado, una pequeña máquina compactadora se enamora de una sonda moderna y la sigue hasta un crucero espacial lleno de humanos en sillas flotantes.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Gairebé sense diàlegs: una veu metàl·lica pronunciant un nom i música d’un musical antic en VHS.',
      es: 'Casi sin diálogos: una voz metálica pronunciando un nombre y música de un musical antiguo en VHS.'
    },
    iconicHint: {
      ca: 'Una bota vella amb un brot verd a dins i una panerola com a única mascota.',
      es: 'Una bota vieja con un brote verde dentro y una cucaracha como única mascota.'
    }
  },
  {
    id: 'incredibles',
    tmdbId: 9806,
    year: 2004,
    decade: '2000s',
    runtimeMin: 115,
    genres: ['animation', 'action', 'adventure'],
    tier: 'family',
    director: 'Brad Bird',
    cast: [
      { name: 'Craig T. Nelson', knownFor: [{ titleCa: 'Poltergeist', titleEs: 'Poltergeist', year: 1982 }, { titleCa: 'La proposició', titleEs: 'La proposición', year: 2009 }] },
      { name: 'Holly Hunter', knownFor: [{ titleCa: 'El piano', titleEs: 'El piano', year: 1993 }, { titleCa: 'O Brother!', titleEs: 'O Brother!', year: 2000 }] },
      { name: 'Samuel L. Jackson', knownFor: [{ titleCa: 'Pulp Fiction', titleEs: 'Pulp Fiction', year: 1994 }, { titleCa: 'Els Venjadors', titleEs: 'Los Vengadores', year: 2012 }] }
    ],
    title: { ca: 'Els Increïbles', es: 'Los Increíbles', original: 'The Incredibles' },
    taboo: {
      ca: ['Superherois', 'Família', 'Capa', 'Edna', 'Poders'],
      es: ['Superhéroes', 'Familia', 'Capa', 'Edna', 'Poderes']
    },
    censoredSynopsis: {
      ca: 'Obligats a portar una vida anònima als suburbis, uns pares i els seus tres fills amb habilitats extraordinàries tornen a posar-se el vestit vermell per aturar un antic admirador venjatiu.',
      es: 'Obligados a llevar una vida anónima en los suburbios, unos padres y sus tres hijos con habilidades extraordinarias vuelven a ponerse el traje rojo para detener a un antiguo admirador vengativo.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Capes no!» / «Cariño, on és el meu supervestit?!»',
      es: '«¡Capas no!» / «¡Cariño, dónde está mi supertraje?!»'
    },
    iconicHint: {
      ca: 'Una dissenyadora de moda baixeta amb ulleres rodones i un nadó que es transforma en foc i metall.',
      es: 'Una diseñadora de moda bajita con gafas redondas y un bebé que se transforma en fuego y metal.'
    }
  },
  {
    id: 'harry-potter-1',
    tmdbId: 671,
    year: 2001,
    decade: '2000s',
    runtimeMin: 152,
    genres: ['fantasy', 'adventure'],
    tier: 'family',
    director: 'Chris Columbus',
    cast: [
      { name: 'Daniel Radcliffe', knownFor: [{ titleCa: 'La dona de negre', titleEs: 'La mujer de negro', year: 2012 }, { titleCa: 'Swiss Army Man', titleEs: 'Swiss Army Man', year: 2016 }] },
      { name: 'Emma Watson', knownFor: [{ titleCa: 'La Bella i la Bèstia', titleEs: 'La Bella y la Bestia', year: 2017 }, { titleCa: 'Donetes', titleEs: 'Mujercitas', year: 2019 }] },
      { name: 'Rupert Grint', knownFor: [{ titleCa: 'Truquen a la porta', titleEs: 'Llaman a la puerta', year: 2023 }, { titleCa: 'Wild Target', titleEs: 'Blanco escurridizo', year: 2010 }] }
    ],
    title: { ca: 'Harry Potter i la pedra filosofal', es: 'Harry Potter y la piedra filosofal', original: "Harry Potter and the Philosopher's Stone", aliases: ['Harry Potter', 'Harry Potter 1'] },
    taboo: {
      ca: ['Mag', 'Hogwarts', 'Vareta', 'Cicatriu', 'Mussol'],
      es: ['Mago', 'Hogwarts', 'Varita', 'Cicatriz', 'Lechuza']
    },
    censoredSynopsis: {
      ca: 'Un nen orfe que dorm sota les escales descobreix el dia del seu onzè aniversari que ha estat admès en un internat secret dins d’un castell on s’ensenya encanteris.',
      es: 'Un niño huérfano que duerme bajo las escaleras descubre al cumplir once años que ha sido admitido en un internado secreto en un castillo donde se enseñan hechizos.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja la famosa melodia de celesta de John Williams (Hedwig’s Theme) / «Wingardium Leviosa!»',
      es: 'Tararea la famosa melodía de celesta de John Williams (Hedwig’s Theme) / «¡Wingardium Leviosa!»'
    },
    iconicHint: {
      ca: 'L’andana 9 i tres quarts, un barret que parla i un partit d’escacs gegant.',
      es: 'El andén 9 y tres cuartos, un sombrero que habla y una partida de ajedrez gigante.'
    }
  },
  {
    id: 'et',
    tmdbId: 601,
    year: 1982,
    decade: '1980s',
    runtimeMin: 115,
    genres: ['scifi', 'adventure', 'drama'],
    tier: 'family',
    director: 'Steven Spielberg',
    cast: [
      { name: 'Henry Thomas', knownFor: [{ titleCa: 'Llegendes de passió', titleEs: 'Leyendas de pasión', year: 1994 }, { titleCa: 'Gangs of New York', titleEs: 'Gangs of New York', year: 2002 }] },
      { name: 'Drew Barrymore', knownFor: [{ titleCa: 'Els àngels de Charlie', titleEs: 'Los ángeles de Charlie', year: 2000 }, { titleCa: '50 primeres cites', titleEs: '50 primeras citas', year: 2004 }] },
      { name: 'Dee Wallace', knownFor: [{ titleCa: 'Cujo', titleEs: 'Cujo', year: 1983 }, { titleCa: 'Udols', titleEs: 'Aullidos', year: 1981 }] }
    ],
    title: { ca: 'E.T., l’extraterrestre', es: 'E.T., el extraterrestre', original: 'E.T. the Extra-Terrestrial', aliases: ['ET'] },
    taboo: {
      ca: ['Alienígena', 'Bicicleta', 'Dit', 'Telèfon', 'Lluna'],
      es: ['Alienígena', 'Bicicleta', 'Dedo', 'Teléfono', 'Luna']
    },
    censoredSynopsis: {
      ca: 'Un nen amaga al seu armari un visitant perdut d’un altre planeta i l’ajuda a construir un transmissor casolà per avisar la seva nau abans que els agents el trobin.',
      es: 'Un niño esconde en su armario a un visitante perdido de otro planeta y le ayuda a construir un transmisor casero para avisar a su nave antes de que los agentes lo encuentren.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Mi casa... telèfon!» (assenyalant el cel amb un dit il·luminat)',
      es: '«¡Mi casa... teléfono!» (señalando al cielo con un dedo iluminado)'
    },
    iconicHint: {
      ca: 'Una cistella volant per davant d’una lluna plena gegant i caramels de colors al terra.',
      es: 'Una cesta volando por delante de una luna llena gigante y caramelos de colores en el suelo.'
    }
  },
  {
    id: 'jurassic-park',
    tmdbId: 329,
    year: 1993,
    decade: '1990s',
    runtimeMin: 127,
    genres: ['adventure', 'scifi', 'thriller'],
    tier: 'family',
    director: 'Steven Spielberg',
    cast: [
      { name: 'Sam Neill', knownFor: [{ titleCa: 'El piano', titleEs: 'El piano', year: 1993 }, { titleCa: 'La caça de l’Octubre Roig', titleEs: 'La caza del Octubre Rojo', year: 1990 }] },
      { name: 'Laura Dern', knownFor: [{ titleCa: 'Història d’un matrimoni', titleEs: 'Historia de un matrimonio', year: 2019 }, { titleCa: 'Vellut blau', titleEs: 'Terciopelo azul', year: 1986 }] },
      { name: 'Jeff Goldblum', knownFor: [{ titleCa: 'La mosca', titleEs: 'La mosca', year: 1986 }, { titleCa: 'Independence Day', titleEs: 'Independence Day', year: 1996 }] }
    ],
    title: { ca: 'Parc Juràssic', es: 'Parque Jurásico', original: 'Jurassic Park' },
    taboo: {
      ca: ['Dinosaures', 'Illa', 'Tiranosaure', 'Mosquit', 'ADN'],
      es: ['Dinosaurios', 'Isla', 'Tiranosaurio', 'Mosquito', 'ADN']
    },
    censoredSynopsis: {
      ca: 'Un milionari convida uns paleontòlegs a visitar un recinte temàtic en una illa tropical amb animals extingits clonats, però una tempesta i un sabotatge apaguen les tanques elèctriques.',
      es: 'Un millonario invita a unos paleontólogos a visitar un recinto temático en una isla tropical con animales extinguidos clonados, pero una tormenta y un sabotaje apagan las vallas eléctricas.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja l’èpica fanfàrria de trompes de John Williams / «La vida sempre s’obre camí»',
      es: 'Tararea la épica fanfarria de trompas de John Williams / «La vida se abre camino»'
    },
    iconicHint: {
      ca: 'Un got d’aigua que vibra en cercles dins un tot terreny i un bastó amb un insecte en ambre.',
      es: 'Un vaso de agua que vibra en círculos dentro de un todoterreno y un bastón con un insecto en ámbar.'
    }
  },
  {
    id: 'home-alone',
    tmdbId: 771,
    year: 1990,
    decade: '1990s',
    runtimeMin: 103,
    genres: ['comedy', 'adventure'],
    tier: 'family',
    director: 'Chris Columbus',
    cast: [
      { name: 'Macaulay Culkin', knownFor: [{ titleCa: 'La meva noia', titleEs: 'Mi chica', year: 1991 }, { titleCa: 'Nen ric', titleEs: 'Niño rico', year: 1994 }] },
      { name: 'Joe Pesci', knownFor: [{ titleCa: 'Un dels nostres', titleEs: 'Uno de los nuestros', year: 1990 }, { titleCa: 'Casino', titleEs: 'Casino', year: 1995 }] },
      { name: 'Daniel Stern', knownFor: [{ titleCa: 'Cowboys de ciutat', titleEs: 'Cowboys de ciudad', year: 1991 }, { titleCa: 'Diner', titleEs: 'Diner', year: 1982 }] }
    ],
    title: { ca: 'Sol a casa', es: 'Solo en casa', original: 'Home Alone', aliases: ['Mi pobre angelito'] },
    taboo: {
      ca: ['Kevin', 'Nadal', 'Lladres', 'Trampes', 'Nen'],
      es: ['Kevin', 'Navidad', 'Ladrones', 'Trampas', 'Niño']
    },
    censoredSynopsis: {
      ca: 'Una família nombrosa marxa de viatge a París amb presses i s’oblida el fill petit, que haurà de defensar el seu xalet de dos malfactors maldestres amb invents casolans.',
      es: 'Una familia numerosa viaja a París con prisas y olvida al hijo menor, quien deberá defender su chalet de dos delincuentes torpes con inventos caseros.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Mans a les galtes davant el mirall després de posar-se loció d’afaitar: «AAAAAH!»',
      es: 'Manos en las mejillas frente al espejo tras ponerse loción de afeitar: «¡AAAAAH!»'
    },
    iconicHint: {
      ca: 'Pots de pintura penjats de les escales, boles d’arbre sota la finestra i una taràntula.',
      es: 'Botes de pintura colgados en las escaleras, adornos bajo la ventana y una tarántula.'
    }
  },
  {
    id: 'back-to-the-future',
    tmdbId: 105,
    year: 1985,
    decade: '1980s',
    runtimeMin: 116,
    genres: ['scifi', 'adventure', 'comedy'],
    tier: 'family',
    director: 'Robert Zemeckis',
    cast: [
      { name: 'Michael J. Fox', knownFor: [{ titleCa: 'Teen Wolf', titleEs: 'De pelo en pecho', year: 1985 }, { titleCa: 'Mars Attacks!', titleEs: 'Mars Attacks!', year: 1996 }] },
      { name: 'Christopher Lloyd', knownFor: [{ titleCa: 'La família Addams', titleEs: 'La familia Addams', year: 1991 }, { titleCa: 'Qui ha enganyat en Roger Rabbit?', titleEs: '¿Quién engañó a Roger Rabbit?', year: 1988 }] },
      { name: 'Lea Thompson', knownFor: [{ titleCa: 'Howard, un nou heroi', titleEs: 'Howard, un nuevo héroe', year: 1986 }, { titleCa: 'Daniel el entremaliat', titleEs: 'Daniel el travieso', year: 1993 }] }
    ],
    title: { ca: 'Retorn al futur', es: 'Regreso al futuro', original: 'Back to the Future' },
    taboo: {
      ca: ['DeLorean', 'Cotxe', 'Temps', 'Marty', 'Doc'],
      es: ['DeLorean', 'Coche', 'Tiempo', 'Marty', 'Doc']
    },
    censoredSynopsis: {
      ca: 'Un adolescent viatja accidentalment trenta anys enrere dins l’invent d’un científic excèntric i ha d’aconseguir que els seus pares s’enamorin al ball de l’institut o desapareixerà.',
      es: 'Un adolescente viaja accidentalmente treinta años atrás en el invento de un científico excéntrico y debe lograr que sus padres se enamoren en el baile del instituto o desaparecerá.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Allà on anem no necessitem carreteres!» / Solo de guitarra de «Johnny B. Goode»',
      es: '«¡Adonde vamos no necesitamos carreteras!» / Solo de guitarra de «Johnny B. Goode»'
    },
    iconicHint: {
      ca: 'Un llamp a la torre del rellotge a les 10:04, una armilla vermella i 1,21 gigawatts.',
      es: 'Un rayo en la torre del reloj a las 10:04, un chaleco rojo y 1,21 gigavatios.'
    }
  },
  {
    id: 'star-wars-4',
    tmdbId: 11,
    year: 1977,
    decade: 'pre80s',
    runtimeMin: 121,
    genres: ['scifi', 'adventure', 'action'],
    tier: 'family',
    director: 'George Lucas',
    cast: [
      { name: 'Mark Hamill', knownFor: [{ titleCa: 'Kingsman', titleEs: 'Kingsman', year: 2014 }, { titleCa: 'L’Imperi contraataca', titleEs: 'El Imperio contraataca', year: 1980 }] },
      { name: 'Harrison Ford', knownFor: [{ titleCa: 'Blade Runner', titleEs: 'Blade Runner', year: 1982 }, { titleCa: 'El fugitiu', titleEs: 'El fugitivo', year: 1993 }] },
      { name: 'Carrie Fisher', knownFor: [{ titleCa: 'Quan en Harry va trobar la Sally', titleEs: 'Cuando Harry encontró a Sally', year: 1989 }, { titleCa: 'The Blues Brothers', titleEs: 'Granujas a todo ritmo', year: 1980 }] }
    ],
    title: { ca: 'La guerra de les galàxies', es: 'La guerra de las galaxias', original: 'Star Wars', aliases: ['Star Wars: Una nova esperança', 'Star Wars: Una nueva esperanza', 'Star Wars IV'] },
    taboo: {
      ca: ['Jedi', 'Espasa', 'Vader', 'Luke', 'Força'],
      es: ['Jedi', 'Espada', 'Vader', 'Luke', 'Fuerza']
    },
    censoredSynopsis: {
      ca: 'Un jove granger d’un planeta desèrtic troba un missatge hologràfic en un droide i s’uneix a un contrabandista i a un vell ermità per rescatar una princesa i destruir una estació espacial.',
      es: 'Un joven granjero de un planeta desértico encuentra un mensaje holográfico en un droide y se une a un contrabandista y a un viejo ermitaño para rescatar a una princesa y destruir una estación espacial.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja la fanfàrria inicial de les lletres grogues o la respiració mecànica del malvat!',
      es: '¡Tararea la fanfarria inicial de las letras amarillas o la respiración mecánica del villano!'
    },
    iconicHint: {
      ca: 'Dos sols al cel, un wookiee pelut i un pentinat icònic amb dues ensaïmades.',
      es: 'Dos soles en el cielo, un wookiee peludo y un peinado icónico con dos ensaimadas.'
    }
  },
  {
    id: 'indiana-jones-1',
    tmdbId: 85,
    year: 1981,
    decade: '1980s',
    runtimeMin: 115,
    genres: ['adventure', 'action'],
    tier: 'family',
    director: 'Steven Spielberg',
    cast: [
      { name: 'Harrison Ford', knownFor: [{ titleCa: 'Star Wars', titleEs: 'Star Wars', year: 1977 }, { titleCa: 'Únic testimoni', titleEs: 'Único testigo', year: 1985 }] },
      { name: 'Karen Allen', knownFor: [{ titleCa: 'Starman', titleEs: 'Starman', year: 1984 }, { titleCa: 'Desmadre a l’americana', titleEs: 'Desmadre a la americana', year: 1978 }] },
      { name: 'John Rhys-Davies', knownFor: [{ titleCa: 'El Senyor dels Anells', titleEs: 'El Señor de los Anillos', year: 2001 }, { titleCa: '007: Alta tensió', titleEs: '007: Alta tensión', year: 1987 }] }
    ],
    title: { ca: 'A la recerca de l’arca perduda', es: 'En busca del arca perdida', original: 'Raiders of the Lost Ark', aliases: ['Indiana Jones', 'Indiana Jones 1'] },
    taboo: {
      ca: ['Arqueòleg', 'Fuet', 'Barret', 'Serps', 'Indiana'],
      es: ['Arqueólogo', 'Látigo', 'Sombrero', 'Serpientes', 'Indiana']
    },
    censoredSynopsis: {
      ca: 'Un professor universitari aventurer viatja del Nepal a Egipte el 1936 per impedir que els nazis trobin una relíquia bíblica d’immens poder.',
      es: 'Un profesor universitario aventurero viaja de Nepal a Egipto en 1936 para impedir que los nazis encuentren una reliquia bíblica de inmenso poder.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja la marxa heroica de John Williams (ta-ta-ta-taaa, ta-ta-taaa)!',
      es: '¡Tararea la marcha heroica de John Williams (ta-ta-ta-taaa, ta-ta-taaa)!'
    },
    iconicHint: {
      ca: 'Una bola de pedra gegant rodolant dins una cova i un saquet de sorra per canviar un ídol d’or.',
      es: 'Una bola de piedra gigante rodando en una cueva y un saquito de arena para cambiar un ídolo de oro.'
    }
  },
  {
    id: 'ghostbusters',
    tmdbId: 620,
    year: 1984,
    decade: '1980s',
    runtimeMin: 105,
    genres: ['comedy', 'scifi', 'fantasy'],
    tier: 'family',
    director: 'Ivan Reitman',
    cast: [
      { name: 'Bill Murray', knownFor: [{ titleCa: 'Atrapat en el temps', titleEs: 'Atrapado en el tiempo', year: 1993 }, { titleCa: 'Lost in Translation', titleEs: 'Lost in Translation', year: 2003 }] },
      { name: 'Dan Aykroyd', knownFor: [{ titleCa: 'The Blues Brothers', titleEs: 'Granujas a todo ritmo', year: 1980 }, { titleCa: 'Passejant Miss Daisy', titleEs: 'Paseando a Miss Daisy', year: 1989 }] },
      { name: 'Sigourney Weaver', knownFor: [{ titleCa: 'Alien', titleEs: 'Alien', year: 1979 }, { titleCa: 'Avatar', titleEs: 'Avatar', year: 2009 }] }
    ],
    title: { ca: 'Els caçafantasmes', es: 'Los cazafantasmas', original: 'Ghostbusters' },
    taboo: {
      ca: ['Fantasmes', 'Ectoplasma', 'Nova York', 'Motxilla', 'Raigs'],
      es: ['Fantasmas', 'Ectoplasma', 'Nueva York', 'Mochila', 'Rayos']
    },
    censoredSynopsis: {
      ca: 'Tres parapsicòlegs acomiadats de la universitat munten una empresa d’extermini paranormal en un antic parc de bombers quan un antic déu amenaça la ciutat.',
      es: 'Tres parapsicólogos despedidos de la universidad montan una empresa de exterminio paranormal en un viejo parque de bomberos cuando un antiguo dios amenaza la ciudad.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Who you gonna call?!» (Taral·leja el tema funk de Ray Parker Jr.)',
      es: '«Who you gonna call?!» (Tararea el tema funk de Ray Parker Jr.)'
    },
    iconicHint: {
      ca: 'Un gegant blanc de núvol de sucre caminant per Manhattan i no creuar mai els raigs.',
      es: 'Un gigante blanco de malvavisco caminando por Manhattan y no cruzar jamás los rayos.'
    }
  },
  {
    id: 'pirates-caribbean-1',
    tmdbId: 22,
    year: 2003,
    decade: '2000s',
    runtimeMin: 143,
    genres: ['adventure', 'action', 'fantasy'],
    tier: 'family',
    director: 'Gore Verbinski',
    cast: [
      { name: 'Johnny Depp', knownFor: [{ titleCa: 'Eduard Manstisores', titleEs: 'Eduardo Manostijeras', year: 1990 }, { titleCa: 'Charlie i la fàbrica de xocolata', titleEs: 'Charlie y la fábrica de chocolate', year: 2005 }] },
      { name: 'Orlando Bloom', knownFor: [{ titleCa: 'El Senyor dels Anells', titleEs: 'El Señor de los Anillos', year: 2001 }, { titleCa: 'Troia', titleEs: 'Troya', year: 2004 }] },
      { name: 'Keira Knightley', knownFor: [{ titleCa: 'Orgull i prejudici', titleEs: 'Orgullo y prejuicio', year: 2005 }, { titleCa: 'Love Actually', titleEs: 'Love Actually', year: 2003 }] }
    ],
    title: { ca: 'Pirates del Carib: La maledicció de la Perla Negra', es: 'Piratas del Caribe: La maldición de la Perla Negra', original: 'Pirates of the Caribbean: The Curse of the Black Pearl', aliases: ['Pirates del Carib', 'Piratas del Caribe'] },
    taboo: {
      ca: ['Jack Sparrow', 'Vaixell', 'Pirata', 'Tresor', 'Esquelets'],
      es: ['Jack Sparrow', 'Barco', 'Pirata', 'Tesoro', 'Esqueletos']
    },
    censoredSynopsis: {
      ca: 'Un ferrer i un capità excèntric sense nau s’alien per rescatar la filla del governador, segrestada per una tripulació maleïda que es transforma sota la llum de la lluna.',
      es: 'Un herrero y un capitán excéntrico sin nave se alían para rescatar a la hija del gobernador, secuestrada por una tripulación maldita que se transforma bajo la luz de la luna.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja l’enèrgica banda sonora marinera de Klaus Badelt / Hans Zimmer!',
      es: '¡Tararea la enérgica banda sonora marinera de Klaus Badelt / Hans Zimmer!'
    },
    iconicHint: {
      ca: 'Una brúixola que no assenyala el nord, un mico caputxí i caminar fent esses amb rastes.',
      es: 'Una brújula que no señala el norte, un mono capuchino y caminar tambaleándose con rastas.'
    }
  },
  {
    id: 'ratatouille',
    tmdbId: 2062,
    year: 2007,
    decade: '2000s',
    runtimeMin: 111,
    genres: ['animation', 'comedy', 'drama'],
    tier: 'family',
    director: 'Brad Bird',
    cast: [
      { name: 'Patton Oswalt', knownFor: [{ titleCa: 'La vida secreta de Walter Mitty', titleEs: 'La vida secreta de Walter Mitty', year: 2013 }, { titleCa: 'Mascotes 2', titleEs: 'Mascotas 2', year: 2019 }] },
      { name: 'Ian Holm', knownFor: [{ titleCa: 'El Senyor dels Anells', titleEs: 'El Señor de los Anillos', year: 2001 }, { titleCa: 'El cinquè element', titleEs: 'El quinto elemento', year: 1997 }] },
      { name: 'Peter O’Toole', knownFor: [{ titleCa: 'Lawrence d’Aràbia', titleEs: 'Lawrence de Arabia', year: 1962 }, { titleCa: 'Troia', titleEs: 'Troya', year: 2004 }] }
    ],
    title: { ca: 'Ratatouille', es: 'Ratatouille', original: 'Ratatouille' },
    taboo: {
      ca: ['Rata', 'Cuiner', 'París', 'Restaurant', 'Barret'],
      es: ['Rata', 'Cocinero', 'París', 'Restaurante', 'Gorro']
    },
    censoredSynopsis: {
      ca: 'Un petit rosegador amb un olfacte prodigiós s’amaga sota la toca d’un jove rentaplats maldestre per dirigir-li els braços i impressionar el crític gastronòmic més temut de França.',
      es: 'Un pequeño roedor con un olfato prodigioso se esconde bajo el gorro de un joven lavaplatos torpe para dirigirle los brazos e impresionar al crítico gastronómico más temido de Francia.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Tothom pot cuinar!» (i música d’acordió francès)',
      es: '«¡Cualquiera puede cocinar!» (y música de acordeón francés)'
    },
    iconicHint: {
      ca: 'Estirar els cabells com si fossin regnes i un plat de verdures que transporta un crític a la seva infància.',
      es: 'Tirar del pelo como si fueran riendas y un plato de verduras que transporta a un crítico a su infancia.'
    }
  },
  {
    id: 'monsters-inc',
    tmdbId: 585,
    year: 2001,
    decade: '2000s',
    runtimeMin: 92,
    genres: ['animation', 'comedy', 'fantasy'],
    tier: 'family',
    director: 'Pete Docter',
    cast: [
      { name: 'John Goodman', knownFor: [{ titleCa: 'El gran Lebowski', titleEs: 'El gran Lebowski', year: 1998 }, { titleCa: 'Els Picapedra', titleEs: 'Los Picapiedra', year: 1994 }] },
      { name: 'Billy Crystal', knownFor: [{ titleCa: 'Quan en Harry va trobar la Sally', titleEs: 'Cuando Harry encontró a Sally', year: 1989 }, { titleCa: 'Una teràpia perillosa', titleEs: 'Una terapia peligrosa', year: 1999 }] },
      { name: 'Steve Buscemi', knownFor: [{ titleCa: 'Fargo', titleEs: 'Fargo', year: 1996 }, { titleCa: 'Reservoir Dogs', titleEs: 'Reservoir Dogs', year: 1992 }] }
    ],
    title: { ca: 'Monstres, S.A.', es: 'Monstruos, S.A.', original: 'Monsters, Inc.' },
    taboo: {
      ca: ['Monstres', 'Portes', 'Crits', 'Sulley', 'Nena'],
      es: ['Monstruos', 'Puertas', 'Gritos', 'Sulley', 'Niña']
    },
    censoredSynopsis: {
      ca: 'En una ciutat que obté energia espantant infants a través d’armaris, els dos millors empleats descobreixen terroritzats que una petita humana s’ha colat a la fàbrica.',
      es: 'En una ciudad que obtiene energía asustando a niños a través de armarios, los dos mejores empleados descubren aterrados que una pequeña humana se ha colado en la fábrica.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Gatet!» / «Tinc un codi 23-19!»',
      es: '«¡Gatito!» / «¡Tenemos un 23-19!»'
    },
    iconicHint: {
      ca: 'Una criatura verda amb un sol ull gegant, un gegant blau pelut i milers de portes penjades en rails.',
      es: 'Una criatura verde con un solo ojo gigante, un gigante azul peludo y miles de puertas colgadas en raíles.'
    }
  },
  {
    id: 'spirited-away',
    tmdbId: 129,
    year: 2001,
    decade: '2000s',
    runtimeMin: 125,
    genres: ['animation', 'fantasy', 'adventure'],
    tier: 'family',
    director: 'Hayao Miyazaki',
    cast: [
      { name: 'Rumi Hiiragi', knownFor: [{ titleCa: 'El turó de les roselles', titleEs: 'La colina de las amapolas', year: 2011 }, { titleCa: 'Ponyo al penya-segat', titleEs: 'Ponyo en el acantilado', year: 2008 }] },
      { name: 'Miyu Irino', knownFor: [{ titleCa: 'A Silent Voice', titleEs: 'A Silent Voice', year: 2016 }, { titleCa: 'El jardí de les paraules', titleEs: 'El jardín de las palabras', year: 2013 }] },
      { name: 'Mari Natsuki', knownFor: [{ titleCa: 'Illa de gossos', titleEs: 'Isla de perros', year: 2018 }, { titleCa: 'El noi i l’agró', titleEs: 'El chico y la garza', year: 2023 }] }
    ],
    title: { ca: 'El viatge de Chihiro', es: 'El viaje de Chihiro', original: 'Sen to Chihiro no Kamikakushi', aliases: ['Spirited Away'] },
    taboo: {
      ca: ['Porcs', 'Banys', 'Esperits', 'Drac', 'Bruixa'],
      es: ['Cerdos', 'Baños', 'Espíritus', 'Dragón', 'Bruja']
    },
    censoredSynopsis: {
      ca: 'Després de creuar un túnel misteriós, els pares d’una nena de deu anys són transformats en animals i ella ha de treballar en un balneari màgic per recuperar el seu nom i alliberar-los.',
      es: 'Tras cruzar un túnel misterioso, los padres de una niña de diez años son transformados en animales y ella debe trabajar en un balneario mágico para recuperar su nombre y liberarlos.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Piano nostàlgic de Joe Hisaishi i un tren que llisca sobre l’aigua del mar.',
      es: 'Piano nostálgico de Joe Hisaishi y un tren que se desliza sobre el agua del mar.'
    },
    iconicHint: {
      ca: 'Un esperit negre amb màscara blanca que ofereix or i boletes de sutge que porten carbó.',
      es: 'Un espíritu negro con máscara blanca que ofrece oro y bolitas de hollín que llevan carbón.'
    }
  },
  {
    id: 'totoro',
    tmdbId: 8392,
    year: 1988,
    decade: '1980s',
    runtimeMin: 86,
    genres: ['animation', 'fantasy'],
    tier: 'family',
    director: 'Hayao Miyazaki',
    cast: [
      { name: 'Noriko Hidaka', knownFor: [{ titleCa: 'Ranma ½', titleEs: 'Ranma ½', year: 1989 }, { titleCa: 'Inuyasha', titleEs: 'Inuyasha', year: 2000 }] },
      { name: 'Chika Sakamoto', knownFor: [{ titleCa: 'Digimon', titleEs: 'Digimon', year: 1999 }, { titleCa: 'Kiki, l’aprenent de bruixa', titleEs: 'Nicky, la aprendiz de bruja', year: 1989 }] },
      { name: 'Hitoshi Takagi', knownFor: [{ titleCa: 'Lupin III', titleEs: 'Lupin III', year: 1979 }, { titleCa: 'Doraemon', titleEs: 'Doraemon', year: 1980 }] }
    ],
    title: { ca: 'El meu veí Totoro', es: 'Mi vecino Totoro', original: 'Tonari no Totoro', aliases: ['Totoro'] },
    taboo: {
      ca: ['Bosc', 'Paraigua', 'Gatbús', 'Japó', 'Esperit'],
      es: ['Bosque', 'Paraguas', 'Gatobús', 'Japón', 'Espíritu']
    },
    censoredSynopsis: {
      ca: 'Dues germanes es muden a una casa antiga del camp per estar a prop de l’hospital de la seva mare i descobreixen una criatura gegant i peluda que viu dins d’un gran arbre.',
      es: 'Dos hermanas se mudan a una casa antigua del campo para estar cerca del hospital de su madre y descubren una criatura gigante y peluda que vive en un gran árbol.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Escena sota la pluja a la parada d’autobús amb una fulla al cap.',
      es: 'Escena bajo la lluvia en la parada de autobús con una hoja en la cabeza.'
    },
    iconicHint: {
      ca: 'Un autobús gegant amb dotze potes i somriure felí que corre pels cables elèctrics.',
      es: 'Un autobús gigante con doce patas y sonrisa felina que corre por los cables eléctricos.'
    }
  },
  {
    id: 'spiderverse',
    tmdbId: 324857,
    year: 2018,
    decade: '2010s',
    runtimeMin: 117,
    genres: ['animation', 'action', 'scifi'],
    tier: 'family',
    director: 'Bob Persichetti, Peter Ramsey & Rodney Rothman',
    cast: [
      { name: 'Shameik Moore', knownFor: [{ titleCa: 'Dope', titleEs: 'Dope', year: 2015 }, { titleCa: 'Spider-Man: Creuant el multivers', titleEs: 'Spider-Man: Cruzando el multiverso', year: 2023 }] },
      { name: 'Jake Johnson', knownFor: [{ titleCa: 'Jurassic World', titleEs: 'Jurassic World', year: 2015 }, { titleCa: 'New Girl', titleEs: 'New Girl', year: 2011 }] },
      { name: 'Hailee Steinfeld', knownFor: [{ titleCa: 'Valor de llei', titleEs: 'Valor de ley', year: 2010 }, { titleCa: 'Bumblebee', titleEs: 'Bumblebee', year: 2018 }] }
    ],
    title: { ca: 'Spider-Man: Un nou univers', es: 'Spider-Man: Un nuevo universo', original: 'Spider-Man: Into the Spider-Verse', aliases: ['Spider-Verse'] },
    taboo: {
      ca: ['Aranya', 'Miles', 'Multivers', 'Còmic', 'Brooklyn'],
      es: ['Araña', 'Miles', 'Multiverso', 'Cómic', 'Brooklyn']
    },
    censoredSynopsis: {
      ca: 'Un adolescent grafiter mossegat per un insecte radioactiu ha d’aprendre a dominar els seus poders amb l’ajuda de versions alternatives d’herois arribades d’altres dimensions.',
      es: 'Un adolescente grafitero mordido por un insecto radiactivo debe aprender a dominar sus poderes con la ayuda de versiones alternativas de héroes llegadas de otras dimensiones.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«És un salt de fe!» / Cançó «Sunflower» de Post Malone',
      es: '«¡Es un salto de fe!» / Canción «Sunflower» de Post Malone'
    },
    iconicHint: {
      ca: 'Animació amb bafarades de còmic, un heroi porc de dibuixos i un vestit negre pintat amb esprai.',
      es: 'Animación con bocadillos de cómic, un héroe cerdo animado y un traje negro pintado con espray.'
    }
  },
  {
    id: 'moana',
    tmdbId: 277834,
    year: 2016,
    decade: '2010s',
    runtimeMin: 107,
    genres: ['animation', 'adventure', 'musical'],
    tier: 'family',
    director: 'Ron Clements & John Musker',
    cast: [
      { name: 'Auli’i Cravalho', knownFor: [{ titleCa: 'Noies dolentes (2024)', titleEs: 'Chicas malas (2024)', year: 2024 }, { titleCa: 'Vaiana 2', titleEs: 'Vaiana 2', year: 2024 }] },
      { name: 'Dwayne Johnson', knownFor: [{ titleCa: 'Jumanji: Benvinguts a la jungla', titleEs: 'Jumanji: Bienvenidos a la jungla', year: 2017 }, { titleCa: 'Fast & Furious 5', titleEs: 'Fast & Furious 5', year: 2011 }] },
      { name: 'Alan Tudyk', knownFor: [{ titleCa: 'Rogue One', titleEs: 'Rogue One', year: 2016 }, { titleCa: 'Destí de cavaller', titleEs: 'Destino de caballero', year: 2001 }] }
    ],
    title: { ca: 'Vaiana', es: 'Vaiana', original: 'Moana', aliases: ['Moana'] },
    taboo: {
      ca: ['Illa', 'Maui', 'Oceà', 'Polinèsia', 'Gall'],
      es: ['Isla', 'Maui', 'Océano', 'Polinesia', 'Gallo']
    },
    censoredSynopsis: {
      ca: 'La filla del cap d’una tribu del Pacífic salpa més enllà de l’escull per trobar un semidéu tatuat i retornar una pedra verda robada a una deessa volcànica.',
      es: 'La hija del jefe de una tribu del Pacífico zarpa más allá del arrecife para encontrar a un semidiós tatuado y devolver una piedra verde robada a una diosa volcánica.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«De res!» (cançó del semidéu amb un gran ham) / «Què lluny aniré»',
      es: '«¡De nada!» (canción del semidiós con un gran anzuelo) / «Qué hay más allá»'
    },
    iconicHint: {
      ca: 'Un cranc gegant obsessionat amb tot el que brilla i un pollastre molt despistat a bord d’una canoa.',
      es: 'Un cangrejo gigante obsesionado con todo lo que brilla y un pollo muy despistado a bordo de una canoa.'
    }
  },
  {
    id: 'encanto',
    tmdbId: 568124,
    year: 2021,
    decade: '2020s',
    runtimeMin: 102,
    genres: ['animation', 'musical', 'fantasy'],
    tier: 'family',
    director: 'Jared Bush & Byron Howard',
    cast: [
      { name: 'Stephanie Beatriz', knownFor: [{ titleCa: 'Brooklyn Nine-Nine', titleEs: 'Brooklyn Nine-Nine', year: 2013 }, { titleCa: 'En un barri de Nova York', titleEs: 'En un barrio de Nueva York', year: 2021 }] },
      { name: 'John Leguizamo', knownFor: [{ titleCa: 'Ice Age', titleEs: 'Ice Age', year: 2002 }, { titleCa: 'Moulin Rouge!', titleEs: 'Moulin Rouge!', year: 2001 }] },
      { name: 'María Cecilia Botero', knownFor: [{ titleCa: 'La venganza', titleEs: 'La venganza', year: 2002 }, { titleCa: 'Amalia', titleEs: 'Amalia', year: 2019 }] }
    ],
    title: { ca: 'Encanto', es: 'Encanto', original: 'Encanto' },
    taboo: {
      ca: ['Colòmbia', 'Bruno', 'Casita', 'Espelma', 'Màgia'],
      es: ['Colombia', 'Bruno', 'Casita', 'Vela', 'Magia']
    },
    censoredSynopsis: {
      ca: 'En una llar viva a les muntanyes sud-americanes, tots els membres d’una família tenen un do extraordinari excepte una noia amb ulleres que descobreix esquerdes a les parets.',
      es: 'En un hogar vivo en las montañas sudamericanas, todos los miembros de una familia tienen un don extraordinario excepto una chica con gafas que descubre grietas en las paredes.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«No es parla d’en [████], no, no, no!»',
      es: '«¡No se habla de [████], no, no, no!»'
    },
    iconicHint: {
      ca: 'Una germana forçuda que mou ases, papallones grogues i portes que brillen a cada habitació.',
      es: 'Una hermana forzuda que mueve burros, mariposas amarillas y puertas que brillan en cada cuarto.'
    }
  },
  {
    id: 'charlie-chocolate',
    tmdbId: 118,
    year: 2005,
    decade: '2000s',
    runtimeMin: 115,
    genres: ['fantasy', 'comedy', 'adventure'],
    tier: 'family',
    director: 'Tim Burton',
    cast: [
      { name: 'Johnny Depp', knownFor: [{ titleCa: 'Pirates del Carib', titleEs: 'Piratas del Caribe', year: 2003 }, { titleCa: 'Sleepy Hollow', titleEs: 'Sleepy Hollow', year: 1999 }] },
      { name: 'Freddie Highmore', knownFor: [{ titleCa: 'Descobrint el País de Mai Més', titleEs: 'Descubriendo Nunca Jamás', year: 2004 }, { titleCa: 'The Good Doctor', titleEs: 'The Good Doctor', year: 2017 }] },
      { name: 'Helena Bonham Carter', knownFor: [{ titleCa: 'El club de la lluita', titleEs: 'El club de la lucha', year: 1999 }, { titleCa: 'El discurs del rei', titleEs: 'El discurso del rey', year: 2010 }] }
    ],
    title: { ca: 'Charlie i la fàbrica de xocolata', es: 'Charlie y la fábrica de chocolate', original: 'Charlie and the Chocolate Factory' },
    taboo: {
      ca: ['Willy Wonka', 'Xocolata', 'Bitllet', 'Daurat', 'Oompa'],
      es: ['Willy Wonka', 'Chocolate', 'Billete', 'Dorado', 'Oompa']
    },
    censoredSynopsis: {
      ca: 'Cinc infants afortunats troben un passi secret dins d’uns dolços i entren al recinte industrial més misteriós del món, dirigit per un excèntric pastisser amb barret de copa.',
      es: 'Cinco niños afortunados encuentran un pase secreto dentro de unos dulces y entran en el recinto industrial más misterioso del mundo, dirigido por un excéntrico confitero con chistera.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Cançons coreografiades d’uns treballadors diminuts cada vegada que un nen malcriat cau en una trampa.',
      es: 'Canciones coreografiadas de unos trabajadores diminutos cada vez que un niño malcriado cae en una trampa.'
    },
    iconicHint: {
      ca: 'Un riu marró dolç, una nena que s’infla com un nabiu gegant i un ascensor de vidre.',
      es: 'Un río marrón dulce, una niña que se hincha como un arándano gigante y un ascensor de cristal.'
    }
  },
  {
    id: 'jumanji',
    tmdbId: 8844,
    year: 1995,
    decade: '1990s',
    runtimeMin: 104,
    genres: ['adventure', 'fantasy', 'comedy'],
    tier: 'family',
    director: 'Joe Johnston',
    cast: [
      { name: 'Robin Williams', knownFor: [{ titleCa: 'El club dels poetes morts', titleEs: 'El club de los poetas muertos', year: 1989 }, { titleCa: 'Mrs. Doubtfire', titleEs: 'Señora Doubtfire', year: 1993 }] },
      { name: 'Kirsten Dunst', knownFor: [{ titleCa: 'Spider-Man', titleEs: 'Spider-Man', year: 2002 }, { titleCa: 'Entrevista amb el vampir', titleEs: 'Entrevista con el vampiro', year: 1994 }] },
      { name: 'Bonnie Hunt', knownFor: [{ titleCa: 'La milla verda', titleEs: 'La milla verde', year: 1999 }, { titleCa: 'Dotze fora de casa', titleEs: 'Doce en casa', year: 2003 }] }
    ],
    title: { ca: 'Jumanji', es: 'Jumanji', original: 'Jumanji' },
    taboo: {
      ca: ['Tauler', 'Daus', 'Selva', 'Animals', 'Joc'],
      es: ['Tablero', 'Dados', 'Selva', 'Animales', 'Juego']
    },
    censoredSynopsis: {
      ca: 'Dos germans descobreixen una caixa de fusta misteriosa a les golfes: cada tirada fa aparèixer perills salvatges reals a la ciutat i allibera un home atrapat dins la partida durant 26 anys.',
      es: 'Dos hermanos descubren una caja de madera misteriosa en el desván: cada tirada hace aparecer peligros salvajes reales en la ciudad y libera a un hombre atrapado en la partida 26 años.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Tambors tribals que bateguen des d’una caixa enterrada / «En quin any som?!»',
      es: 'Tambores tribales que retumban desde una caja enterrada / «¡¿En qué año estamos?!»'
    },
    iconicHint: {
      ca: 'Rinoceronts corrent pel saló, un caçador amb salacot i un nen que es transforma en mico per fer trampes.',
      es: 'Rinocerontes corriendo por el salón, un cazador con salacot y un niño que se vuelve mono por hacer trampas.'
    }
  },
  {
    id: 'princess-bride',
    tmdbId: 2493,
    year: 1987,
    decade: '1980s',
    runtimeMin: 98,
    genres: ['adventure', 'fantasy', 'comedy', 'romance'],
    tier: 'family',
    director: 'Rob Reiner',
    cast: [
      { name: 'Cary Elwes', knownFor: [{ titleCa: 'Saw', titleEs: 'Saw', year: 2004 }, { titleCa: 'Les boges aventures de Robin Hood', titleEs: 'Las locas aventuras de Robin Hood', year: 1993 }] },
      { name: 'Robin Wright', knownFor: [{ titleCa: 'Forrest Gump', titleEs: 'Forrest Gump', year: 1994 }, { titleCa: 'Wonder Woman', titleEs: 'Wonder Woman', year: 2017 }] },
      { name: 'Mandy Patinkin', knownFor: [{ titleCa: 'Homeland', titleEs: 'Homeland', year: 2011 }, { titleCa: 'Yentl', titleEs: 'Yentl', year: 1983 }] }
    ],
    title: { ca: 'La princesa promesa', es: 'La princesa prometida', original: 'The Princess Bride' },
    taboo: {
      ca: ['Íñigo Montoya', 'Espasa', 'Gegant', 'Pirata', 'Avi'],
      es: ['Íñigo Montoya', 'Espada', 'Gigante', 'Pirata', 'Abuelo']
    },
    censoredSynopsis: {
      ca: 'Un avi llegeix un conte d’aventures al seu nét malalt sobre una donzella segrestada, un espadatxí venjatiu, un gegant bo i un enamorat emmascarat que la persegueix.',
      es: 'Un abuelo lee un cuento de aventuras a su nieto enfermo sobre una doncella secuestrada, un espadachín vengativo, un gigante bonachón y un enamorado enmascarado que la rescata.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Hola, em dic [████], tu vas matar el meu pare, prepara’t per morir!» / «Com vulguis!»',
      es: '«Hola, me llamo [████], tú mataste a mi padre, ¡prepárate a morir!» / «¡Como desees!»'
    },
    iconicHint: {
      ca: 'Dues copes de vi amb verí, un home de sis dits i un duel d’esgrima canviant de mà.',
      es: 'Dos copas de vino con veneno, un hombre de seis dedos y un duelo de esgrima cambiando de mano.'
    }
  },
  {
    id: 'kung-fu-panda',
    tmdbId: 9502,
    year: 2008,
    decade: '2000s',
    runtimeMin: 92,
    genres: ['animation', 'action', 'comedy'],
    tier: 'family',
    director: 'Mark Osborne & John Stevenson',
    cast: [
      { name: 'Jack Black', knownFor: [{ titleCa: 'Escola de rock', titleEs: 'Escuela de rock', year: 2003 }, { titleCa: 'Jumanji', titleEs: 'Jumanji', year: 2017 }] },
      { name: 'Dustin Hoffman', knownFor: [{ titleCa: 'Rain Man', titleEs: 'Rain Man', year: 1988 }, { titleCa: 'Hook', titleEs: 'Hook', year: 1991 }] },
      { name: 'Angelina Jolie', knownFor: [{ titleCa: 'Malèfica', titleEs: 'Maléfica', year: 2014 }, { titleCa: 'Sr. i Sra. Smith', titleEs: 'Sr. y Sra. Smith', year: 2005 }] }
    ],
    title: { ca: 'Kung Fu Panda', es: 'Kung Fu Panda', original: 'Kung Fu Panda' },
    taboo: {
      ca: ['Os', 'Po', 'Xina', 'Arts marcials', 'Fideus'],
      es: ['Oso', 'Po', 'China', 'Artes marciales', 'Fideos']
    },
    censoredSynopsis: {
      ca: 'El fill golafre d’una oca que ven sopa és escollit per accident com el llegendari Guerrer Drac i ha d’entrenar amb un mestre exigent per aturar un lleopard de les neus.',
      es: 'El hijo glotón de un ganso que vende sopa es elegido por accidente como el legendario Guerrero Dragón y debe entrenar con un maestro exigente para detener a un leopardo de las nieves.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Skadoosh!» / «No existeix cap ingredient secret»',
      es: '«¡Skadoosh!» / «No existe ningún ingrediente secreto»'
    },
    iconicHint: {
      ca: 'Un pergamí daurat que és un mirall en blanc i entrenar lluitant per unes crestes al vapor amb bastonets.',
      es: 'Un pergamino dorado que es un espejo en blanco y entrenar luchando por unas empanadillas con palillos.'
    }
  },
  {
    id: 'how-to-train-dragon',
    tmdbId: 10191,
    year: 2010,
    decade: '2010s',
    runtimeMin: 98,
    genres: ['animation', 'adventure', 'fantasy'],
    tier: 'family',
    director: 'Chris Sanders & Dean DeBlois',
    cast: [
      { name: 'Jay Baruchel', knownFor: [{ titleCa: 'Tropic Thunder', titleEs: 'Tropic Thunder', year: 2008 }, { titleCa: 'Million Dollar Baby', titleEs: 'Million Dollar Baby', year: 2004 }] },
      { name: 'Gerard Butler', knownFor: [{ titleCa: '300', titleEs: '300', year: 2006 }, { titleCa: 'Objectiu: La Casa Blanca', titleEs: 'Objetivo: La Casa Blanca', year: 2013 }] },
      { name: 'America Ferrera', knownFor: [{ titleCa: 'Barbie', titleEs: 'Barbie', year: 2023 }, { titleCa: 'Ugly Betty', titleEs: 'Ugly Betty', year: 2006 }] }
    ],
    title: { ca: 'Com ensinistrar un drac', es: 'Cómo entrenar a tu dragón', original: 'How to Train Your Dragon' },
    taboo: {
      ca: ['Drac', 'Víking', 'Volar', 'Singlot', 'Fúria Nocturna'],
      es: ['Dragón', 'Vikingo', 'Volar', 'Hipo', 'Furia Nocturna']
    },
    censoredSynopsis: {
      ca: 'El fill escanyolit d’un cap nòrdic abat una criatura alada misteriosa però en lloc de matar-la li fabrica una pròtesi a la cua i descobreix que els seus enemics no són monstres.',
      es: 'El hijo enclenque de un jefe nórdico derriba a una criatura alada misteriosa pero en lugar de matarla le fabrica una prótesis en la cola y descubre que sus enemigos no son monstruos.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Escena en què el noi estira la mà sense mirar i la criatura negra hi recolza el musell.',
      es: 'Escena en la que el chico estira la mano sin mirar y la criatura negra apoya su hocico en ella.'
    },
    iconicHint: {
      ca: 'Una aleta vermella mecànica per volar en equip i un animal negre que es comporta com un gat.',
      es: 'Una aleta roja mecánica para volar en equipo y un animal negro que se comporta como un gato.'
    }
  },
  {
    id: 'despicable-me',
    tmdbId: 20352,
    year: 2010,
    decade: '2010s',
    runtimeMin: 95,
    genres: ['animation', 'comedy'],
    tier: 'family',
    director: 'Pierre Coffin & Chris Renaud',
    cast: [
      { name: 'Steve Carell', knownFor: [{ titleCa: 'The Office', titleEs: 'The Office', year: 2005 }, { titleCa: 'Petita Miss Sunshine', titleEs: 'Pequeña Miss Sunshine', year: 2006 }] },
      { name: 'Jason Segel', knownFor: [{ titleCa: 'Passo de tu', titleEs: 'Paso de ti', year: 2008 }, { titleCa: 'Els Muppets', titleEs: 'Los Muppets', year: 2011 }] },
      { name: 'Russell Brand', knownFor: [{ titleCa: 'Mort al Nil', titleEs: 'Muerte en el Nilo', year: 2022 }, { titleCa: 'Rock of Ages', titleEs: 'Rock of Ages', year: 2012 }] }
    ],
    title: { ca: 'Gru, el meu dolent preferit', es: 'Gru, mi villano favorito', original: 'Despicable Me', aliases: ['Gru'] },
    taboo: {
      ca: ['Minions', 'Grocs', 'Lluna', 'Nenes', 'Malvat'],
      es: ['Minions', 'Amarillos', 'Luna', 'Niñas', 'Villano']
    },
    censoredSynopsis: {
      ca: 'Un superdolent calb amb bufanda de ratlles adopta tres òrfenes que venen galetes per infiltrar-se a la casa del seu rival i robar un raig encongidor amb el qual vol emportar-se un satèl·lit.',
      es: 'Un supervillano calvo con bufanda a rayas adopta a tres huérfanas que venden galletas para infiltrarse en la casa de su rival y robar un rayo encogedor con el que llevarse un satélite.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«És tan esponjós que em moro!!» / «Banana!»',
      es: '«¡Es tan blandito que me quiero morir!!» / «¡Banana!»'
    },
    iconicHint: {
      ca: 'Un unicorn de peluix guanyat a la fira i un exèrcit d’ajudants amb granota texana i ulleres.',
      es: 'Un unicornio de peluche ganado en la feria y un ejército de ayudantes con peto vaquero y gafas.'
    }
  },
  {
    id: 'zootopia',
    tmdbId: 269149,
    year: 2016,
    decade: '2010s',
    runtimeMin: 108,
    genres: ['animation', 'comedy', 'adventure'],
    tier: 'family',
    director: 'Byron Howard & Rich Moore',
    cast: [
      { name: 'Ginnifer Goodwin', knownFor: [{ titleCa: 'A la corda fluixa', titleEs: 'En la cuerda floja', year: 2005 }, { titleCa: 'Hi havia una vegada', titleEs: 'Érase una vez', year: 2011 }] },
      { name: 'Jason Bateman', knownFor: [{ titleCa: 'Com matar el teu cap', titleEs: 'Cómo acabar con tu jefe', year: 2011 }, { titleCa: 'Juno', titleEs: 'Juno', year: 2007 }] },
      { name: 'Idris Elba', knownFor: [{ titleCa: 'Pacific Rim', titleEs: 'Pacific Rim', year: 2013 }, { titleCa: 'Thor', titleEs: 'Thor', year: 2011 }] }
    ],
    title: { ca: 'Zootròpolis', es: 'Zootrópolis', original: 'Zootopia' },
    taboo: {
      ca: ['Conill', 'Guineu', 'Policia', 'Animals', 'Peresós'],
      es: ['Conejo', 'Zorro', 'Policía', 'Animales', 'Perezoso']
    },
    censoredSynopsis: {
      ca: 'Una agent novella molt petita i un estafador astut investiguen la misteriosa desaparició de depredadors en una gran metròpoli habitada exclusivament per mamífers.',
      es: 'Una agente novata muy pequeña y un estafador astuto investigan la misteriosa desaparición de depredadores en una gran metrópoli habitada exclusivamente por mamíferos.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Un funcionari de trànsit lentíssim rient a càmera lenta / Cançó «Try Everything» de Shakira',
      es: 'Un funcionario de tráfico lentísimo riendo a cámara lenta / Canción «Try Everything» de Shakira'
    },
    iconicHint: {
      ca: 'Un bolígraf gravador en forma de pastanaga i un cap mafiós que és una musaranya diminuta.',
      es: 'Un bolígrafo grabador con forma de zanahoria y un jefe mafioso que es una musaraña diminuta.'
    }
  },
  {
    id: 'aladdin',
    tmdbId: 812,
    year: 1992,
    decade: '1990s',
    runtimeMin: 90,
    genres: ['animation', 'adventure', 'musical', 'fantasy'],
    tier: 'family',
    director: 'Ron Clements & John Musker',
    cast: [
      { name: 'Scott Weinger', knownFor: [{ titleCa: 'Padres forzosos', titleEs: 'Padres forzosos', year: 1991 }, { titleCa: 'El retorn de Jafar', titleEs: 'El retorno de Jafar', year: 1994 }] },
      { name: 'Robin Williams', knownFor: [{ titleCa: 'Jumanji', titleEs: 'Jumanji', year: 1995 }, { titleCa: 'El indomable Will Hunting', titleEs: 'El indomable Will Hunting', year: 1997 }] },
      { name: 'Jonathan Freeman', knownFor: [{ titleCa: 'El rei dels lladres', titleEs: 'El rey de los ladrones', year: 1996 }, { titleCa: 'The Ice Storm', titleEs: 'La tormenta de hielo', year: 1997 }] }
    ],
    title: { ca: 'Aladdin', es: 'Aladdín', original: 'Aladdin', aliases: ['Aladí'] },
    taboo: {
      ca: ['Geni', 'Llàntia', 'Catifa', 'Desitjos', 'Jafar'],
      es: ['Genio', 'Lámpara', 'Alfombra', 'Deseos', 'Jafar']
    },
    censoredSynopsis: {
      ca: 'Un jove pobre i el seu mico troben en una cova del desert un objecte màgic que concedeix tres peticions, i l’utilitza per fingir ser un príncep i enamorar la filla del sultà.',
      es: 'Un joven pobre y su mono encuentran en una cueva del desierto un objeto mágico que concede tres peticiones, y lo usa para fingir ser un príncipe y enamorar a la hija del sultán.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja «Un món ideal» volant de nit sobre els núvols!',
      es: '¡Tararea «Un mundo ideal» volando de noche sobre las nubes!'
    },
    iconicHint: {
      ca: 'Un ésser blau que surt del fum, un lloro gruixut vermell i una cova amb boca de tigre.',
      es: 'Un ser azul que sale del humo, un loro gruñón rojo y una cueva con boca de tigre.'
    }
  },
  {
    id: 'beauty-and-beast',
    tmdbId: 10020,
    year: 1991,
    decade: '1990s',
    runtimeMin: 84,
    genres: ['animation', 'musical', 'romance', 'fantasy'],
    tier: 'family',
    director: 'Gary Trousdale & Kirk Wise',
    cast: [
      { name: 'Paige O’Hara', knownFor: [{ titleCa: 'Encantada', titleEs: 'Encantada', year: 2007 }, { titleCa: 'Ralph trenca internet', titleEs: 'Ralph rompe internet', year: 2018 }] },
      { name: 'Robby Benson', knownFor: [{ titleCa: 'Castells de gel', titleEs: 'Castillos de hielo', year: 1978 }, { titleCa: 'One on One', titleEs: 'Uno contra uno', year: 1977 }] },
      { name: 'Angela Lansbury', knownFor: [{ titleCa: 'S’ha escrit un crim', titleEs: 'Se ha escrito un crimen', year: 1984 }, { titleCa: 'La bruixa novata', titleEs: 'La bruja novata', year: 1971 }] }
    ],
    title: { ca: 'La Bella i la Bèstia', es: 'La Bella y la Bestia', original: 'Beauty and the Beast' },
    taboo: {
      ca: ['Rosa', 'Castell', 'Príncep', 'Canelobre', 'Llibres'],
      es: ['Rosa', 'Castillo', 'Príncipe', 'Candelabro', 'Libros']
    },
    censoredSynopsis: {
      ca: 'Una jove apassionada per la lectura s’intercanvia pel seu pare presoner en una fortalesa encantada on els criats són objectes parlants i el senyor pateix una maledicció abans que caigui l’últim pètal.',
      es: 'Una joven apasionada por la lectura se intercambia por su padre prisionero en una fortaleza encantada donde los criados son objetos parlantes y el señor sufre una maldición antes del último pétalo.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja «¡Qué festín!» o el vals del vestit groc al gran saló.',
      es: 'Tararea «¡Qué festín!» o el vals del vestido amarillo en el gran salón.'
    },
    iconicHint: {
      ca: 'Una tetera mare, un rellotge nerviós i una flor dins una campana de vidre.',
      es: 'Una tetera madre, un reloj nervioso y una flor dentro de una campana de cristal.'
    }
  },
  {
    id: 'mulan',
    tmdbId: 10674,
    year: 1998,
    decade: '1990s',
    runtimeMin: 88,
    genres: ['animation', 'adventure', 'musical'],
    tier: 'family',
    director: 'Tony Bancroft & Barry Cook',
    cast: [
      { name: 'Ming-Na Wen', knownFor: [{ titleCa: 'The Mandalorian', titleEs: 'The Mandalorian', year: 2019 }, { titleCa: 'Agents of S.H.I.E.L.D.', titleEs: 'Agentes de S.H.I.E.L.D.', year: 2013 }] },
      { name: 'Eddie Murphy', knownFor: [{ titleCa: 'Shrek', titleEs: 'Shrek', year: 2001 }, { titleCa: 'El príncep de Zamunda', titleEs: 'El príncipe de Zamunda', year: 1988 }] },
      { name: 'BD Wong', knownFor: [{ titleCa: 'Parc Juràssic', titleEs: 'Parque Jurásico', year: 1993 }, { titleCa: 'Set anys al Tibet', titleEs: 'Siete años en el Tíbet', year: 1997 }] }
    ],
    title: { ca: 'Mulan', es: 'Mulán', original: 'Mulan' },
    taboo: {
      ca: ['Xina', 'Drac', 'Exèrcit', 'Cabells', 'Mushu'],
      es: ['China', 'Dragón', 'Ejército', 'Pelo', 'Mushu']
    },
    censoredSynopsis: {
      ca: 'Per evitar que el seu pare malalt hagi d’anar a la guerra contra els huns, una noia es talla la cabellera, es posa l’armadura i s’allista en secret acompanyada d’un petit guardià vermell i un grill.',
      es: 'Para evitar que su padre enfermo vaya a la guerra contra los hunos, una joven se corta la melena, se pone la armadura y se alista en secreto junto a un pequeño guardián rojo y un grillo.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Faré tot un home de tu!» (escalant un pal alt amb pesos als canells)',
      es: '«¡Voy a hacer todo un hombre de ti!» (escalando un poste alto con pesas en las muñecas)'
    },
    iconicHint: {
      ca: 'Un allau a la neu provocat per un coet i un grill de la sort dins una gàbia.',
      es: 'Una avalancha en la nieve provocada por un cohete y un grillo de la suerte en una jaula.'
    }
  },
  {
    id: 'cars',
    tmdbId: 920,
    year: 2006,
    decade: '2000s',
    runtimeMin: 117,
    genres: ['animation', 'comedy', 'adventure'],
    tier: 'family',
    director: 'John Lasseter',
    cast: [
      { name: 'Owen Wilson', knownFor: [{ titleCa: 'Midnight in Paris', titleEs: 'Midnight in Paris', year: 2011 }, { titleCa: 'Zoolander', titleEs: 'Zoolander', year: 2001 }] },
      { name: 'Paul Newman', knownFor: [{ titleCa: 'El cop', titleEs: 'El golpe', year: 1973 }, { titleCa: 'Dos homes i un destí', titleEs: 'Dos hombres y un destino', year: 1969 }] },
      { name: 'Bonnie Hunt', knownFor: [{ titleCa: 'Jumanji', titleEs: 'Jumanji', year: 1995 }, { titleCa: 'La milla verda', titleEs: 'La milla verde', year: 1999 }] }
    ],
    title: { ca: 'Cars', es: 'Cars', original: 'Cars' },
    taboo: {
      ca: ['Cotxe', 'Rayo McQueen', 'Cursa', 'Grua', 'Ruta 66'],
      es: ['Coche', 'Rayo McQueen', 'Carrera', 'Grúa', 'Ruta 66']
    },
    censoredSynopsis: {
      ca: 'Un corredor vermell presumit es perd camí de Califòrnia, destrossa la carretera d’un poblet oblidat i ha de refer l’asfalt mentre fa amistat amb una grua rovellada i un antic campió.',
      es: 'Un corredor rojo presumido se pierde camino de California, destroza la carretera de un pueblo olvidado y debe reasfaltarla mientras hace amistad con una grúa oxidada y un antiguo campeón.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Ka-chow!» / «Soc ràpid, soc velocitat!»',
      es: '«¡Ka-chow!» / «¡Soy veloz!»'
    },
    iconicHint: {
      ca: 'El número 95, bolcar tractors adormits al camp i conduir marxa enrere pel desert.',
      es: 'El número 95, volcar tractores dormidos en el campo y conducir marcha atrás por el desierto.'
    }
  },
  {
    id: 'mary-poppins',
    tmdbId: 433,
    year: 1964,
    decade: 'pre80s',
    runtimeMin: 139,
    genres: ['musical', 'fantasy', 'comedy'],
    tier: 'family',
    director: 'Robert Stevenson',
    cast: [
      { name: 'Julie Andrews', knownFor: [{ titleCa: 'Somriures i llàgrimes', titleEs: 'Sonrisas y lágrimas', year: 1965 }, { titleCa: 'Princesa per sorpresa', titleEs: 'Princesa por sorpresa', year: 2001 }] },
      { name: 'Dick Van Dyke', knownFor: [{ titleCa: 'Chitty Chitty Bang Bang', titleEs: 'Chitty Chitty Bang Bang', year: 1968 }, { titleCa: 'Nit al museu', titleEs: 'Noche en el museo', year: 2006 }] },
      { name: 'David Tomlinson', knownFor: [{ titleCa: 'La bruixa novata', titleEs: 'La bruja novata', year: 1971 }, { titleCa: 'Herbie', titleEs: 'Ahí va ese bólido', year: 1968 }] }
    ],
    title: { ca: 'Mary Poppins', es: 'Mary Poppins', original: 'Mary Poppins' },
    taboo: {
      ca: ['Mainadera', 'Paraigua', 'Londres', 'Bossa', 'Sucre'],
      es: ['Niñera', 'Paraguas', 'Londres', 'Bolso', 'Azúcar']
    },
    censoredSynopsis: {
      ca: 'Quan canvia el vent de l’est, una institutriu màgica baixa del cel per cuidar els fills d’un banquer estricte i els porta dins de dibuixos de guix i per les teulades amb un escura-xemeneies.',
      es: 'Cuando cambia el viento del este, una institutriz mágica baja del cielo para cuidar a los hijos de un banquero estricto y los lleva dentro de dibujos de tiza y por los tejados con un deshollinador.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Supercalifragilisticexpialidociós!» / «Amb una mica de sucre...»',
      es: '«¡Supercalifragilisticoespialidoso!» / «Con un poco de azúcar...»'
    },
    iconicHint: {
      ca: 'Treure un llum de peu d’una bossa de catifa i pingüins cambrers ballant.',
      es: 'Sacar una lámpara de pie de un bolso de alfombra y pingüinos camareros bailando.'
    }
  },
  {
    id: 'matilda',
    tmdbId: 10830,
    year: 1996,
    decade: '1990s',
    runtimeMin: 98,
    genres: ['comedy', 'fantasy'],
    tier: 'family',
    director: 'Danny DeVito',
    cast: [
      { name: 'Mara Wilson', knownFor: [{ titleCa: 'Mrs. Doubtfire', titleEs: 'Señora Doubtfire', year: 1993 }, { titleCa: 'Miracle al carrer 34', titleEs: 'Milagro en la ciudad', year: 1994 }] },
      { name: 'Danny DeVito', knownFor: [{ titleCa: 'Els bessons colpegen dues vegades', titleEs: 'Los gemelos golpean dos veces', year: 1988 }, { titleCa: 'Batman torna', titleEs: 'Batman vuelve', year: 1992 }] },
      { name: 'Pam Ferris', knownFor: [{ titleCa: 'Harry Potter i el presoner d’Azkaban', titleEs: 'Harry Potter y el prisionero de Azkaban', year: 2004 }, { titleCa: 'Fills dels homes', titleEs: 'Hijos de los hombres', year: 2006 }] }
    ],
    title: { ca: 'Matilda', es: 'Matilda', original: 'Matilda' },
    taboo: {
      ca: ['Poders', 'Escola', 'Directora', 'Pastís', 'Llibres'],
      es: ['Poderes', 'Colegio', 'Directora', 'Tarta', 'Libros']
    },
    censoredSynopsis: {
      ca: 'Una nena superdotada ignorada pels seus pares descobreix que pot moure objectes amb la ment i utilitza el seu do per enfrontar-se a una directora tirànica i ajudar la seva dolça mestra.',
      es: 'Una niña superdotada ignorada por sus padres descubre que puede mover objetos con la mente y usa su don para enfrentarse a una directora tiránica y ayudar a su dulce maestra.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Un nen obligat a menjar-se un pastís de xocolata gegant davant de tota l’escola.',
      es: 'Un niño obligado a comerse una tarta de chocolate gigante delante de todo el colegio.'
    },
    iconicHint: {
      ca: 'Un guix escrivint sol a la pissarra, una nena llançada per les trenes i el «Cau».',
      es: 'Una tiza escribiendo sola en la pizarra, una niña lanzada por las trenzas y la «Ratonera».'
    }
  },
  {
    id: 'gremlins',
    tmdbId: 927,
    year: 1984,
    decade: '1980s',
    runtimeMin: 106,
    genres: ['comedy', 'fantasy', 'thriller'],
    tier: 'family',
    director: 'Joe Dante',
    cast: [
      { name: 'Zach Galligan', knownFor: [{ titleCa: 'Gremlins 2', titleEs: 'Gremlins 2', year: 1990 }, { titleCa: 'Waxwork', titleEs: 'Museo de cera', year: 1988 }] },
      { name: 'Phoebe Cates', knownFor: [{ titleCa: 'Fast Times at Ridgemont High', titleEs: 'Aquel excitante curso', year: 1982 }, { titleCa: 'Drop Dead Fred', titleEs: 'Fred el inoportuno', year: 1991 }] },
      { name: 'Hoyt Axton', knownFor: [{ titleCa: 'El cavall negre', titleEs: 'El corcel negro', year: 1979 }, { titleCa: 'No som àngels', titleEs: 'Nunca fuimos ángeles', year: 1989 }] }
    ],
    title: { ca: 'Gremlins', es: 'Gremlins', original: 'Gremlins' },
    taboo: {
      ca: ['Gizmo', 'Aigua', 'Mitjanit', 'Llums', 'Monstres'],
      es: ['Gizmo', 'Agua', 'Medianoche', 'Luz', 'Monstruos']
    },
    censoredSynopsis: {
      ca: 'Un pare regala al seu fill una mascota peluda adorable per Nadal amb tres regles estrictes; quan s’incompleixen, el poble s’omple de criatures verdes entremaliades i perilloses.',
      es: 'Un padre regala a su hijo una mascota peluda adorable por Navidad con tres reglas estrictas; al incumplirse, el pueblo se llena de criaturas verdes traviesas y peligrosas.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja el cant dolç del petit Mogwai o la sintonia juganera de Jerry Goldsmith!',
      es: '¡Tararea el canto dulce del pequeño Mogwai o la sintonía traviesa de Jerry Goldsmith!'
    },
    iconicHint: {
      ca: 'Criatures verdes cantant «Heigh-Ho» dins d’un cinema mirant la Blancaneus i una cresta blanca.',
      es: 'Criaturas verdes cantando «Heigh-Ho» dentro de un cine viendo Blancanieves y una cresta blanca.'
    }
  },
  {
    id: 'lilo-stitch',
    tmdbId: 11544,
    year: 2002,
    decade: '2000s',
    runtimeMin: 85,
    genres: ['animation', 'scifi', 'comedy'],
    tier: 'family',
    director: 'Chris Sanders & Dean DeBlois',
    cast: [
      { name: 'Daveigh Chase', knownFor: [{ titleCa: 'The Ring', titleEs: 'The Ring', year: 2002 }, { titleCa: 'Donnie Darko', titleEs: 'Donnie Darko', year: 2001 }] },
      { name: 'Chris Sanders', knownFor: [{ titleCa: 'Els Croods', titleEs: 'Los Croods', year: 2013 }, { titleCa: 'Robot salvatge', titleEs: 'Robot salvaje', year: 2024 }] },
      { name: 'Tia Carrere', knownFor: [{ titleCa: 'Mentides arriscades', titleEs: 'Mentiras arriesgadas', year: 1994 }, { titleCa: 'El món de Wayne', titleEs: 'Wayne’s World', year: 1992 }] }
    ],
    title: { ca: 'Lilo i Stitch', es: 'Lilo y Stitch', original: 'Lilo & Stitch', aliases: ['Lilo & Stitch'] },
    taboo: {
      ca: ['Hawaii', 'Alienígena', 'Blau', 'Ohana', 'Surf'],
      es: ['Hawái', 'Alienígena', 'Azul', 'Ohana', 'Surf']
    },
    censoredSynopsis: {
      ca: 'Una nena solitària d’una illa del Pacífic adopta en una gossera el que creu que és un cadell estrany, sense saber que és l’experiment genètic 626 fugit de l’espai.',
      es: 'Una niña solitaria de una isla del Pacífico adopta en una perrera lo que cree que es un cachorro extraño, sin saber que es el experimento genético 626 fugado del espacio.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«[████] vol dir família, i família vol dir que ningú es queda enrere» + cançons d’Elvis Presley',
      es: '«[████] significa familia, y familia significa que nadie queda atrás» + canciones de Elvis Presley'
    },
    iconicHint: {
      ca: 'Un extraterrestre amb sis braços fent de tocadiscos i donar entrepans de mantega de cacauet a un peix.',
      es: 'Un extraterrestre con seis brazos haciendo de tocadiscos y dar sándwiches de mantequilla de cacahuete a un pez.'
    }
  },
  {
    id: 'goonies',
    tmdbId: 9340,
    year: 1985,
    decade: '1980s',
    runtimeMin: 114,
    genres: ['adventure', 'comedy'],
    tier: 'family',
    director: 'Richard Donner',
    cast: [
      { name: 'Sean Astin', knownFor: [{ titleCa: 'El Senyor dels Anells', titleEs: 'El Señor de los Anillos', year: 2001 }, { titleCa: 'Stranger Things', titleEs: 'Stranger Things', year: 2017 }] },
      { name: 'Josh Brolin', knownFor: [{ titleCa: 'No és país per a vells', titleEs: 'No es país para viejos', year: 2007 }, { titleCa: 'Avengers: Infinity War', titleEs: 'Vengadores: Infinity War', year: 2018 }] },
      { name: 'Ke Huy Quan', knownFor: [{ titleCa: 'Tot a la vegada a tot arreu', titleEs: 'Todo a la vez en todas partes', year: 2022 }, { titleCa: 'Indiana Jones i el temple maleït', titleEs: 'Indiana Jones y el templo maldito', year: 1984 }] }
    ],
    title: { ca: 'Els Goonies', es: 'Los Goonies', original: 'The Goonies', aliases: ['Goonies'] },
    taboo: {
      ca: ['Tresor', 'Mapa', 'Pirates', 'Sloth', 'Coves'],
      es: ['Tesoro', 'Mapa', 'Piratas', 'Sloth', 'Cuevas']
    },
    censoredSynopsis: {
      ca: 'Una colla d’amics descobreix un mapa antic a les golfes i s’endinsa en galeries subterrànies plenes de trampes per trobar el botí de Willy el Borni i salvar les seves cases.',
      es: 'Una pandilla de amigos descubre un mapa antiguo en el desván y se adentra en túneles subterráneos llenos de trampas para hallar el botín de Willy el Tuerto y salvar sus casas.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Ei, nois!!» / «Els [████] mai no diuen mort!»',
      es: '«¡Chocolate!» / «¡Los [████] nunca dicen muerto!»'
    },
    iconicHint: {
      ca: 'Un orgue fet d’ossos humans, el ball de la panxa i un galió que surt d’una cova cap al mar.',
      es: 'Un órgano hecho de huesos humanos, el baile del vientre y un galeón que sale de una cueva hacia el mar.'
    }
  },
  {
    id: 'paddington',
    tmdbId: 116149,
    year: 2014,
    decade: '2010s',
    runtimeMin: 95,
    genres: ['comedy', 'adventure'],
    tier: 'family',
    director: 'Paul King',
    cast: [
      { name: 'Ben Whishaw', knownFor: [{ titleCa: 'Skyfall', titleEs: 'Skyfall', year: 2012 }, { titleCa: 'El perfum', titleEs: 'El perfume', year: 2006 }] },
      { name: 'Hugh Bonneville', knownFor: [{ titleCa: 'Downton Abbey', titleEs: 'Downton Abbey', year: 2019 }, { titleCa: 'Notting Hill', titleEs: 'Notting Hill', year: 1999 }] },
      { name: 'Nicole Kidman', knownFor: [{ titleCa: 'Moulin Rouge!', titleEs: 'Moulin Rouge!', year: 2001 }, { titleCa: 'Los otros', titleEs: 'Los otros', year: 2001 }] }
    ],
    title: { ca: 'Paddington', es: 'Paddington', original: 'Paddington' },
    taboo: {
      ca: ['Os', 'Londres', 'Melmelada', 'Barret', 'Perú'],
      es: ['Oso', 'Londres', 'Mermelada', 'Sombrero', 'Perú']
    },
    censoredSynopsis: {
      ca: 'Un animal molt educat amb abric blau arriba des de Sud-amèrica a una estació de tren britànica amb una etiqueta al coll i és acollit per una família mentre una taxidermista el persegueix.',
      es: 'Un animal muy educado con trenca azul llega desde Sudamérica a una estación de tren británica con una etiqueta al cuello y es acogido por una familia mientras una taxidermista lo persigue.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Si us plau, cuidin d’aquest [████]. Gràcies.»',
      es: '«Por favor, cuiden de este [████]. Gracias.»'
    },
    iconicHint: {
      ca: 'Sempre guarda un entrepà de taronja amarga sota el barret vermell per a emergències.',
      es: 'Siempre guarda un sándwich de naranja amarga debajo del sombrero rojo para emergencias.'
    }
  },
  {
    id: 'super-mario-bros',
    tmdbId: 502356,
    year: 2023,
    decade: '2020s',
    runtimeMin: 92,
    genres: ['animation', 'adventure', 'comedy'],
    tier: 'family',
    director: 'Aaron Horvath & Michael Jelenic',
    cast: [
      { name: 'Chris Pratt', knownFor: [{ titleCa: 'Guardians de la Galàxia', titleEs: 'Guardianes de la Galaxia', year: 2014 }, { titleCa: 'Jurassic World', titleEs: 'Jurassic World', year: 2015 }] },
      { name: 'Anya Taylor-Joy', knownFor: [{ titleCa: 'Furiosa', titleEs: 'Furiosa', year: 2024 }, { titleCa: 'El menú', titleEs: 'El menú', year: 2022 }] },
      { name: 'Jack Black', knownFor: [{ titleCa: 'Kung Fu Panda', titleEs: 'Kung Fu Panda', year: 2008 }, { titleCa: 'Escola de rock', titleEs: 'Escuela de rock', year: 2003 }] }
    ],
    title: { ca: 'Super Mario Bros.: La pel·lícula', es: 'Super Mario Bros.: La película', original: 'The Super Mario Bros. Movie', aliases: ['Super Mario Bros', 'Super Mario'] },
    taboo: {
      ca: ['Lampista', 'Nintendo', 'Peach', 'Bowser', 'Bolet'],
      es: ['Fontanero', 'Nintendo', 'Peach', 'Bowser', 'Seta']
    },
    censoredSynopsis: {
      ca: 'Dos germans de Brooklyn són absorbits per una canonada verda fins a un regne fantàstic i han d’unir forces amb una princesa i un goril·la per aturar una tortuga gegant enamorada.',
      es: 'Dos hermanos de Brooklyn son absorbidos por una tubería verde hasta un reino fantástico y deben unir fuerzas con una princesa y un gorila para detener a una tortuga gigante enamorada.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Balada al piano «Peaches, Peaches, Peaches!» o la melodia clàssica de monedes del videojoc.',
      es: 'Balada al piano «¡Peaches, Peaches, Peaches!» o la melodía clásica de monedas del videojuego.'
    },
    iconicHint: {
      ca: 'Una cursa de karts per la Senda Arc de Sant Martí i una estrella daurada invencible.',
      es: 'Una carrera de karts por la Senda Arcoíris y una estrella dorada invencible.'
    }
  },
  {
    id: 'wonka',
    tmdbId: 787699,
    year: 2023,
    decade: '2020s',
    runtimeMin: 116,
    genres: ['musical', 'fantasy', 'comedy'],
    tier: 'family',
    director: 'Paul King',
    cast: [
      { name: 'Timothée Chalamet', knownFor: [{ titleCa: 'Dune', titleEs: 'Dune', year: 2021 }, { titleCa: 'Call Me by Your Name', titleEs: 'Call Me by Your Name', year: 2017 }] },
      { name: 'Hugh Grant', knownFor: [{ titleCa: 'Notting Hill', titleEs: 'Notting Hill', year: 1999 }, { titleCa: 'Love Actually', titleEs: 'Love Actually', year: 2003 }] },
      { name: 'Olivia Colman', knownFor: [{ titleCa: 'La favorita', titleEs: 'La favorita', year: 2018 }, { titleCa: 'El pare', titleEs: 'El padre', year: 2020 }] }
    ],
    title: { ca: 'Wonka', es: 'Wonka', original: 'Wonka' },
    taboo: {
      ca: ['Xocolata', 'Botiga', 'Barret', 'Oompa', 'Dolços'],
      es: ['Chocolate', 'Tienda', 'Sombrero', 'Oompa', 'Dulces']
    },
    censoredSynopsis: {
      ca: 'Un jove inventor i mag arriba a una ciutat europea amb poques monedes i el somni d’obrir una confiteria, però un càrtel rival i una bugadera estafadora intenten enfonsar-lo.',
      es: 'Un joven inventor y mago llega a una ciudad europea con pocas monedas y el sueño de abrir una confitería, pero un cártel rival y una lavandera estafadora intentan hundirlo.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Cançó «Pure Imagination» i bombolles que fan flotar la gent quan tasta bombons màgics.',
      es: 'Canción «Pure Imagination» y bombones mágicos que hacen flotar a la gente.'
    },
    iconicHint: {
      ca: 'Una girafa munyida en secret i un petit home taronja amb els cabells verds que li roba pots de vidre.',
      es: 'Una jirafa ordeñada en secreto y un pequeño hombre naranja de pelo verde que le roba frascos.'
    }
  },
  {
    id: 'soul',
    tmdbId: 508442,
    year: 2020,
    decade: '2020s',
    runtimeMin: 100,
    genres: ['animation', 'musical', 'comedy', 'drama'],
    tier: 'family',
    director: 'Pete Docter',
    cast: [
      { name: 'Jamie Foxx', knownFor: [{ titleCa: 'Django desencadenat', titleEs: 'Django desencadenado', year: 2012 }, { titleCa: 'Ray', titleEs: 'Ray', year: 2004 }] },
      { name: 'Tina Fey', knownFor: [{ titleCa: 'Noies dolentes', titleEs: 'Chicas malas', year: 2004 }, { titleCa: 'Nit boja', titleEs: 'Noche loca', year: 2010 }] },
      { name: 'Graham Norton', knownFor: [{ titleCa: 'Eurovision', titleEs: 'Festival de Eurovisión', year: 2020 }, { titleCa: 'Father Ted', titleEs: 'Father Ted', year: 1996 }] }
    ],
    title: { ca: 'Soul', es: 'Soul', original: 'Soul' },
    taboo: {
      ca: ['Jazz', 'Piano', 'Ànima', 'Gat', 'Nova York'],
      es: ['Jazz', 'Piano', 'Alma', 'Gato', 'Nueva York']
    },
    censoredSynopsis: {
      ca: 'Just el dia que un professor de música aconsegueix tocar en el millor club de la ciutat, cau per una claveguera i acaba en un regne còsmic on ha de fer de mentor d’un esperit rebel anomenat 22.',
      es: 'Justo el día en que un profesor de música consigue tocar en el mejor club de la ciudad, cae por una alcantarilla y acaba en un reino cósmico donde hace de mentor de un espíritu rebelde llamado 22.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Un sol de jazz al piano i l’anècdota del peix que busca l’oceà.',
      es: 'Un solo de jazz al piano y la fábula del pez que busca el océano.'
    },
    iconicHint: {
      ca: 'Un gat ataronjat de teràpia, un tall de pizza i una llavor d’auró girant per l’aire.',
      es: 'Un gato naranja de terapia, una porción de pizza y una semilla de arce girando por el aire.'
    }
  },
  {
    id: 'nightmare-before-christmas',
    tmdbId: 9479,
    year: 1993,
    decade: '1990s',
    runtimeMin: 76,
    genres: ['animation', 'fantasy', 'musical'],
    tier: 'family',
    director: 'Henry Selick',
    cast: [
      { name: 'Danny Elfman', knownFor: [{ titleCa: 'La núvia cadàver', titleEs: 'La novia cadáver', year: 2005 }, { titleCa: 'Batman', titleEs: 'Batman', year: 1989 }] },
      { name: 'Chris Sarandon', knownFor: [{ titleCa: 'La princesa promesa', titleEs: 'La princesa prometida', year: 1987 }, { titleCa: 'Tarda de gossos', titleEs: 'Tarde de perros', year: 1975 }] },
      { name: 'Catherine O’Hara', knownFor: [{ titleCa: 'Sol a casa', titleEs: 'Solo en casa', year: 1990 }, { titleCa: 'Beetlejuice', titleEs: 'Bitelchús', year: 1988 }] }
    ],
    title: { ca: 'Malson abans de Nadal', es: 'Pesadilla antes de Navidad', original: 'The Nightmare Before Christmas' },
    taboo: {
      ca: ['Jack', 'Esquelet', 'Halloween', 'Nadal', 'Santa Claus'],
      es: ['Jack', 'Esqueleto', 'Halloween', 'Navidad', 'Santa Claus']
    },
    censoredSynopsis: {
      ca: 'El rei carabassa d’una ciutat terrorífica descobreix unes portes màgiques al bosc i decideix segrestar el Pare Noel per encarregar-se personalment de repartir regals macabres.',
      es: 'El rey calabaza de una ciudad terrorífica descubre unas puertas mágicas en el bosque y decide secuestrar a Papá Noel para encargarse personalmente de repartir regalos macabros.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Què és això?! Què és això?!» (descobrint la neu i els llums de colors)',
      es: '«¡¿Qué es esto?! ¡¿Qué es esto?!» (descubriendo la nieve y las luces de colores)'
    },
    iconicHint: {
      ca: 'Animació stop-motion, un turó en espiral davant la lluna i una nina de drap cosida amb fil.',
      es: 'Animación stop-motion, una colina en espiral ante la luna y una muñeca de trapo cosida con hilo.'
    }
  },
  {
    id: 'willy-wonka-1971',
    tmdbId: 252,
    year: 1971,
    decade: 'pre80s',
    runtimeMin: 100,
    genres: ['musical', 'fantasy', 'comedy'],
    tier: 'family',
    director: 'Mel Stuart',
    cast: [
      { name: 'Gene Wilder', knownFor: [{ titleCa: 'El jovencet Frankenstein', titleEs: 'El jovencito Frankenstein', year: 1974 }, { titleCa: 'Els productors', titleEs: 'Los productores', year: 1967 }] },
      { name: 'Jack Albertson', knownFor: [{ titleCa: 'L’aventura del Posidó', titleEs: 'La aventura del Poseidón', year: 1972 }, { titleCa: 'Tod i Toby', titleEs: 'Tod y Toby', year: 1981 }] },
      { name: 'Peter Ostrum', knownFor: [{ titleCa: 'Aquest és el seu únic film famós', titleEs: 'Esta es su única película famosa', year: 1971 }, { titleCa: 'Documental Pure Imagination', titleEs: 'Documental Pure Imagination', year: 2001 }] }
    ],
    title: { ca: 'Un món de fantasia', es: 'Un mundo de fantasía', original: 'Willy Wonka & the Chocolate Factory', aliases: ['Willy Wonka'] },
    taboo: {
      ca: ['Xocolata', 'Gene Wilder', 'Bitllet', 'Fàbrica', 'Oompa'],
      es: ['Chocolate', 'Gene Wilder', 'Billete', 'Fábrica', 'Oompa']
    },
    censoredSynopsis: {
      ca: 'El clàssic musical dels anys 70 en què un nen pobre i el seu avi visiten un laboratori de caramels ple d’invents i posen a prova la seva honestedat davant d’un caramel etern.',
      es: 'El clásico musical de los años 70 en el que un niño pobre y su abuelo visitan un laboratorio de caramelos lleno de inventos y ponen a prueba su honestidad ante un caramelo eterno.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Un home amb jaqueta morada fa una tombarella inesperada en sortir de la porta amb bastó.',
      es: 'Un hombre con chaqueta morada da una voltereta inesperada al salir de la puerta con bastón.'
    },
    iconicHint: {
      ca: 'Una barca psicodèlica per un túnel, paper de paret amb gust de fruita i un caramel etern.',
      es: 'Una barca psicodélica por un túnel, papel pintado con sabor a fruta y un caramelo eterno.'
    }
  },
  {
    id: 'hook',
    tmdbId: 879,
    year: 1991,
    decade: '1990s',
    runtimeMin: 142,
    genres: ['adventure', 'fantasy', 'comedy'],
    tier: 'family',
    director: 'Steven Spielberg',
    cast: [
      { name: 'Robin Williams', knownFor: [{ titleCa: 'Jumanji', titleEs: 'Jumanji', year: 1995 }, { titleCa: 'Aladdin', titleEs: 'Aladdín', year: 1992 }] },
      { name: 'Dustin Hoffman', knownFor: [{ titleCa: 'Rain Man', titleEs: 'Rain Man', year: 1988 }, { titleCa: 'Tootsie', titleEs: 'Tootsie', year: 1982 }] },
      { name: 'Julia Roberts', knownFor: [{ titleCa: 'Pretty Woman', titleEs: 'Pretty Woman', year: 1990 }, { titleCa: 'Erin Brockovich', titleEs: 'Erin Brockovich', year: 2000 }] }
    ],
    title: { ca: 'Hook (El capità Garfi)', es: 'Hook (El capitán Garfio)', original: 'Hook', aliases: ['Hook'] },
    taboo: {
      ca: ['Peter Pan', 'Pirates', 'Garfi', 'Campaneta', 'Mai Més'],
      es: ['Peter Pan', 'Piratas', 'Garfio', 'Campanilla', 'Nunca Jamás']
    },
    censoredSynopsis: {
      ca: 'Un advocat estressat que ha oblidat la seva infància màgica ha de tornar a una illa plena de nens perduts i reaprendre a volar per rescatar els seus fills d’un capità venjatiu.',
      es: 'Un abogado estresado que ha olvidado su infancia mágica debe volver a una isla llena de niños perdidos y reaprender a volar para rescatar a sus hijos de un capitán vengativo.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Bangarang!» i un banquet imaginari que es transforma en muntanyes de crema de colors.',
      es: '«¡Bangarang!» y un banquete imaginario que se transforma en montañas de crema de colores.'
    },
    iconicHint: {
      ca: 'Un cocodril dissecat amb un rellotge, el crit d’en Rufio i un telèfon mòbil llançat per la finestra.',
      es: 'Un cocodrilo disecado con un reloj, el grito de Rufio y un teléfono móvil lanzado por la ventana.'
    }
  },
  {
    id: 'who-framed-roger-rabbit',
    tmdbId: 856,
    year: 1988,
    decade: '1980s',
    runtimeMin: 104,
    genres: ['comedy', 'animation', 'adventure'],
    tier: 'family',
    director: 'Robert Zemeckis',
    cast: [
      { name: 'Bob Hoskins', knownFor: [{ titleCa: 'Hook', titleEs: 'Hook', year: 1991 }, { titleCa: 'Mona Lisa', titleEs: 'Mona Lisa', year: 1986 }] },
      { name: 'Christopher Lloyd', knownFor: [{ titleCa: 'Retorn al futur', titleEs: 'Regreso al futuro', year: 1985 }, { titleCa: 'La família Addams', titleEs: 'La familia Addams', year: 1991 }] },
      { name: 'Kathleen Turner', knownFor: [{ titleCa: 'Darrere el cor verd', titleEs: 'Tras el corazón verde', year: 1984 }, { titleCa: 'La guerra dels Rose', titleEs: 'La guerra de los Rose', year: 1989 }] }
    ],
    title: { ca: 'Qui ha enganyat en Roger Rabbit?', es: '¿Quién engañó a Roger Rabbit?', original: 'Who Framed Roger Rabbit', aliases: ['Roger Rabbit'] },
    taboo: {
      ca: ['Conill', 'Dibuixos', 'Detectiu', 'Jessica', 'Tinta'],
      es: ['Conejo', 'Dibujos', 'Detective', 'Jessica', 'Tinta']
    },
    censoredSynopsis: {
      ca: 'Al Hollywood dels anys 40 on humans i personatges animats conviuen, un investigador malcarat ha de demostrar la innocència d’una estrella de dibuixos acusada d’assassinat.',
      es: 'En el Hollywood de los años 40 donde humanos y personajes animados conviven, un investigador gruñón debe demostrar la inocencia de una estrella animada acusada de asesinato.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«No soc dolenta, és que m’han dibuixat així» / «Txa-txa-txa-txa-txaa... pam pam!»',
      es: '«No soy mala, es que me han dibujado así» / «Txa-txa-txa-txa-txaa... ¡pam pam!»'
    },
    iconicHint: {
      ca: 'Un barrí de dissolvent verd anomenat «La Salsa», un taxi que parla i Mickey Mouse junt amb Bugs Bunny.',
      es: 'Un barril de disolvente verde llamado «El Brebaje», un taxi que habla y Mickey Mouse junto a Bugs Bunny.'
    }
  },
  {
    id: 'school-of-rock',
    tmdbId: 1584,
    year: 2003,
    decade: '2000s',
    runtimeMin: 109,
    genres: ['comedy', 'musical'],
    tier: 'family',
    director: 'Richard Linklater',
    cast: [
      { name: 'Jack Black', knownFor: [{ titleCa: 'Kung Fu Panda', titleEs: 'Kung Fu Panda', year: 2008 }, { titleCa: 'Super Mario Bros.', titleEs: 'Super Mario Bros.', year: 2023 }] },
      { name: 'Joan Cusack', knownFor: [{ titleCa: 'Toy Story 2', titleEs: 'Toy Story 2', year: 1999 }, { titleCa: 'In & Out', titleEs: 'In & Out', year: 1997 }] },
      { name: 'Mike White', knownFor: [{ titleCa: 'The White Lotus', titleEs: 'The White Lotus', year: 2021 }, { titleCa: 'Nacho Libre', titleEs: 'Super Nacho', year: 2006 }] }
    ],
    title: { ca: 'Escola de rock', es: 'Escuela de rock', original: 'School of Rock' },
    taboo: {
      ca: ['Guitarra', 'Professor', 'Banda', 'Alumnes', 'Concurs'],
      es: ['Guitarra', 'Profesor', 'Banda', 'Alumnos', 'Concurso']
    },
    censoredSynopsis: {
      ca: 'Un músic arruïnat es fa passar pel seu company de pis per treballar de mestre substitut en un col·legi elitista i transforma la classe de cinquè en un grup musical secret.',
      es: 'Un músico arruinado se hace pasar por su compañero de piso para trabajar de maestro sustituto en un colegio elitista y transforma la clase en un grupo musical secreto.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Riffs d’AC/DC i Led Zeppelin explicats a la pissarra com a història musical.',
      es: 'Riffs de AC/DC y Led Zeppelin explicados en la pizarra como historia musical.'
    },
    iconicHint: {
      ca: 'Un projecte secret per guanyar la Batalla de les Bandes i uniformes escolars tocant heavy.',
      es: 'Un proyecto secreto para ganar la Batalla de las Bandas y uniformes escolares tocando rock.'
    }
  },
  {
    id: 'mrs-doubtfire',
    tmdbId: 788,
    year: 1993,
    decade: '1990s',
    runtimeMin: 125,
    genres: ['comedy', 'drama'],
    tier: 'family',
    director: 'Chris Columbus',
    cast: [
      { name: 'Robin Williams', knownFor: [{ titleCa: 'Jumanji', titleEs: 'Jumanji', year: 1995 }, { titleCa: 'Patch Adams', titleEs: 'Patch Adams', year: 1998 }] },
      { name: 'Sally Field', knownFor: [{ titleCa: 'Forrest Gump', titleEs: 'Forrest Gump', year: 1994 }, { titleCa: 'Lincoln', titleEs: 'Lincoln', year: 2012 }] },
      { name: 'Pierce Brosnan', knownFor: [{ titleCa: 'GoldenEye', titleEs: 'GoldenEye', year: 1995 }, { titleCa: 'Mamma Mia!', titleEs: 'Mamma Mia!', year: 2008 }] }
    ],
    title: { ca: 'Mrs. Doubtfire', es: 'Señora Doubtfire', original: 'Mrs. Doubtfire', aliases: ['Sra. Doubtfire'] },
    taboo: {
      ca: ['Disfressa', 'Mainadera', 'Pare', 'Divorci', 'Àvia'],
      es: ['Disfraz', 'Niñera', 'Padre', 'Divorcio', 'Abuela']
    },
    censoredSynopsis: {
      ca: 'Després de perdre la custòdia, un actor de doblatge es caracteritza com una governanta escocesa gran per poder passar totes les tardes amb els seus tres fills sense que la seva exdona ho sàpiga.',
      es: 'Tras perder la custodia, un actor de doblaje se caracteriza como una ama de llaves escocesa mayor para pasar todas las tardes con sus tres hijos sin que su exmujer lo descubra.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Hellooooo!» amb la cara coberta de nata del pastís / ballant amb una aspiradora.',
      es: '«¡Hellooooo!» con la cara cubierta de merengue / bailando con una aspiradora.'
    },
    iconicHint: {
      ca: 'Un sopar caòtic canviant de roba al bany d’un restaurant i una màscara que cau per la finestra.',
      es: 'Una cena caótica cambiando de ropa en el baño de un restaurante y una máscara que cae por la ventana.'
    }
  },
  {
    id: 'night-at-museum',
    tmdbId: 1593,
    year: 2006,
    decade: '2000s',
    runtimeMin: 108,
    genres: ['adventure', 'comedy', 'fantasy'],
    tier: 'family',
    director: 'Shawn Levy',
    cast: [
      { name: 'Ben Stiller', knownFor: [{ titleCa: 'Zoolander', titleEs: 'Zoolander', year: 2001 }, { titleCa: 'Alguna cosa passa amb la Mary', titleEs: 'Algo pasa con Mary', year: 1998 }] },
      { name: 'Robin Williams', knownFor: [{ titleCa: 'Jumanji', titleEs: 'Jumanji', year: 1995 }, { titleCa: 'Hook', titleEs: 'Hook', year: 1991 }] },
      { name: 'Owen Wilson', knownFor: [{ titleCa: 'Cars', titleEs: 'Cars', year: 2006 }, { titleCa: 'Midnight in Paris', titleEs: 'Midnight in Paris', year: 2011 }] }
    ],
    title: { ca: 'Nit al museu', es: 'Noche en el museo', original: 'Night at the Museum' },
    taboo: {
      ca: ['Museu', 'Vigilant', 'Roosevelt', 'Dinosaure', 'Estàtues'],
      es: ['Museo', 'Vigilante', 'Roosevelt', 'Dinosaurio', 'Estatuas']
    },
    censoredSynopsis: {
      ca: 'Un guarda de seguretat novell descobreix al seu primer torn nocturn que una tauleta egípcia daurada fa cobrar vida a totes les exposicions, des d’un esquelet gegant fins a miniatures de romans i vaquers.',
      es: 'Un guarda de seguridad novato descubre en su primer turno nocturno que una tablilla egipcia dorada hace cobrar vida a todas las exposiciones, desde un esqueleto gigante hasta miniaturas.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Xiclet, xiclet, beneit!» (dit per un cap gegant de l’Illa de Pasqua)',
      es: '«¡Chicle, chicle, tonto!» (dicho por una cabeza gigante de la Isla de Pascua)'
    },
    iconicHint: {
      ca: 'Un mico entremaliat que roba les claus i llançar un os gegant a un esquelet de T-Rex.',
      es: 'Un mono travieso que roba las llaves y lanzar un hueso gigante a un esqueleto de T-Rex.'
    }
  },
  {
    id: 'willy-free',
    tmdbId: 1634,
    year: 1993,
    decade: '1990s',
    runtimeMin: 112,
    genres: ['adventure', 'drama'],
    tier: 'family',
    director: 'Simon Wincer',
    cast: [
      { name: 'Jason James Richter', knownFor: [{ titleCa: 'La història interminable 3', titleEs: 'La historia interminable 3', year: 1994 }, { titleCa: 'Allibereu Willy 2', titleEs: 'Liberad a Willy 2', year: 1995 }] },
      { name: 'Lori Petty', knownFor: [{ titleCa: 'Li diuen Bodhi', titleEs: 'Le llaman Bodhi', year: 1991 }, { titleCa: 'Elles donen el cop', titleEs: 'Ellas dan el golpe', year: 1992 }] },
      { name: 'Michael Madsen', knownFor: [{ titleCa: 'Reservoir Dogs', titleEs: 'Reservoir Dogs', year: 1992 }, { titleCa: 'Kill Bill', titleEs: 'Kill Bill', year: 2003 }] }
    ],
    title: { ca: 'Allibereu Willy', es: 'Liberad a Willy', original: 'Free Willy' },
    taboo: {
      ca: ['Orca', 'Balena', 'Aquari', 'Salt', 'Mar'],
      es: ['Orca', 'Ballena', 'Acuario', 'Salto', 'Mar']
    },
    censoredSynopsis: {
      ca: 'Un noi rebel d’acollida fa amistat amb un gran cetaci captiu en un parc aquàtic i trama un pla arriscat per retornar-lo a l’oceà abans que els propietaris el sacrifiquin.',
      es: 'Un chico rebelde de acogida hace amistad con un gran cetáceo cautivo en un parque acuático y trama un plan arriesgado para devolverlo al océano antes de que los dueños lo sacrifiquen.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Cançó «Will You Be There» de Michael Jackson mentre un animal salta sobre l’escullera.',
      es: 'Canción «Will You Be There» de Michael Jackson mientras un animal salta sobre el espigón.'
    },
    iconicHint: {
      ca: 'Una aleta dorsal tombada, tocar l’harmònica i el salt més famós del cinema sobre el cap d’un nen.',
      es: 'Una aleta dorsal doblada, tocar la armónica y el salto más famoso del cine sobre la cabeza de un niño.'
    }
  },
  {
    id: 'neverending-story',
    tmdbId: 34584,
    year: 1984,
    decade: '1980s',
    runtimeMin: 102,
    genres: ['fantasy', 'adventure'],
    tier: 'family',
    director: 'Wolfgang Petersen',
    cast: [
      { name: 'Barret Oliver', knownFor: [{ titleCa: 'Cocoon', titleEs: 'Cocoon', year: 1985 }, { titleCa: 'D.A.R.Y.L.', titleEs: 'D.A.R.Y.L.', year: 1985 }] },
      { name: 'Noah Hathaway', knownFor: [{ titleCa: 'Battlestar Galactica', titleEs: 'Galáctica', year: 1978 }, { titleCa: 'Troll', titleEs: 'Troll', year: 1986 }] },
      { name: 'Tami Stronach', knownFor: [{ titleCa: 'Man & Witch', titleEs: 'Man & Witch', year: 2024 }, { titleCa: 'Poslední z Aporveru', titleEs: 'Poslední z Aporveru', year: 2010 }] }
    ],
    title: { ca: 'La història interminable', es: 'La historia interminable', original: 'The NeverEnding Story' },
    taboo: {
      ca: ['Llibre', 'Drac', 'Atreyu', 'Fantasia', 'Res'],
      es: ['Libro', 'Dragón', 'Atreyu', 'Fantasía', 'Nada']
    },
    censoredSynopsis: {
      ca: 'Un nen amagat a les golfes de l’escola llegeix un volum antic sobre un jove guerrer que ha de salvar un regne màgic amenaçat per una foscor que ho esborra tot.',
      es: 'Un niño escondido en el desván del colegio lee un volumen antiguo sobre un joven guerrero que debe salvar un reino mágico amenazado por una oscuridad que lo borra todo.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja el hit sintetitzat dels 80 de Limahl («Turn around, look at what you see...»)!',
      es: '¡Tararea el hit sintetizado de los 80 de Limahl («Turn around, look at what you see...»)!'
    },
    iconicHint: {
      ca: 'Un gos gegant blanc volador de la sort anomenat Falkor i un cavall als pantans de la tristesa.',
      es: 'Un perro gigante blanco volador de la suerte llamado Fújur y un caballo en los pantanos de la tristeza.'
    }
  },
  {
    id: 'karate-kid',
    tmdbId: 1885,
    year: 1984,
    decade: '1980s',
    runtimeMin: 126,
    genres: ['drama', 'action'],
    tier: 'family',
    director: 'John G. Avildsen',
    cast: [
      { name: 'Ralph Macchio', knownFor: [{ titleCa: 'Rebels', titleEs: 'Rebeldes', year: 1983 }, { titleCa: 'El meu cosí Vinny', titleEs: 'Mi primo Vinny', year: 1992 }] },
      { name: 'Pat Morita', knownFor: [{ titleCa: 'Mulan', titleEs: 'Mulán', year: 1998 }, { titleCa: 'Happy Days', titleEs: 'Días felices', year: 1975 }] },
      { name: 'Elisabeth Shue', knownFor: [{ titleCa: 'Leaving Las Vegas', titleEs: 'Leaving Las Vegas', year: 1995 }, { titleCa: 'Retorn al futur II', titleEs: 'Regreso al futuro II', year: 1989 }] }
    ],
    title: { ca: 'Karate Kid', es: 'Karate Kid', original: 'The Karate Kid' },
    taboo: {
      ca: ['Miyagi', 'Cera', 'Daniel', 'Arts marcials', 'Grua'],
      es: ['Miyagi', 'Cera', 'Daniel', 'Artes marciales', 'Grulla']
    },
    censoredSynopsis: {
      ca: 'Un adolescent nouvingut a Califòrnia assetjat per un dojo rival rep l’entrenament inusual d’un conserge japonès que el fa pintar tanques i polir cotxes abans del torneig.',
      es: 'Un adolescente recién llegado a California acosado por un dojo rival recibe el entrenamiento inusual de un conserje japonés que lo pone a pintar vallas y pulir coches antes del torneo.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Posar cera, treure cera!» (moviment circular de mans) / «You’re the Best Around!»',
      es: '«¡Dar cera, pulir cera!» (movimiento circular de manos) / «You’re the Best Around!»'
    },
    iconicHint: {
      ca: 'Una puntada de peu saltant a peu coix sobre un pal a la platja i caçar mosques amb bastonets.',
      es: 'Una patada saltando a la pata coja sobre un poste en la playa y cazar moscas con palillos.'
    }
  },
  {
    id: 'hercules',
    tmdbId: 11970,
    year: 1997,
    decade: '1990s',
    runtimeMin: 93,
    genres: ['animation', 'adventure', 'musical', 'comedy'],
    tier: 'family',
    director: 'Ron Clements & John Musker',
    cast: [
      { name: 'Tate Donovan', knownFor: [{ titleCa: 'Argo', titleEs: 'Argo', year: 2012 }, { titleCa: 'Bona nit i bona sort', titleEs: 'Buenas noches y buena suerte', year: 2005 }] },
      { name: 'Danny DeVito', knownFor: [{ titleCa: 'Matilda', titleEs: 'Matilda', year: 1996 }, { titleCa: 'Big Fish', titleEs: 'Big Fish', year: 2003 }] },
      { name: 'James Woods', knownFor: [{ titleCa: 'Casino', titleEs: 'Casino', year: 1995 }, { titleCa: 'Hi havia una vegada a Amèrica', titleEs: 'Érase una vez en América', year: 1984 }] }
    ],
    title: { ca: 'Hèrcules', es: 'Hércules', original: 'Hercules' },
    taboo: {
      ca: ['Grècia', 'Zeus', 'Hades', 'Pegàs', 'Força'],
      es: ['Grecia', 'Zeus', 'Hades', 'Pegaso', 'Fuerza']
    },
    censoredSynopsis: {
      ca: 'Un semidéu forçut i maldestre perd la immortalitat de nadó per culpa del senyor de l’inframón i ha d’entrenar amb un sàtir per convertir-se en un heroi de debò i tornar a l’Olimp.',
      es: 'Un semidiós forzudo y torpe pierde la inmortalidad de bebé por culpa del señor del inframundo y debe entrenar con un sátiro para volverse un héroe verdadero y regresar al Olimpo.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Cinc muses cantant gòspel sobre un gerro grec: «De zero a heroi!»',
      es: 'Cinco musas cantando góspel sobre una vasija griega: «¡De cero a héroe!»'
    },
    iconicHint: {
      ca: 'Un malvat amb cabells de foc blau que parla molt de pressa i una hidra a qui li creixen tres caps.',
      es: 'Un villano con pelo de fuego azul que habla rapidísimo y una hidra a la que le crecen tres cabezas.'
    }
  },
  {
    id: 'wizard-of-oz',
    tmdbId: 630,
    year: 1939,
    decade: 'pre80s',
    runtimeMin: 102,
    genres: ['fantasy', 'musical', 'adventure'],
    tier: 'family',
    director: 'Victor Fleming',
    cast: [
      { name: 'Judy Garland', knownFor: [{ titleCa: 'Ha nascut una estrella', titleEs: 'Ha nacido una estrella', year: 1954 }, { titleCa: 'Cita a Saint Louis', titleEs: 'Cita en San Luis', year: 1944 }] },
      { name: 'Ray Bolger', knownFor: [{ titleCa: 'Babes in Toyland', titleEs: 'El país de los juguetes', year: 1961 }, { titleCa: 'The Harvey Girls', titleEs: 'Las chicas de Harvey', year: 1946 }] },
      { name: 'Bert Lahr', knownFor: [{ titleCa: 'Rose Marie', titleEs: 'Rose Marie', year: 1954 }, { titleCa: 'Ship Ahoy', titleEs: 'Ship Ahoy', year: 1942 }] }
    ],
    title: { ca: 'El màgic d’Oz', es: 'El mago de Oz', original: 'The Wizard of Oz' },
    taboo: {
      ca: ['Dorothy', 'Sabates', 'Tornado', 'Espantaocells', 'Lleó'],
      es: ['Dorothy', 'Zapatos', 'Tornado', 'Espantapájaros', 'León']
    },
    censoredSynopsis: {
      ca: 'Un cicló arrossega una noia de Kansas i el seu gos fins a un país en technicolor; per tornar a casa segueix un camí de rajoles grogues amb tres companys que busquen cervell, cor i valor.',
      es: 'Un ciclón arrastra a una chica de Kansas y su perro a un país en technicolor; para volver a casa sigue un camino de baldosas amarillas con tres compañeros que buscan cerebro, corazón y valor.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Over the Rainbow» / «No hi ha cap lloc com casa meva» picant els talons tres vegades.',
      es: '«Over the Rainbow» / «No hay ningún lugar como el hogar» chocando los tacones tres veces.'
    },
    iconicHint: {
      ca: 'Un home de llauna amb setrill d’oli, micos voladors i una bruixa verda que es fon amb aigua.',
      es: 'Un hombre de hojalata con aceitera, monos voladores y una bruja verde que se derrite con agua.'
    }
  },
  {
    id: 'sound-of-music',
    tmdbId: 15121,
    year: 1965,
    decade: 'pre80s',
    runtimeMin: 174,
    genres: ['musical', 'drama', 'romance'],
    tier: 'family',
    director: 'Robert Wise',
    cast: [
      { name: 'Julie Andrews', knownFor: [{ titleCa: 'Mary Poppins', titleEs: 'Mary Poppins', year: 1964 }, { titleCa: 'Víctor o Victòria', titleEs: 'Víctor o Victoria', year: 1982 }] },
      { name: 'Christopher Plummer', knownFor: [{ titleCa: 'Up', titleEs: 'Up', year: 2009 }, { titleCa: 'Punyalades per l’esquena', titleEs: 'Puñales por la espalda', year: 2019 }] },
      { name: 'Eleanor Parker', knownFor: [{ titleCa: 'Brigada 21', titleEs: 'Brigada 21', year: 1951 }, { titleCa: 'L’home del braç d’or', titleEs: 'El hombre del brazo de oro', year: 1955 }] }
    ],
    title: { ca: 'Somriures i llàgrimes', es: 'Sonrisas y lágrimas', original: 'The Sound of Music' },
    taboo: {
      ca: ['Àustria', 'Nens', 'Monja', 'Cantar', 'Muntanyes'],
      es: ['Austria', 'Niños', 'Monja', 'Cantar', 'Montañas']
    },
    censoredSynopsis: {
      ca: 'Una novícia alegre és enviada com a institutriu dels set fills d’un capità vidu estricte a Salzburg, a qui omple la casa de música abans de fugir dels nazis pels Alps.',
      es: 'Una novicia alegre es enviada como institutriz de los siete hijos de un capitán viudo estricto en Salzburgo, llenando la casa de música antes de huir de los nazis por los Alpes.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Do, és un tracte de senyor; Re, és un raig de sol brillant...» / Girant amb els braços oberts al prat!',
      es: '«Do, es trato de varón; Re, selvático animal...» / ¡Girando con los brazos abiertos en el prado!'
    },
    iconicHint: {
      ca: 'Roba de joc cosida amb cortines velles i un xiulet militar per cridar els set germans.',
      es: 'Ropa de juego cosida con cortinas viejas y un silbato militar para llamar a los siete hermanos.'
    }
  },
  {
    id: 'night-muppets-iceage',
    tmdbId: 425,
    year: 2002,
    decade: '2000s',
    runtimeMin: 81,
    genres: ['animation', 'adventure', 'comedy'],
    tier: 'family',
    director: 'Chris Wedge',
    cast: [
      { name: 'Ray Romano', knownFor: [{ titleCa: 'El irlandès', titleEs: 'El irlandés', year: 2019 }, { titleCa: 'La gran malaltia', titleEs: 'La gran enfermedad del amor', year: 2017 }] },
      { name: 'John Leguizamo', knownFor: [{ titleCa: 'Encanto', titleEs: 'Encanto', year: 2021 }, { titleCa: 'John Wick', titleEs: 'John Wick', year: 2014 }] },
      { name: 'Denis Leary', knownFor: [{ titleCa: 'The Amazing Spider-Man', titleEs: 'The Amazing Spider-Man', year: 2012 }, { titleCa: 'Demolition Man', titleEs: 'Demolition Man', year: 1993 }] }
    ],
    title: { ca: 'Ice Age: L’edat de gel', es: 'Ice Age: La edad de hielo', original: 'Ice Age', aliases: ['Ice Age'] },
    taboo: {
      ca: ['Mamut', 'Gla', 'Esquirol', 'Peresós', 'Gel'],
      es: ['Mamut', 'Bellota', 'Ardilla', 'Perezoso', 'Hielo']
    },
    censoredSynopsis: {
      ca: 'Fa vint mil anys, un paquiderm pelut rondinaire, un animal xerraire i un felí de dents llargues formen un trio improbable per retornar un nadó humà perdut a la seva tribu.',
      es: 'Hace veinte mil años, un paquidermo peludo gruñón, un animal parlanchín y un felino de dientes largos forman un trío improbable para devolver a un bebé humano perdido a su tribu.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Un rosegador prehistòric perseguint obsessivament un fruit sec fins a esquerdar una glacera.',
      es: 'Un roedor prehistórico persiguiendo obsesivamente un fruto seco hasta agrietar un glaciar.'
    },
    iconicHint: {
      ca: 'Tres dodos protegint l’última síndria i un tobogan gegant per una cova congelada.',
      es: 'Tres dodos protegiendo la última sandía y un tobogán gigante por una cueva congelada.'
    }
  },
  {
    id: 'walle-puss-boots',
    tmdbId: 315162,
    year: 2022,
    decade: '2020s',
    runtimeMin: 102,
    genres: ['animation', 'adventure', 'comedy', 'fantasy'],
    tier: 'family',
    director: 'Joel Crawford',
    cast: [
      { name: 'Antonio Banderas', knownFor: [{ titleCa: 'La màscara del Zorro', titleEs: 'La máscara del Zorro', year: 1998 }, { titleCa: 'Dolor y gloria', titleEs: 'Dolor y gloria', year: 2019 }] },
      { name: 'Salma Hayek', knownFor: [{ titleCa: 'Frida', titleEs: 'Frida', year: 2002 }, { titleCa: 'Obert fins a la matinada', titleEs: 'Abierto hasta el amanecer', year: 1996 }] },
      { name: 'Florence Pugh', knownFor: [{ titleCa: 'Oppenheimer', titleEs: 'Oppenheimer', year: 2023 }, { titleCa: 'Midsommar', titleEs: 'Midsommar', year: 2019 }] }
    ],
    title: { ca: 'El gat amb botes: L’últim desig', es: 'El gato con botas: El último deseo', original: 'Puss in Boots: The Last Wish', aliases: ['El gat amb botes', 'El gato con botas'] },
    taboo: {
      ca: ['Gat', 'Botes', 'Vides', 'Llop', 'Estrella'],
      es: ['Gato', 'Botas', 'Vidas', 'Lobo', 'Estrella']
    },
    censoredSynopsis: {
      ca: 'Un heroi felí temerari descobreix que ja ha gastat vuit de les seves nou existències i surt a buscar una estrella màgica al Bosc Fosc mentre un caçador misteriós el xiula des de les ombres.',
      es: 'Un héroe felino temerario descubre que ya ha gastado ocho de sus nueve vidas y sale a buscar una estrella mágica en el Bosque Oscuro mientras un cazador misterioso le silba desde las sombras.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Un xiuxiueig i un xiulet esgarrifós d’un animal blanc d’ulls vermells amb dues falçs.',
      es: 'Un silbido escalofriante de un animal blanco de ojos rojos con dos hoces.'
    },
    iconicHint: {
      ca: 'Un gosset optimista sense nom, Rínxols d’Or amb tres óssos mafiosos i posar ulls tendres gegants.',
      es: 'Un perrito optimista sin nombre, Ricitos de Oro con tres osos mafiosos y poner ojitos tiernos gigantes.'
    }
  },
  {
    id: 'wild-robot',
    tmdbId: 1184918,
    year: 2024,
    decade: '2020s',
    runtimeMin: 102,
    genres: ['animation', 'scifi', 'adventure'],
    tier: 'family',
    director: 'Chris Sanders',
    cast: [
      { name: 'Lupita Nyong’o', knownFor: [{ titleCa: '12 anys d’esclavitud', titleEs: '12 años de esclavitud', year: 2013 }, { titleCa: 'Black Panther', titleEs: 'Black Panther', year: 2018 }] },
      { name: 'Pedro Pascal', knownFor: [{ titleCa: 'Gladiator II', titleEs: 'Gladiator II', year: 2024 }, { titleCa: 'The Last of Us', titleEs: 'The Last of Us', year: 2023 }] },
      { name: 'Bill Nighy', knownFor: [{ titleCa: 'Love Actually', titleEs: 'Love Actually', year: 2003 }, { titleCa: 'Pirates del Carib 2', titleEs: 'Piratas del Caribe 2', year: 2006 }] }
    ],
    title: { ca: 'Robot salvatge', es: 'Robot salvaje', original: 'The Wild Robot' },
    taboo: {
      ca: ['Robot', 'Illa', 'Oca', 'Guineu', 'Volar'],
      es: ['Robot', 'Isla', 'Ganso', 'Zorro', 'Volar']
    },
    censoredSynopsis: {
      ca: 'Una unitat d’assistència naufraga en un bosc deshabitat i assumeix la missió inesperada d’adoptar una cria d’ocell orfe i ensenyar-li a nedar i migrar abans de l’hivern.',
      es: 'Una unidad de asistencia naufraga en un bosque deshabitado y asume la misión inesperada de adoptar a una cría de ave huérfana y enseñarle a nadar y migrar antes del invierno.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«De vegades, per sobreviure, cal convertir-se en més del que estàvem programats a ser.»',
      es: '«A veces, para sobrevivir, debemos convertirnos en más de lo que fuimos programados para ser.»'
    },
    iconicHint: {
      ca: 'Un autòmat cobert de molsa i papallones ajudat per un mamífer astut anomenat Fink.',
      es: 'Un autómata cubierto de musgo y mariposas ayudado por un mamífero astuto llamado Fink.'
    }
  },
  {
    id: 'walle-nemo-dory-addams',
    tmdbId: 2907,
    year: 1991,
    decade: '1990s',
    runtimeMin: 99,
    genres: ['comedy', 'fantasy'],
    tier: 'family',
    director: 'Barry Sonnenfeld',
    cast: [
      { name: 'Anjelica Huston', knownFor: [{ titleCa: 'Les bruixes', titleEs: 'La maldición de las brujas', year: 1990 }, { titleCa: 'Els Tenenbaums', titleEs: 'Los Tenenbaums', year: 2001 }] },
      { name: 'Raúl Juliá', knownFor: [{ titleCa: 'El petó de la dona aranya', titleEs: 'El beso de la mujer araña', year: 1985 }, { titleCa: 'Presumpte innocent', titleEs: 'Presunto inocente', year: 1990 }] },
      { name: 'Christina Ricci', knownFor: [{ titleCa: 'Casper', titleEs: 'Casper', year: 1995 }, { titleCa: 'Sleepy Hollow', titleEs: 'Sleepy Hollow', year: 1999 }] }
    ],
    title: { ca: 'La família Addams', es: 'La familia Addams', original: 'The Addams Family' },
    taboo: {
      ca: ['Dimecres', 'Mà', 'Mansió', 'Gòtic', 'Fester'],
      es: ['Miércoles', 'Mano', 'Mansión', 'Gótico', 'Fétido']
    },
    censoredSynopsis: {
      ca: 'Una nissaga excèntrica i macabra que viu feliç en una casa tètrica rep la visita d’un impostor que es fa passar per l’oncle desaparegut per robar-los la fortuna.',
      es: 'Una estirpe excéntrica y macabra que vive feliz en una casa tétrica recibe la visita de un impostor que se hace pasar por el tío desaparecido para robarles la fortuna.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja la sintonia clàssica amb dos espetecs de dits: «Ta-ra-ra-ram, clac-clac!»',
      es: '¡Tararea la sintonía clásica con dos chasquidos de dedos: «Ta-ra-ra-ram, clac-clac!»'
    },
    iconicHint: {
      ca: 'Una mà tallada molt servicial, una nena amb dues trenes i encendre bombetes a la boca.',
      es: 'Una mano cortada muy servicial, una niña con dos trenzas y encender bombillas en la boca.'
    }
  },
  {
    id: 'willy-charlie-casper',
    tmdbId: 8839,
    year: 1995,
    decade: '1990s',
    runtimeMin: 100,
    genres: ['fantasy', 'comedy'],
    tier: 'family',
    director: 'Brad Silberling',
    cast: [
      { name: 'Christina Ricci', knownFor: [{ titleCa: 'La família Addams', titleEs: 'La familia Addams', year: 1991 }, { titleCa: 'Sleepy Hollow', titleEs: 'Sleepy Hollow', year: 1999 }] },
      { name: 'Bill Pullman', knownFor: [{ titleCa: 'Independence Day', titleEs: 'Independence Day', year: 1996 }, { titleCa: 'Mentre dormies', titleEs: 'Mientras dormías', year: 1995 }] },
      { name: 'Cathy Moriarty', knownFor: [{ titleCa: 'Toro salvatge', titleEs: 'Toro salvaje', year: 1980 }, { titleCa: 'Poli de guarderia', titleEs: 'Poli de guardería', year: 1990 }] }
    ],
    title: { ca: 'Casper', es: 'Casper', original: 'Casper' },
    taboo: {
      ca: ['Fantasma', 'Mansió', 'Nena', 'Amable', 'Oncles'],
      es: ['Fantasma', 'Mansión', 'Niña', 'Amistoso', 'Tíos']
    },
    censoredSynopsis: {
      ca: 'Un terapeuta del més enllà i la seva filla es muden a una casa encantada on coneixen un petit esperit molt dolç que somia fer amics malgrat les bromes pesades dels seus tres parents.',
      es: 'Un terapeuta del más allá y su hija se mudan a una casa encantada donde conocen a un pequeño espíritu muy dulce que sueña con hacer amigos pese a las bromas de sus tres parientes.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Puc quedar-me amb tu?» (en un ball de Halloween al saló de la mansió)',
      es: '«¿Puedo quedarme contigo?» (en un baile de Halloween en el salón de la mansión)'
    },
    iconicHint: {
      ca: 'Una màquina de resurrecció al soterrani i fer esmorzar ous fregits que travessen un cos transparent.',
      es: 'Una máquina de resurrección en el sótano y preparar huevos fritos que atraviesan un cuerpo transparente.'
    }
  },
  {
    id: 'willy-babe',
    tmdbId: 9598,
    year: 1995,
    decade: '1990s',
    runtimeMin: 91,
    genres: ['comedy', 'drama', 'adventure'],
    tier: 'family',
    director: 'Chris Noonan',
    cast: [
      { name: 'James Cromwell', knownFor: [{ titleCa: 'La milla verda', titleEs: 'La milla verde', year: 1999 }, { titleCa: 'L.A. Confidential', titleEs: 'L.A. Confidential', year: 1997 }] },
      { name: 'Magda Szubanski', knownFor: [{ titleCa: 'Happy Feet', titleEs: 'Happy Feet', year: 2006 }, { titleCa: 'La brúixola daurada', titleEs: 'La brújula dorada', year: 2007 }] },
      { name: 'Hugo Weaving', knownFor: [{ titleCa: 'Matrix', titleEs: 'Matrix', year: 1999 }, { titleCa: 'El Senyor dels Anells', titleEs: 'El Señor de los Anillos', year: 2001 }] }
    ],
    title: { ca: 'Babe, el porquet valent', es: 'Babe, el cerdito valiente', original: 'Babe', aliases: ['Babe'] },
    taboo: {
      ca: ['Porc', 'Ovelles', 'Granja', 'Gos', 'Pastor'],
      es: ['Cerdo', 'Ovejas', 'Granja', 'Perro', 'Pastor']
    },
    censoredSynopsis: {
      ca: 'Un petit animal rosat guanyat en una fira arriba a una finca rural i descobreix que parlant amb educació al ramat pot fer la feina dels gossos millor que ningú en un concurs.',
      es: 'Un pequeño animal rosado ganado en una feria llega a una finca rural y descubre que hablando con educación al rebaño puede hacer el trabajo de los perros mejor que nadie en un concurso.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Baa-ram-ewe!» (la contrasenya secreta de les ovelles) / «Ben fet, petit!»',
      es: '«¡Baa-ram-ewe!» (la contraseña secreta de las ovejas) / «¡Bien hecho, pequeño!»'
    },
    iconicHint: {
      ca: 'Un ànec que intenta fer de gall per no acabar al forn i un granger que balla un claqué.',
      es: 'Un pato que intenta hacer de gallo para no acabar en el horno y un granjero que baila claqué.'
    }
  },
  {
    id: 'walle-chicken-run',
    tmdbId: 7443,
    year: 2000,
    decade: '2000s',
    runtimeMin: 84,
    genres: ['animation', 'comedy', 'adventure'],
    tier: 'family',
    director: 'Peter Lord & Nick Park',
    cast: [
      { name: 'Julia Sawalha', knownFor: [{ titleCa: 'Orgull i prejudici (1995)', titleEs: 'Orgullo y prejuicio (1995)', year: 1995 }, { titleCa: 'Absolutely Fabulous', titleEs: 'Absolutamente fabulosas', year: 1992 }] },
      { name: 'Mel Gibson', knownFor: [{ titleCa: 'Braveheart', titleEs: 'Braveheart', year: 1995 }, { titleCa: 'Arma letal', titleEs: 'Arma letal', year: 1987 }] },
      { name: 'Miranda Richardson', knownFor: [{ titleCa: 'Sleepy Hollow', titleEs: 'Sleepy Hollow', year: 1999 }, { titleCa: 'Harry Potter i el calze de foc', titleEs: 'Harry Potter y el cáliz de fuego', year: 2005 }] }
    ],
    title: { ca: 'Evasió a la granja', es: 'Chicken Run: Evasión en la granja', original: 'Chicken Run' },
    taboo: {
      ca: ['Gallines', 'Volar', 'Granja', 'Pastissos', 'Plastilina'],
      es: ['Gallinas', 'Volar', 'Granja', 'Empanadas', 'Plastilina']
    },
    censoredSynopsis: {
      ca: 'En un galliner que sembla un camp de presoners, una au valenta i un gall de circ organitzen una fuga època construint una màquina voladora abans que arribi una màquina de pastissos.',
      es: 'En un gallinero que parece un campo de prisioneros, un ave valiente y un gallo de circo organizan una fuga épica construyendo una máquina voladora antes de que llegue una máquina de empanadas.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«No vull ser un pastís! No m’agrada la salsa!»',
      es: '«¡No quiero ser una empanada! ¡No me gusta la salsa!»'
    },
    iconicHint: {
      ca: 'Animació de plastilina d’Aardman, dues rates contrabandistes i una au que no para de fer mitja.',
      es: 'Animación de plastilina de Aardman, dos ratas contrabandistas y un ave que no para de hacer punto.'
    }
  },
  {
    id: 'willy-fantastic-mr-fox',
    tmdbId: 10315,
    year: 2009,
    decade: '2000s',
    runtimeMin: 87,
    genres: ['animation', 'comedy', 'adventure'],
    tier: 'family',
    director: 'Wes Anderson',
    cast: [
      { name: 'George Clooney', knownFor: [{ titleCa: 'Ocean’s Eleven', titleEs: 'Ocean’s Eleven', year: 2001 }, { titleCa: 'Gravity', titleEs: 'Gravity', year: 2013 }] },
      { name: 'Meryl Streep', knownFor: [{ titleCa: 'El diable vesteix de Prada', titleEs: 'El diablo viste de Prada', year: 2006 }, { titleCa: 'Mamma Mia!', titleEs: 'Mamma Mia!', year: 2008 }] },
      { name: 'Bill Murray', knownFor: [{ titleCa: 'Els caçafantasmes', titleEs: 'Los cazafantasmas', year: 1984 }, { titleCa: 'El gran hotel Budapest', titleEs: 'El gran hotel Budapest', year: 2014 }] }
    ],
    title: { ca: 'Fantàstic Sr. Fox', es: 'Fantástico Sr. Fox', original: 'Fantastic Mr. Fox' },
    taboo: {
      ca: ['Guineu', 'Grangers', 'Sidra', 'Stop-motion', 'Cua'],
      es: ['Zorro', 'Granjeros', 'Sidra', 'Stop-motion', 'Cola']
    },
    censoredSynopsis: {
      ca: 'Un pare de família salvatge que havia promès deixar de robar no pot resistir la temptació d’assaltar tres hisendes veïnes, desfermant la fúria dels amos contra tota la comunitat subterrània.',
      es: 'Un padre de familia salvaje que había prometido dejar de robar no resiste la tentación de asaltar tres haciendas vecinas, desatando la furia de los dueños contra toda la comunidad subterránea.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Un xiulet doble seguit d’un clic-clic amb la boca i dir «taco» en comptes de renecs.',
      es: 'Un silbido doble seguido de un clic-clic con la boca y decir «taco» en vez de tacos.'
    },
    iconicHint: {
      ca: 'Paleta de colors de tardor, una jaqueta de pana taronja i saludar un llop salvatge amb el puny alçat.',
      es: 'Paleta de colores otoñales, una chaqueta de pana naranja y saludar a un lobo salvaje con el puño alzado.'
    }
  },
  {
    id: 'willy-klaus',
    tmdbId: 508965,
    year: 2019,
    decade: '2010s',
    runtimeMin: 96,
    genres: ['animation', 'comedy', 'adventure'],
    tier: 'family',
    director: 'Sergio Pablos',
    cast: [
      { name: 'Jason Schwartzman', knownFor: [{ titleCa: 'Scott Pilgrim', titleEs: 'Scott Pilgrim', year: 2010 }, { titleCa: 'El gran hotel Budapest', titleEs: 'El gran hotel Budapest', year: 2014 }] },
      { name: 'J.K. Simmons', knownFor: [{ titleCa: 'Whiplash', titleEs: 'Whiplash', year: 2014 }, { titleCa: 'Spider-Man', titleEs: 'Spider-Man', year: 2002 }] },
      { name: 'Rashida Jones', knownFor: [{ titleCa: 'La xarxa social', titleEs: 'La red social', year: 2010 }, { titleCa: 'Parks and Recreation', titleEs: 'Parks and Recreation', year: 2009 }] }
    ],
    title: { ca: 'Klaus', es: 'Klaus', original: 'Klaus' },
    taboo: {
      ca: ['Carter', 'Nadal', 'Joguines', 'Santa', 'Illa'],
      es: ['Cartero', 'Navidad', 'Juguetes', 'Santa', 'Isla']
    },
    censoredSynopsis: {
      ca: 'Un jove mimat és destinat com a repartidor postal a un poble glaçat ple de veïns barallats, on s’alia amb un fuster ermità gegant per repartir regals i inventar sense voler una llegenda hivernal.',
      es: 'Un joven mimado es destinado como repartidor postal a un pueblo helado lleno de vecinos enfrentados, donde se alía con un carpintero ermitaño gigante para repartir regalos e inventar una leyenda.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Un veritable acte de bondat sempre n’inspira un altre.»',
      es: '«Un verdadero acto de bondad siempre inspira otro.»'
    },
    iconicHint: {
      ca: 'Animació 2D espanyola nominada a l’Oscar, 6.000 cartes i una mestra que ven peix.',
      es: 'Animación 2D española nominada al Óscar, 6.000 cartas y una maestra que vende pescado.'
    }
  },
  {
    id: 'willy-big-hero-6',
    tmdbId: 177572,
    year: 2014,
    decade: '2010s',
    runtimeMin: 102,
    genres: ['animation', 'action', 'scifi'],
    tier: 'family',
    director: 'Don Hall & Chris Williams',
    cast: [
      { name: 'Ryan Potter', knownFor: [{ titleCa: 'Titans', titleEs: 'Titanes', year: 2018 }, { titleCa: 'Jurassic World: Camp Cretaci', titleEs: 'Jurassic World: Campamento Cretácico', year: 2020 }] },
      { name: 'Scott Adsit', knownFor: [{ titleCa: '30 Rock', titleEs: '30 Rock', year: 2006 }, { titleCa: 'St. Vincent', titleEs: 'St. Vincent', year: 2014 }] },
      { name: 'Maya Rudolph', knownFor: [{ titleCa: 'La boda de la meva millor amiga', titleEs: 'La boda de mi mejor amiga', year: 2011 }, { titleCa: 'Luca', titleEs: 'Luca', year: 2021 }] }
    ],
    title: { ca: 'Big Hero 6', es: 'Big Hero 6', original: 'Big Hero 6' },
    taboo: {
      ca: ['Baymax', 'Robot', 'Inflable', 'Superherois', 'Germà'],
      es: ['Baymax', 'Robot', 'Hinchable', 'Superhéroes', 'Hermano']
    },
    censoredSynopsis: {
      ca: 'Un prodigi de la robòtica a San Fransokyo equipa un ajudant mèdic blanc i tou amb una armadura vermella i forma un equip amb quatre amics per aturar un emmascarat que controla microbots.',
      es: 'Un prodigio de la robótica en San Fransokyo equipa a un asistente médico blanco y mullido con una armadura roja y forma un equipo con cuatro amigos para detener a un enmascarado con microbots.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Del u al deu, com qualificaries el teu dolor?» / «Ba-la-la-la-la» xocant els punys!',
      es: '«Del uno al diez, ¿cómo calificarías tu dolor?» / «¡Ba-la-la-la-la» chocando los puños!'
    },
    iconicHint: {
      ca: 'Un autòmat que es desinfla i es tapa els forats amb cinta adhesiva, i un gat anomenat Mochi.',
      es: 'Un autómata que se desinfla y se tapa los pinchazos con cinta adhesiva, y un gato llamado Mochi.'
    }
  },
  {
    id: 'willy-luca',
    tmdbId: 508943,
    year: 2021,
    decade: '2020s',
    runtimeMin: 95,
    genres: ['animation', 'comedy', 'adventure'],
    tier: 'family',
    director: 'Enrico Casarosa',
    cast: [
      { name: 'Jacob Tremblay', knownFor: [{ titleCa: 'La habitació', titleEs: 'La habitación', year: 2015 }, { titleCa: 'Wonder', titleEs: 'Wonder', year: 2017 }] },
      { name: 'Jack Dylan Grazer', knownFor: [{ titleCa: 'It', titleEs: 'It', year: 2017 }, { titleCa: 'Shazam!', titleEs: '¡Shazam!', year: 2019 }] },
      { name: 'Maya Rudolph', knownFor: [{ titleCa: 'Big Hero 6', titleEs: 'Big Hero 6', year: 2014 }, { titleCa: 'Els Mitchell contra les màquines', titleEs: 'Los Mitchell contra las máquinas', year: 2021 }] }
    ],
    title: { ca: 'Luca', es: 'Luca', original: 'Luca' },
    taboo: {
      ca: ['Itàlia', 'Vespa', 'Monstre', 'Mar', 'Estiu'],
      es: ['Italia', 'Vespa', 'Monstruo', 'Mar', 'Verano']
    },
    censoredSynopsis: {
      ca: 'Dos joves criatures aquàtiques que prenen forma humana quan estan secs viuen un estiu inoblidable en un poble costaner mediterrani menjant pasta i competint per guanyar una moto.',
      es: 'Dos jóvenes criaturas acuáticas que toman forma humana cuando están secas viven un verano inolvidable en un pueblo costero mediterráneo comiendo pasta y compitiendo para ganar una moto.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Silenzio, Bruno!»',
      es: '«¡Silenzio, Bruno!»'
    },
    iconicHint: {
      ca: 'Un gat bigotut anomenat Machiavelli, gelats i no poder-se mullar en públic.',
      es: 'Un gato bigotudo llamado Maquiavelo, helados y no poderse mojar en público.'
    }
  },
  {
    id: 'willy-willy-et-bambi',
    tmdbId: 10144,
    year: 1989,
    decade: '1980s',
    runtimeMin: 83,
    genres: ['animation', 'musical', 'fantasy', 'romance'],
    tier: 'family',
    director: 'Ron Clements & John Musker',
    cast: [
      { name: 'Jodi Benson', knownFor: [{ titleCa: 'Toy Story 2', titleEs: 'Toy Story 2', year: 1999 }, { titleCa: 'Encantada', titleEs: 'Encantada', year: 2007 }] },
      { name: 'Samuel E. Wright', knownFor: [{ titleCa: 'Bird', titleEs: 'Bird', year: 1988 }, { titleCa: 'Dinosaur', titleEs: 'Dinosaurio', year: 2000 }] },
      { name: 'Pat Carroll', knownFor: [{ titleCa: 'El meu veí Totoro', titleEs: 'Mi vecino Totoro', year: 1988 }, { titleCa: 'Freedom Writers', titleEs: 'Diarios de la calle', year: 2007 }] }
    ],
    title: { ca: 'La sireneta', es: 'La sirenita', original: 'The Little Mermaid' },
    taboo: {
      ca: ['Ariel', 'Mar', 'Cua', 'Veu', 'Úrsula'],
      es: ['Ariel', 'Mar', 'Cola', 'Voz', 'Úrsula']
    },
    censoredSynopsis: {
      ca: 'Una princesa submarina col·leccionista d’objectes humans fa un tracte perillós amb una bruixa amb tentacles per obtenir cames durant tres dies i aconseguir un petó d’amor.',
      es: 'Una princesa submarina coleccionista de objetos humanos hace un trato peligroso con una bruja con tentáculos para obtener piernas durante tres días y lograr un beso de amor.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja «Sota el mar» cantat per un cranc vermell amb ritme caribeny!',
      es: '¡Tararea «Bajo el mar» cantado por un cangrejo rojo con ritmo caribeño!'
    },
    iconicHint: {
      ca: 'Pentinant-se els cabells vermells amb una forquilla de taula i una veu atrapada en una cargolina.',
      es: 'Peinándose el pelo rojo con un tenedor de mesa y una voz atrapada en una caracola.'
    }
  },
  {
    id: 'willy-pinocchio',
    tmdbId: 10895,
    year: 1940,
    decade: 'pre80s',
    runtimeMin: 88,
    genres: ['animation', 'fantasy', 'adventure'],
    tier: 'family',
    director: 'Ben Sharpsteen & Hamilton Luske',
    cast: [
      { name: 'Dickie Jones', knownFor: [{ titleCa: 'Cavaller sense espasa', titleEs: 'Caballero sin espada', year: 1939 }, { titleCa: 'Destry Rides Again', titleEs: 'Arizona', year: 1939 }] },
      { name: 'Cliff Edwards', knownFor: [{ titleCa: 'Allò que el vent s’endugué', titleEs: 'Lo que el viento se llevó', year: 1939 }, { titleCa: 'Dumbo', titleEs: 'Dumbo', year: 1941 }] },
      { name: 'Christian Rub', knownFor: [{ titleCa: 'Heidi', titleEs: 'Heidi', year: 1937 }, { titleCa: 'No t’ho podràs emportar', titleEs: 'Vive como quieras', year: 1938 }] }
    ],
    title: { ca: 'Pinotxo', es: 'Pinocho', original: 'Pinocchio' },
    taboo: {
      ca: ['Fusta', 'Nas', 'Mentides', 'Geppetto', 'Grill'],
      es: ['Madera', 'Nariz', 'Mentiras', 'Geppetto', 'Grillo']
    },
    censoredSynopsis: {
      ca: 'Una titella cobra vida gràcies a una fada blava i ha de demostrar valentia i sinceritat —fins i tot dins la panxa d’una balena— per convertir-se en un nen de carn i ossos.',
      es: 'Una marioneta cobra vida gracias a un hada azul y debe demostrar valentía y sinceridad —incluso en la barriga de una ballena— para convertirse en un niño de carne y hueso.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«When You Wish Upon a Star» (La melodia de l’estrella dels desitjos) / «No hi ha fils en mi!»',
      es: '«La estrella azul» (When You Wish Upon a Star) / «¡Sin hilos me sé mover!»'
    },
    iconicHint: {
      ca: 'Orelles d’ase en un parc d’atraccions i una consciència petita amb barret de copa.',
      es: 'Orejas de burro en un parque de atracciones y una conciencia pequeña con sombrero de copa.'
    }
  },
  {
    id: 'willy-snow-white',
    tmdbId: 408,
    year: 1937,
    decade: 'pre80s',
    runtimeMin: 83,
    genres: ['animation', 'fantasy', 'musical'],
    tier: 'family',
    director: 'David Hand',
    cast: [
      { name: 'Adriana Caselotti', knownFor: [{ titleCa: 'El màgic d’Oz', titleEs: 'El mago de Oz', year: 1939 }, { titleCa: 'Que bonic que és viure', titleEs: '¡Qué bello es vivir!', year: 1946 }] },
      { name: 'Lucille La Verne', knownFor: [{ titleCa: 'Les dues òrfenes', titleEs: 'Las dos huérfanas', year: 1921 }, { titleCa: 'Història de dues ciutats', titleEs: 'Historia de dos ciudades', year: 1935 }] },
      { name: 'Pinto Colvig', knownFor: [{ titleCa: 'Dumbo', titleEs: 'Dumbo', year: 1941 }, { titleCa: 'Alícia al país de les meravelles', titleEs: 'Alicia en el país de las maravillas', year: 1951 }] }
    ],
    title: { ca: 'La Blancaneus i els set nans', es: 'Blancanieves y los siete enanitos', original: 'Snow White and the Seven Dwarfs', aliases: ['Blancaneus', 'Blancanieves'] },
    taboo: {
      ca: ['Poma', 'Mirall', 'Reina', 'Nans', 'Bosc'],
      es: ['Manzana', 'Espejo', 'Reina', 'Enanitos', 'Bosque']
    },
    censoredSynopsis: {
      ca: 'Perseguida per la gelosia de la seva madrastra, una jove princesa es refugia en una cabana neta amb set miners de diamants fins que una vella disfressada li ofereix una fruita enverinada.',
      es: 'Perseguida por los celos de su madrastra, una joven princesa se refugia en una cabaña con siete mineros de diamantes hasta que una anciana disfrazada le ofrece una fruta envenenada.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Heigh-Ho, Heigh-Ho, cap a casa anem cantant!» / «Mirall màgic, qui és la més bella?»',
      es: '«¡Ay-Ho, Ay-Ho, a casa a descansar!» / «Espejito, espejito, ¿quién es la más bella?»'
    },
    iconicHint: {
      ca: 'El primer llargmetratge animat de Disney, set llits amb noms tallats i un taüt de vidre.',
      es: 'El primer largometraje animado de Disney, siete camas con nombres tallados y un ataúd de cristal.'
    }
  },
  {
    id: 'willy-fantastic-beasts-paddington-mitchells',
    tmdbId: 501929,
    year: 2021,
    decade: '2020s',
    runtimeMin: 114,
    genres: ['animation', 'comedy', 'scifi'],
    tier: 'family',
    director: 'Mike Rianda',
    cast: [
      { name: 'Abbi Jacobson', knownFor: [{ titleCa: 'Desencantament', titleEs: 'Desencanto', year: 2018 }, { titleCa: 'Lego Ninjago', titleEs: 'Lego Ninjago', year: 2017 }] },
      { name: 'Danny McBride', knownFor: [{ titleCa: 'Tropic Thunder', titleEs: 'Tropic Thunder', year: 2008 }, { titleCa: 'Superfumats', titleEs: 'Superfumados', year: 2008 }] },
      { name: 'Olivia Colman', knownFor: [{ titleCa: 'Wonka', titleEs: 'Wonka', year: 2023 }, { titleCa: 'La favorita', titleEs: 'La favorita', year: 2018 }] }
    ],
    title: { ca: 'Els Mitchell contra les màquines', es: 'Los Mitchell contra las máquinas', original: 'The Mitchells vs. the Machines' },
    taboo: {
      ca: ['Robots', 'Família', 'Cotxe', 'Mòbil', 'Universitat'],
      es: ['Robots', 'Familia', 'Coche', 'Móvil', 'Universidad']
    },
    censoredSynopsis: {
      ca: 'El viatge per carretera d’uns pares estranys per portar la filla a estudiar cinema s’interromp quan una intel·ligència artificial captura tota la humanitat i només ells queden lliures.',
      es: 'El viaje por carretera de unos padres peculiares para llevar a su hija a estudiar cine se interrumpe cuando una inteligencia artificial captura a toda la humanidad y solo ellos quedan libres.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Un gos carlí que fa explotar els escàners perquè no saben si és un gos, un porc o una barra de pa!',
      es: '¡Un perro carlino que hace explotar los escáneres porque no saben si es perro, cerdo o hogaza de pan!'
    },
    iconicHint: {
      ca: 'Un exèrcit de Furbys gegants en un centre comercial i dos autòmats defectuosos molt simpàtics.',
      es: 'Un ejército de Furbys gigantes en un centro comercial y dos autómatas defectuosos muy simpáticos.'
    }
  }
];
