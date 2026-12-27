import { MovieEntry } from '../../types/game';

export const BLOCKBUSTER_MOVIES: MovieEntry[] = [
  {
    id: 'titanic',
    tmdbId: 597,
    year: 1997,
    decade: '1990s',
    runtimeMin: 194,
    genres: ['romance', 'drama'],
    tier: 'blockbuster',
    director: 'James Cameron',
    cast: [
      { name: 'Leonardo DiCaprio', knownFor: [{ titleCa: 'Origen', titleEs: 'Origen', year: 2010 }, { titleCa: 'El llop de Wall Street', titleEs: 'El lobo de Wall Street', year: 2013 }] },
      { name: 'Kate Winslet', knownFor: [{ titleCa: 'Oblida’t de mi!', titleEs: '¡Olvídate de mí!', year: 2004 }, { titleCa: 'El lector', titleEs: 'El lector', year: 2008 }] },
      { name: 'Billy Zane', knownFor: [{ titleCa: 'Calma total', titleEs: 'Calma total', year: 1989 }, { titleCa: 'Retorn al futur', titleEs: 'Regreso al futuro', year: 1985 }] }
    ],
    title: { ca: 'Titanic', es: 'Titanic', original: 'Titanic' },
    taboo: {
      ca: ['Vaixell', 'Iceberg', 'Jack', 'Rose', 'Enfonsar'],
      es: ['Barco', 'Iceberg', 'Jack', 'Rose', 'Hundir']
    },
    censoredSynopsis: {
      ca: 'Un artista sense diners que guanya el bitllet jugant a cartes i una jove aristòcrata s’enamoren a bord del transatlàntic més famós abans del seu tràgic viatge inaugural el 1912.',
      es: 'Un artista sin dinero que gana el billete al póker y una joven aristócrata se enamoran a bordo del transatlántico más famoso antes de su trágico viaje inaugural en 1912.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Soc el rei del món!» / Taral·leja «My Heart Will Go On» de Céline Dion!',
      es: '«¡Soy el rey del mundo!» / ¡Tararea «My Heart Will Go On» de Céline Dion!'
    },
    iconicHint: {
      ca: 'Un diamant blau llançat al mar, una porta de fusta flotant i braços oberts a la proa.',
      es: 'Un diamante azul lanzado al mar, una puerta de madera flotando y brazos abiertos en la proa.'
    }
  },
  {
    id: 'matrix',
    tmdbId: 603,
    year: 1999,
    decade: '1990s',
    runtimeMin: 136,
    genres: ['scifi', 'action'],
    tier: 'blockbuster',
    director: 'Lana & Lilly Wachowski',
    cast: [
      { name: 'Keanu Reeves', knownFor: [{ titleCa: 'John Wick', titleEs: 'John Wick', year: 2014 }, { titleCa: 'Speed', titleEs: 'Speed', year: 1994 }] },
      { name: 'Laurence Fishburne', knownFor: [{ titleCa: 'Apocalypse Now', titleEs: 'Apocalypse Now', year: 1979 }, { titleCa: 'Mystic River', titleEs: 'Mystic River', year: 2003 }] },
      { name: 'Carrie-Anne Moss', knownFor: [{ titleCa: 'Memento', titleEs: 'Memento', year: 2000 }, { titleCa: 'Chocolat', titleEs: 'Chocolat', year: 2000 }] }
    ],
    title: { ca: 'Matrix', es: 'Matrix', original: 'The Matrix' },
    taboo: {
      ca: ['Neo', 'Pastilla', 'Vermella', 'Simulació', 'Màquines'],
      es: ['Neo', 'Pastilla', 'Roja', 'Simulación', 'Máquinas']
    },
    censoredSynopsis: {
      ca: 'Un programador descobreix que el món quotidià és un engany digital creat per intel·ligències artificials per extreure energia humana i s’uneix a uns rebels per alliberar la ment.',
      es: 'Un programador descubre que el mundo cotidiano es un engaño digital creado por inteligencias artificiales para extraer energía humana y se une a unos rebeldes para liberar la mente.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«No hi ha cullera» / «Sé Kung Fu» / Esquivar bales inclinat cap enrere a càmera lenta!',
      es: '«No hay cuchara» / «Sé Kung Fu» / ¡Esquivar balas inclinado hacia atrás a cámara lenta!'
    },
    iconicHint: {
      ca: 'Lletres verdes caient en cascada, abrics negres de cuir i seguir el conill blanc.',
      es: 'Letras verdes cayendo en cascada, abrigos negros de cuero y seguir al conejo blanco.'
    }
  },
  {
    id: 'avatar',
    tmdbId: 19995,
    year: 2009,
    decade: '2000s',
    runtimeMin: 162,
    genres: ['scifi', 'adventure', 'action'],
    tier: 'blockbuster',
    director: 'James Cameron',
    cast: [
      { name: 'Sam Worthington', knownFor: [{ titleCa: 'Fúria de titans', titleEs: 'Furia de titanes', year: 2010 }, { titleCa: 'Fins a l’últim home', titleEs: 'Hasta el último hombre', year: 2016 }] },
      { name: 'Zoe Saldaña', knownFor: [{ titleCa: 'Guardians de la Galàxia', titleEs: 'Guardianes de la Galaxia', year: 2014 }, { titleCa: 'Star Trek', titleEs: 'Star Trek', year: 2009 }] },
      { name: 'Sigourney Weaver', knownFor: [{ titleCa: 'Alien', titleEs: 'Alien', year: 1979 }, { titleCa: 'Els caçafantasmes', titleEs: 'Los cazafantasmas', year: 1984 }] }
    ],
    title: { ca: 'Avatar', es: 'Avatar', original: 'Avatar' },
    taboo: {
      ca: ['Blau', 'Pandora', 'Na’vi', 'Arbre', 'Cua'],
      es: ['Azul', 'Pandora', 'Na’vi', 'Árbol', 'Cola']
    },
    censoredSynopsis: {
      ca: 'Un exmarine paraplègic controla a distància un cos híbrid en una lluna selvàtica bioluminescent per infiltrar-se en una tribu indígena, però acaba defensant-la de l’exèrcit humà.',
      es: 'Un exmarine parapléjico controla a distancia un cuerpo híbrido en una luna selvática bioluminiscente para infiltrarse en una tribu indígena, pero acaba defendiéndola del ejército humano.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Et veig» (fent el gest del front cap endavant) i muntanyes flotants en 3D.',
      es: '«Te veo» (haciendo el gesto de la frente hacia delante) y montañas flotantes en 3D.'
    },
    iconicHint: {
      ca: 'Connectar la trena dels cabells amb criatures voladores i un mineral molt car anomenat Unobtainium.',
      es: 'Conectar la trenza del pelo con criaturas voladoras y un mineral rarísimo llamado Unobtainium.'
    }
  },
  {
    id: 'gladiator',
    tmdbId: 98,
    year: 2000,
    decade: '2000s',
    runtimeMin: 155,
    genres: ['action', 'drama', 'adventure'],
    tier: 'blockbuster',
    director: 'Ridley Scott',
    cast: [
      { name: 'Russell Crowe', knownFor: [{ titleCa: 'Una ment meravellosa', titleEs: 'Una mente maravillosa', year: 2001 }, { titleCa: 'Master and Commander', titleEs: 'Master and Commander', year: 2003 }] },
      { name: 'Joaquin Phoenix', knownFor: [{ titleCa: 'Joker', titleEs: 'Joker', year: 2019 }, { titleCa: 'Her', titleEs: 'Her', year: 2013 }] },
      { name: 'Connie Nielsen', knownFor: [{ titleCa: 'Wonder Woman', titleEs: 'Wonder Woman', year: 2017 }, { titleCa: 'Pactar amb el diable', titleEs: 'Pactar con el diablo', year: 1997 }] }
    ],
    title: { ca: 'Gladiator', es: 'Gladiator', original: 'Gladiator' },
    taboo: {
      ca: ['Roma', 'Coliseu', 'Màxim', 'Emperador', 'Espasa'],
      es: ['Roma', 'Coliseo', 'Máximo', 'Emperador', 'Espada']
    },
    censoredSynopsis: {
      ca: 'Un general hispà traït pel fill gelós de l’emperador perd la seva família, és venut com a esclau lluitador i torna a la capital per venjar-se a l’arena davant de milers d’espectadors.',
      es: 'Un general hispano traicionado por el hijo celoso del emperador pierde a su familia, es vendido como esclavo luchador y regresa a la capital para vengarse en la arena.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Em dic Màxim Dècim Meridi... i tindré la meva venjança en aquesta vida o en l’altra!»',
      es: '«Me llamo Máximo Décimo Meridio... ¡y alcanzaré mi venganza en esta vida o en la otra!»'
    },
    iconicHint: {
      ca: 'Una mà acariciant espigues de blat daurades i un polze cap amunt o cap avall.',
      es: 'Una mano acariciando espigas de trigo doradas y un pulgar arriba o abajo.'
    }
  },
  {
    id: 'dark-knight',
    tmdbId: 155,
    year: 2008,
    decade: '2000s',
    runtimeMin: 152,
    genres: ['action', 'thriller', 'drama'],
    tier: 'blockbuster',
    director: 'Christopher Nolan',
    cast: [
      { name: 'Christian Bale', knownFor: [{ titleCa: 'American Psycho', titleEs: 'American Psycho', year: 2000 }, { titleCa: 'El truc final', titleEs: 'El truco final', year: 2006 }] },
      { name: 'Heath Ledger', knownFor: [{ titleCa: 'Brokeback Mountain', titleEs: 'Brokeback Mountain', year: 2005 }, { titleCa: '10 raons per odiar-te', titleEs: '10 razones para odiarte', year: 1999 }] },
      { name: 'Aaron Eckhart', knownFor: [{ titleCa: 'Gràcies per fumar', titleEs: 'Gracias por fumar', year: 2005 }, { titleCa: 'Erin Brockovich', titleEs: 'Erin Brockovich', year: 2000 }] }
    ],
    title: { ca: 'El cavaller fosc', es: 'El caballero oscuro', original: 'The Dark Knight', aliases: ['Batman: El caballero oscuro'] },
    taboo: {
      ca: ['Batman', 'Joker', 'Gotham', 'Ratpenat', 'Moneda'],
      es: ['Batman', 'Joker', 'Gotham', 'Murciélago', 'Moneda']
    },
    censoredSynopsis: {
      ca: 'Un vigilant emmascarat, un tinent de policia i un fiscal idealista s’enfronten a un criminal anàrquic amb la cara pintada que vol demostrar que qualsevol ciutadà bo pot caure en la bogeria.',
      es: 'Un vigilante enmascarado, un teniente de policía y un fiscal idealista se enfrentan a un criminal anárquico con la cara pintada que quiere demostrar que cualquiera puede enloquecer.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Why so serious? / Per què tan seriós?» / «Vull fer un truc de màgia amb un llapis»',
      es: '«¿Por qué tan serio?» / «Voy a hacer desaparecer este lápiz»'
    },
    iconicHint: {
      ca: 'Dos ferris amb detonadors, un hospital que explota vestit d’infermera i una moneda cremada per una cara.',
      es: 'Dos ferris con detonadores, un hospital que explota vestido de enfermera y una moneda quemada.'
    }
  },
  {
    id: 'inception',
    tmdbId: 27205,
    year: 2010,
    decade: '2010s',
    runtimeMin: 148,
    genres: ['scifi', 'action', 'thriller'],
    tier: 'blockbuster',
    director: 'Christopher Nolan',
    cast: [
      { name: 'Leonardo DiCaprio', knownFor: [{ titleCa: 'Titanic', titleEs: 'Titanic', year: 1997 }, { titleCa: 'Shutter Island', titleEs: 'Shutter Island', year: 2010 }] },
      { name: 'Joseph Gordon-Levitt', knownFor: [{ titleCa: '500 dies junts', titleEs: '500 días juntos', year: 2009 }, { titleCa: 'Looper', titleEs: 'Looper', year: 2012 }] },
      { name: 'Marion Cotillard', knownFor: [{ titleCa: 'La vida en rosa', titleEs: 'La vida en rosa', year: 2007 }, { titleCa: 'Aliats', titleEs: 'Aliados', year: 2016 }] }
    ],
    title: { ca: 'Origen', es: 'Origen', original: 'Inception' },
    taboo: {
      ca: ['Somnis', 'Baldufa', 'Subconscient', 'Idea', 'Despertar'],
      es: ['Sueños', 'Peonza', 'Subconsciente', 'Idea', 'Despertar']
    },
    censoredSynopsis: {
      ca: 'Un lladre especialitzat en entrar a la ment de la gent mentre dorm accepta una missió inversa impossible: implantar un pensament en un hereu empresarial travessant tres nivells onírics.',
      es: 'Un ladrón especializado en entrar en la mente dormida acepta una misión inversa imposible: implantar un pensamiento en un heredero empresarial atravesando tres niveles oníricos.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'El so greu de trompetes «BRAAAAAM!» de Hans Zimmer i la cançó «Non, je ne regrette rien».',
      es: 'El sonido grave de trompetas «¡BRAAAAAM!» de Hans Zimmer y la canción «Non, je ne regrette rien».'
    },
    iconicHint: {
      ca: 'Una ciutat de París que es plega pel mig, un passadís d’hotel sense gravetat i una peça metàl·lica que gira al final.',
      es: 'París doblándose por la mitad, un pasillo de hotel sin gravedad y una pieza metálica girando al final.'
    }
  },
  {
    id: 'interstellar',
    tmdbId: 157336,
    year: 2014,
    decade: '2010s',
    runtimeMin: 169,
    genres: ['scifi', 'drama', 'adventure'],
    tier: 'blockbuster',
    director: 'Christopher Nolan',
    cast: [
      { name: 'Matthew McConaughey', knownFor: [{ titleCa: 'Dallas Buyers Club', titleEs: 'Dallas Buyers Club', year: 2013 }, { titleCa: 'El llop de Wall Street', titleEs: 'El lobo de Wall Street', year: 2013 }] },
      { name: 'Anne Hathaway', knownFor: [{ titleCa: 'El diable vesteix de Prada', titleEs: 'El diablo viste de Prada', year: 2006 }, { titleCa: 'Els miserables', titleEs: 'Los miserables', year: 2012 }] },
      { name: 'Jessica Chastain', knownFor: [{ titleCa: 'Mart (The Martian)', titleEs: 'Marte (The Martian)', year: 2015 }, { titleCa: 'La nit més fosca', titleEs: 'La noche más oscura', year: 2012 }] }
    ],
    title: { ca: 'Interstellar', es: 'Interstellar', original: 'Interstellar' },
    taboo: {
      ca: ['Espai', 'Forat negre', 'Temps', 'Filla', 'Rellotge'],
      es: ['Espacio', 'Agujero negro', 'Tiempo', 'Hija', 'Reloj']
    },
    censoredSynopsis: {
      ca: 'Quan la Terra es queda sense collites per tempestes de pols, un antic pilot deixa els seus fills per travessar un forat de cuc a prop de Saturn a la recerca d’un nou planeta habitable.',
      es: 'Cuando la Tierra se queda sin cosechas por tormentas de polvo, un antiguo piloto deja a sus hijos para cruzar un agujero de gusano cerca de Saturno buscando un nuevo hogar.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Orgue de tub hipnòtic de Hans Zimmer / «Aquí una hora equival a set anys a la Terra!»',
      es: 'Órgano de tubos hipnótico de Hans Zimmer / «¡Aquí una hora equivale a siete años en la Tierra!»'
    },
    iconicHint: {
      ca: 'Un planeta cobert d’onades gegants, una prestatgeria amb missatges en Morse i un robot rectangular anomenat TARS.',
      es: 'Un planeta cubierto de olas gigantes, una estantería con mensajes en Morse y un robot rectangular llamado TARS.'
    }
  },
  {
    id: 'forrest-gump',
    tmdbId: 13,
    year: 1994,
    decade: '1990s',
    runtimeMin: 142,
    genres: ['drama', 'comedy', 'romance'],
    tier: 'blockbuster',
    director: 'Robert Zemeckis',
    cast: [
      { name: 'Tom Hanks', knownFor: [{ titleCa: 'Nàufrag', titleEs: 'Náufrago', year: 2000 }, { titleCa: 'Salvar el soldat Ryan', titleEs: 'Salvar al soldado Ryan', year: 1998 }] },
      { name: 'Robin Wright', knownFor: [{ titleCa: 'La princesa promesa', titleEs: 'La princesa prometida', year: 1987 }, { titleCa: 'Blade Runner 2049', titleEs: 'Blade Runner 2049', year: 2017 }] },
      { name: 'Gary Sinise', knownFor: [{ titleCa: 'Apol·lo 13', titleEs: 'Apolo 13', year: 1995 }, { titleCa: 'La milla verda', titleEs: 'La milla verde', year: 1999 }] }
    ],
    title: { ca: 'Forrest Gump', es: 'Forrest Gump', original: 'Forrest Gump' },
    taboo: {
      ca: ['Córrer', 'Bombons', 'Banc', 'Jenny', 'Gambes'],
      es: ['Correr', 'Bombones', 'Banco', 'Jenny', 'Gambas']
    },
    censoredSynopsis: {
      ca: 'Assegut esperant l’autobús, un home bondadós d’Alabama explica la seva increïble vida travessant moments clau del segle XX: ping-pong, Vietnam, pesca i una cursa per tot el país.',
      es: 'Sentado esperando el autobús, un hombre bondadoso de Alabama cuenta su increíble vida cruzando momentos clave del siglo XX: ping-pong, Vietnam, pesca y una carrera por todo el país.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«La vida és com una caixa de [████], mai no saps què et tocarà!» / «Corre, [████], corre!»',
      es: '«¡La vida es como una caja de [████], nunca sabes qué te va a tocar!» / «¡Corre, [████], corre!»'
    },
    iconicHint: {
      ca: 'Una ploma blanca flotant pel cel i inventar el somriure groc eixugant-se la cara amb una samarreta.',
      es: 'Una pluma blanca flotando por el cielo e inventar la carita sonriente secándose con una camiseta.'
    }
  },
  {
    id: 'pulp-fiction',
    tmdbId: 680,
    year: 1994,
    decade: '1990s',
    runtimeMin: 154,
    genres: ['thriller', 'comedy', 'drama'],
    tier: 'blockbuster',
    director: 'Quentin Tarantino',
    cast: [
      { name: 'John Travolta', knownFor: [{ titleCa: 'Grease', titleEs: 'Grease', year: 1978 }, { titleCa: 'Febre del dissabte nit', titleEs: 'Fiebre del sábado noche', year: 1977 }] },
      { name: 'Samuel L. Jackson', knownFor: [{ titleCa: 'Django desencadenat', titleEs: 'Django desencadenado', year: 2012 }, { titleCa: 'Els Venjadors', titleEs: 'Los Vengadores', year: 2012 }] },
      { name: 'Uma Thurman', knownFor: [{ titleCa: 'Kill Bill', titleEs: 'Kill Bill', year: 2003 }, { titleCa: 'Gattaca', titleEs: 'Gattaca', year: 1997 }] }
    ],
    title: { ca: 'Pulp Fiction', es: 'Pulp Fiction', original: 'Pulp Fiction' },
    taboo: {
      ca: ['Maletí', 'Ball', 'Tarantino', 'Hamburguesa', 'Adrenalina'],
      es: ['Maletín', 'Baile', 'Tarantino', 'Hamburguesa', 'Adrenalina']
    },
    censoredSynopsis: {
      ca: 'Històries entrellaçades sense ordre cronològic a Los Angeles: dos sicaris xerraires, la dona d’un gàngster en un concurs de twist, un boxejador que no vol perdre i un rellotge d’or.',
      es: 'Historias entrelazadas sin orden cronológico en Los Ángeles: dos sicarios parlanchines, la mujer de un gánster en un concurso de twist, un boxeador que no se deja ganar y un reloj de oro.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'El ball descalç amb els dos dits davant els ulls / Guitarra surf «Misirlou»!',
      es: 'El baile descalzo pasando dos dedos frente a los ojos / ¡Guitarra surf «Misirlou»!'
    },
    iconicHint: {
      ca: 'Un maletí que brilla daurat en obrir-lo, una xeringa al pit i el «Royale amb formatge».',
      es: 'Un maletín que brilla dorado al abrirlo, una jeringuilla al pecho y el «Royale con queso».'
    }
  },
  {
    id: 'lotr-fellowship',
    tmdbId: 120,
    year: 2001,
    decade: '2000s',
    runtimeMin: 178,
    genres: ['fantasy', 'adventure', 'action'],
    tier: 'blockbuster',
    director: 'Peter Jackson',
    cast: [
      { name: 'Elijah Wood', knownFor: [{ titleCa: 'Oblida’t de mi!', titleEs: '¡Olvídate de mí!', year: 2004 }, { titleCa: 'Sin City', titleEs: 'Sin City', year: 2005 }] },
      { name: 'Ian McKellen', knownFor: [{ titleCa: 'X-Men', titleEs: 'X-Men', year: 2000 }, { titleCa: 'El codi Da Vinci', titleEs: 'El código Da Vinci', year: 2006 }] },
      { name: 'Viggo Mortensen', knownFor: [{ titleCa: 'Green Book', titleEs: 'Green Book', year: 2018 }, { titleCa: 'Una història de violència', titleEs: 'Una historia de violencia', year: 2005 }] }
    ],
    title: { ca: 'El Senyor dels Anells: La Germandat de l’Anell', es: 'El Señor de los Anillos: La Comunidad del Anillo', original: 'The Lord of the Rings: The Fellowship of the Ring', aliases: ['El Senyor dels Anells', 'El Señor de los Anillos'] },
    taboo: {
      ca: ['Frodo', 'Anell', 'Hobbit', 'Gandalf', 'Mordor'],
      es: ['Frodo', 'Anillo', 'Hobbit', 'Gandalf', 'Mordor']
    },
    censoredSynopsis: {
      ca: 'Un jove de peus peluts hereta una joia maleïda que fa invisible qui la porta i inicia una expedició amb un mag, elfs, un nan i guerrers per destruir-la en un volcà.',
      es: 'Un joven de pies peludos hereda una joya maldita que hace invisible a quien la lleva e inicia una expedición con un mago, elfos, un enano y guerreros para destruirla en un volcán.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«No passaràs!!» (picant amb el bastó al pont) / «El meu tresor...»',
      es: '«¡No puedes pasar!!» (golpeando el puente con la vara) / «Mi tesoro...»'
    },
    iconicHint: {
      ca: 'Cases amb portes rodones verdes a la Comarca, un segon esmorzar i nou companys de viatge.',
      es: 'Casas con puertas redondas verdes en la Comarca, el segundo desayuno y nueve compañeros.'
    }
  },
  {
    id: 'terminator-2',
    tmdbId: 280,
    year: 1991,
    decade: '1990s',
    runtimeMin: 137,
    genres: ['scifi', 'action', 'thriller'],
    tier: 'blockbuster',
    director: 'James Cameron',
    cast: [
      { name: 'Arnold Schwarzenegger', knownFor: [{ titleCa: 'Depredador', titleEs: 'Depredador', year: 1987 }, { titleCa: 'Desafiament total', titleEs: 'Desafío total', year: 1990 }] },
      { name: 'Linda Hamilton', knownFor: [{ titleCa: 'Un poble anomenat Dante’s Peak', titleEs: 'Un pueblo llamado Dante’s Peak', year: 1997 }, { titleCa: 'Terminator', titleEs: 'Terminator', year: 1984 }] },
      { name: 'Edward Furlong', knownFor: [{ titleCa: 'American History X', titleEs: 'American History X', year: 1998 }, { titleCa: 'Detroit Rock City', titleEs: 'Cero en conducta', year: 1999 }] }
    ],
    title: { ca: 'Terminator 2: El judici final', es: 'Terminator 2: El juicio final', original: 'Terminator 2: Judgment Day', aliases: ['Terminator 2'] },
    taboo: {
      ca: ['Robot', 'Ciborg', 'Futur', 'Metall líquid', 'Schwarzenegger'],
      es: ['Robot', 'Ciborg', 'Futuro', 'Metal líquido', 'Schwarzenegger']
    },
    censoredSynopsis: {
      ca: 'Un androide reprogramat viatja des del 2029 per protegir un adolescent destinat a liderar la resistència humana contra un assassí polimimètic gairebé indestructible vestit de policia.',
      es: 'Un androide reprogramado viaja desde 2029 para proteger a un adolescente destinado a liderar la resistencia humana frente a un asesino polimimético casi indestructible vestido de policía.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Sayonara, baby!» / «Hasta la vista, baby!» / El ritme metàl·lic «tan-tan tan tan-tan»!',
      es: '«¡Sayonara, baby!» / «¡Hasta la vista, baby!» / ¡El ritmo metálico «tan-tan tan tan-tan»!'
    },
    iconicHint: {
      ca: 'Un polze amunt enfonsant-se en acer fos, una moto Harley-Davidson i una caixa de roses amb una escopeta.',
      es: 'Un pulgar arriba hundiéndose en acero fundido, una moto Harley-Davidson y una caja de rosas.'
    }
  },
  {
    id: 'die-hard',
    tmdbId: 562,
    year: 1988,
    decade: '1980s',
    runtimeMin: 132,
    genres: ['action', 'thriller'],
    tier: 'blockbuster',
    director: 'John McTiernan',
    cast: [
      { name: 'Bruce Willis', knownFor: [{ titleCa: 'El sisè sentit', titleEs: 'El sexto sentido', year: 1999 }, { titleCa: 'El cinquè element', titleEs: 'El quinto elemento', year: 1997 }] },
      { name: 'Alan Rickman', knownFor: [{ titleCa: 'Harry Potter i la pedra filosofal', titleEs: 'Harry Potter y la piedra filosofal', year: 2001 }, { titleCa: 'Love Actually', titleEs: 'Love Actually', year: 2003 }] },
      { name: 'Bonnie Bedelia', knownFor: [{ titleCa: 'Presumpte innocent', titleEs: 'Presunto inocente', year: 1990 }, { titleCa: 'La botiga', titleEs: 'La tienda', year: 1993 }] }
    ],
    title: { ca: 'La jungla de cristall', es: 'Jungla de cristal', original: 'Die Hard', aliases: ['Duro de matar'] },
    taboo: {
      ca: ['Gratacel', 'Nadal', 'Descalç', 'Bruce Willis', 'Terroristes'],
      es: ['Rascacielos', 'Navidad', 'Descalzo', 'Bruce Willis', 'Terroristas']
    },
    censoredSynopsis: {
      ca: 'Un policia de Nova York visita la seva dona a la festa d’empresa de la nit de Nadal a Los Angeles, però una banda europea segresta l’edifici Nakatomi i ell lluita sol pels conductes d’aire.',
      es: 'Un policía de Nueva York visita a su mujer en la fiesta de Nochebuena en Los Ángeles, pero una banda europea toma el edificio Nakatomi y él lucha solo por los conductos de ventilación.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Yippee-ki-yay!» / «Ara tinc una metralladora. Ho-ho-ho.»',
      es: '«¡Yippee-ki-yay!» / «Ahora tengo una ametralladora. Ho-ho-ho.»'
    },
    iconicHint: {
      ca: 'Caminar sobre vidres trencats amb samarreta de tirants blanca i llançar-se amb una mànega d’incendis.',
      es: 'Caminar sobre cristales rotos con camiseta de tirantes y saltar atado a una manguera.'
    }
  },
  {
    id: 'alien',
    tmdbId: 348,
    year: 1979,
    decade: 'pre80s',
    runtimeMin: 117,
    genres: ['scifi', 'thriller'],
    tier: 'blockbuster',
    director: 'Ridley Scott',
    cast: [
      { name: 'Sigourney Weaver', knownFor: [{ titleCa: 'Avatar', titleEs: 'Avatar', year: 2009 }, { titleCa: 'Goril·les en la boira', titleEs: 'Gorilas en la niebla', year: 1988 }] },
      { name: 'Tom Skerritt', knownFor: [{ titleCa: 'Top Gun', titleEs: 'Top Gun', year: 1986 }, { titleCa: 'Contact', titleEs: 'Contact', year: 1997 }] },
      { name: 'John Hurt', knownFor: [{ titleCa: 'L’home elefant', titleEs: 'El hombre elefante', year: 1980 }, { titleCa: 'V de Vendetta', titleEs: 'V de Vendetta', year: 2005 }] }
    ],
    title: { ca: 'Alien, el vuitè passatger', es: 'Alien, el octavo pasajero', original: 'Alien', aliases: ['Alien'] },
    taboo: {
      ca: ['Nau', 'Ripley', 'Monstre', 'Espai', 'Àcid'],
      es: ['Nave', 'Ripley', 'Monstruo', 'Espacio', 'Ácido']
    },
    censoredSynopsis: {
      ca: 'La tripulació d’un carguer espacial comercial respon un senyal d’auxili en un planeta remot i embarca sense voler un depredador perfecte que els caça un per un pels passadissos.',
      es: 'La tripulación de un carguero espacial comercial responde una señal de auxilio en un planeta remoto y embarca sin querer a un depredador perfecto que los caza uno por uno.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«A l’espai, ningú no pot sentir els teus crits.»',
      es: '«En el espacio, nadie puede oír tus gritos.»'
    },
    iconicHint: {
      ca: 'Una criatura que surt del pit durant el sopar, un gat taronja anomenat Jonesy i sang que fon el metall.',
      es: 'Una criatura que brota del pecho durante la cena, un gato naranja llamado Jonesy y sangre ácida.'
    }
  },
  {
    id: 'rocky',
    tmdbId: 1366,
    year: 1976,
    decade: 'pre80s',
    runtimeMin: 120,
    genres: ['drama', 'action'],
    tier: 'blockbuster',
    director: 'John G. Avildsen',
    cast: [
      { name: 'Sylvester Stallone', knownFor: [{ titleCa: 'Acorralat (Rambo)', titleEs: 'Acorralado (Rambo)', year: 1982 }, { titleCa: 'Creed', titleEs: 'Creed', year: 2015 }] },
      { name: 'Talia Shire', knownFor: [{ titleCa: 'El Padrí', titleEs: 'El Padrino', year: 1972 }, { titleCa: 'El Padrí II', titleEs: 'El Padrino II', year: 1974 }] },
      { name: 'Carl Weathers', knownFor: [{ titleCa: 'Depredador', titleEs: 'Depredador', year: 1987 }, { titleCa: 'Happy Gilmore', titleEs: 'Terminagolf', year: 1996 }] }
    ],
    title: { ca: 'Rocky', es: 'Rocky', original: 'Rocky' },
    taboo: {
      ca: ['Boxa', 'Escales', 'Stallone', 'Filadèlfia', 'Adrian'],
      es: ['Boxeo', 'Escaleras', 'Stallone', 'Filadelfia', 'Adrian']
    },
    censoredSynopsis: {
      ca: 'Un esportista de barri desconegut rep l’oportunitat única de lluitar pel títol mundial dels pesos pesants contra el campió Apollo Creed i entrena colpejant carn congelada.',
      es: 'Un deportista de barrio desconocido recibe la oportunidad única de pelear por el título mundial de los pesos pesados contra Apollo Creed y entrena golpeando carne congelada.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja «Gonna Fly Now» pujant unes escales amb xandall gris i aixecant els punys! / «Adriiaaan!»',
      es: '¡Tararea «Gonna Fly Now» subiendo unas escaleras con chándal gris y levantando los puños! / «¡Adriiaaan!»'
    },
    iconicHint: {
      ca: 'Beure cinc ous crus de matinada i dues tortugues mascotes anomenades Cuff i Link.',
      es: 'Beber cinco huevos crudos de madrugada y dos tortugas mascotas llamadas Cuff y Link.'
    }
  },
  {
    id: 'top-gun',
    tmdbId: 744,
    year: 1986,
    decade: '1980s',
    runtimeMin: 110,
    genres: ['action', 'drama', 'romance'],
    tier: 'blockbuster',
    director: 'Tony Scott',
    cast: [
      { name: 'Tom Cruise', knownFor: [{ titleCa: 'Missió: Impossible', titleEs: 'Misión: Imposible', year: 1996 }, { titleCa: 'Jerry Maguire', titleEs: 'Jerry Maguire', year: 1996 }] },
      { name: 'Kelly McGillis', knownFor: [{ titleCa: 'Únic testimoni', titleEs: 'Único testigo', year: 1985 }, { titleCa: 'Acusats', titleEs: 'Acusados', year: 1988 }] },
      { name: 'Val Kilmer', knownFor: [{ titleCa: 'Heat', titleEs: 'Heat', year: 1995 }, { titleCa: 'Willow', titleEs: 'Willow', year: 1988 }] }
    ],
    title: { ca: 'Top Gun', es: 'Top Gun', original: 'Top Gun' },
    taboo: {
      ca: ['Avions', 'Pilots', 'Maverick', 'Tom Cruise', 'Ulleres'],
      es: ['Aviones', 'Pilotos', 'Maverick', 'Tom Cruise', 'Gafas']
    },
    censoredSynopsis: {
      ca: 'Un aviador naval temerari i el seu copilot entren a l’acadèmia d’elit de combat aeri de Califòrnia, on competeixen amb Iceman i s’enamora d’una instructora.',
      es: 'Un aviador naval temerario y su copiloto entran en la academia de élite de combate aéreo de California, donde compiten con Iceman y se enamora de una instructora.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Take My Breath Away» o «Danger Zone»! / «Sento la necessitat... de velocitat!»',
      es: '«Take My Breath Away» o «Danger Zone»! / «¡Siento la necesidad... de velocidad!»'
    },
    iconicHint: {
      ca: 'Un partit de voleibol platja en texans, una moto Kawasaki al costat de la pista i una caçadora amb pegats.',
      es: 'Un partido de vóley playa en vaqueros, una moto Kawasaki junto a la pista y una cazadora con parches.'
    }
  },
  {
    id: 'dirty-dancing',
    tmdbId: 88,
    year: 1987,
    decade: '1980s',
    runtimeMin: 100,
    genres: ['romance', 'musical', 'drama'],
    tier: 'blockbuster',
    director: 'Emile Ardolino',
    cast: [
      { name: 'Patrick Swayze', knownFor: [{ titleCa: 'Ghost', titleEs: 'Ghost', year: 1990 }, { titleCa: 'Li diuen Bodhi', titleEs: 'Le llaman Bodhi', year: 1991 }] },
      { name: 'Jennifer Grey', knownFor: [{ titleCa: 'Tot en un dia', titleEs: 'Todo en un día', year: 1986 }, { titleCa: 'Un dolor real', titleEs: 'A Real Pain', year: 2024 }] },
      { name: 'Jerry Orbach', knownFor: [{ titleCa: 'La Bella i la Bèstia', titleEs: 'La Bella y la Bestia', year: 1991 }, { titleCa: 'Delictes i faltes', titleEs: 'Delitos y faltas', year: 1989 }] }
    ],
    title: { ca: 'Dirty Dancing', es: 'Dirty Dancing', original: 'Dirty Dancing' },
    taboo: {
      ca: ['Ballar', 'Baby', 'Estiu', 'Salt', 'Síndria'],
      es: ['Bailar', 'Baby', 'Verano', 'Salto', 'Sandía']
    },
    censoredSynopsis: {
      ca: 'Durant unes vacances familiars en un complex turístic el 1963, una noia de bona família substitueix la companya del professor de dansa de l’hotel i assaja una coreografia final prohibida.',
      es: 'Durante unas vacaciones familiares en un complejo turístico en 1963, una chica de buena familia sustituye a la pareja del profesor de danza del hotel y ensaya una coreografía final.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Ningú no arracona la [████]!» / «(I’ve Had) The Time of My Life»',
      es: '«¡Nadie deja a [████] en un rincón!» / «(I’ve Had) The Time of My Life»'
    },
    iconicHint: {
      ca: 'Assajar un aixecament en braços dins d’un llac i entrar a una festa portant una fruita gegant.',
      es: 'Ensayar un levantamiento en brazos dentro de un lago y entrar a una fiesta cargando una fruta gigante.'
    }
  },
  {
    id: 'pretty-woman',
    tmdbId: 114,
    year: 1990,
    decade: '1990s',
    runtimeMin: 119,
    genres: ['romance', 'comedy'],
    tier: 'blockbuster',
    director: 'Garry Marshall',
    cast: [
      { name: 'Julia Roberts', knownFor: [{ titleCa: 'Notting Hill', titleEs: 'Notting Hill', year: 1999 }, { titleCa: 'Erin Brockovich', titleEs: 'Erin Brockovich', year: 2000 }] },
      { name: 'Richard Gere', knownFor: [{ titleCa: 'Oficial i cavaller', titleEs: 'Oficial y caballero', year: 1982 }, { titleCa: 'Chicago', titleEs: 'Chicago', year: 2002 }] },
      { name: 'Héctor Elizondo', knownFor: [{ titleCa: 'Princesa per sorpresa', titleEs: 'Princesa por sorpresa', year: 2001 }, { titleCa: 'Núvia a la fuga', titleEs: 'Novia a la fuga', year: 1999 }] }
    ],
    title: { ca: 'Pretty Woman', es: 'Pretty Woman', original: 'Pretty Woman' },
    taboo: {
      ca: ['Julia Roberts', 'Milionari', 'Vestit', 'Botigues', 'Rodeo Drive'],
      es: ['Julia Roberts', 'Millonario', 'Vestido', 'Tiendas', 'Rodeo Drive']
    },
    censoredSynopsis: {
      ca: 'Un home de negocis fred perdut a Hollywood contracta una noia espontània perquè l’acompanyi durant una setmana a sopars i actes d’alta societat, però la relació deixa de ser un tracte.',
      es: 'Un hombre de negocios frío perdido en Hollywood contrata a una chica espontánea para que lo acompañe una semana a cenas y actos de alta sociedad, pero el trato se vuelve amor.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Error gros, molt gros!» / Cançó de Roy Orbison i pujar per l’escala d’incendis amb un ram de roses.',
      es: '«¡Error grave, muy grave!» / Canción de Roy Orbison y subir por la escalera de incendios con rosas.'
    },
    iconicHint: {
      ca: 'Un caragol que surt volant en un restaurant de luxe i tancar de broma la caixa d’un collaret de robins.',
      es: 'Un caracol que sale volando en un restaurante de lujo y cerrar en broma la caja de un collar de rubíes.'
    }
  },
  {
    id: 'sixth-sense',
    tmdbId: 745,
    year: 1999,
    decade: '1990s',
    runtimeMin: 107,
    genres: ['thriller', 'drama'],
    tier: 'blockbuster',
    director: 'M. Night Shyamalan',
    cast: [
      { name: 'Bruce Willis', knownFor: [{ titleCa: 'La jungla de cristall', titleEs: 'Jungla de cristal', year: 1988 }, { titleCa: 'Pulp Fiction', titleEs: 'Pulp Fiction', year: 1994 }] },
      { name: 'Haley Joel Osment', knownFor: [{ titleCa: 'A.I. Intel·ligència Artificial', titleEs: 'A.I. Inteligencia Artificial', year: 2001 }, { titleCa: 'Cadena de favors', titleEs: 'Cadena de favores', year: 2000 }] },
      { name: 'Toni Collette', knownFor: [{ titleCa: 'Petita Miss Sunshine', titleEs: 'Pequeña Miss Sunshine', year: 2006 }, { titleCa: 'Hereditary', titleEs: 'Hereditary', year: 2018 }] }
    ],
    title: { ca: 'El sisè sentit', es: 'El sexto sentido', original: 'The Sixth Sense' },
    taboo: {
      ca: ['Morts', 'Fantasmes', 'Psicòleg', 'Nen', 'Final'],
      es: ['Muertos', 'Fantasmas', 'Psicólogo', 'Niño', 'Final']
    },
    censoredSynopsis: {
      ca: 'Un terapeuta infantil tracta d’ajudar un noi solitari i terroritzat que guarda un secret sobrenatural, fins a descobrir en el gir més famós dels 90 una veritat sobre ell mateix.',
      es: 'Un terapeuta infantil trata de ayudar a un chico solitario y aterrado que guarda un secreto sobrenatural, hasta descubrir en el giro más famoso de los 90 una verdad sobre sí mismo.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«De vegades veig gent [████]...» (en veu molt baixa i tremolosa)',
      es: '«En ocasiones veo [████]...» (en voz muy baja y temblorosa)'
    },
    iconicHint: {
      ca: 'Un pom de porta vermell que mai s’obre, alè glaçat a l’habitació i un anell de casat que rodola pel terra.',
      es: 'Un pomo de puerta rojo que no abre, aliento helado en el cuarto y una alianza rodando por el suelo.'
    }
  },
  {
    id: 'se7en',
    tmdbId: 807,
    year: 1995,
    decade: '1990s',
    runtimeMin: 127,
    genres: ['thriller', 'drama'],
    tier: 'blockbuster',
    director: 'David Fincher',
    cast: [
      { name: 'Brad Pitt', knownFor: [{ titleCa: 'El club de la lluita', titleEs: 'El club de la lucha', year: 1999 }, { titleCa: 'Ocean’s Eleven', titleEs: 'Ocean’s Eleven', year: 2001 }] },
      { name: 'Morgan Freeman', knownFor: [{ titleCa: 'Cadena perpètua', titleEs: 'Cadena perpetua', year: 1994 }, { titleCa: 'Million Dollar Baby', titleEs: 'Million Dollar Baby', year: 2004 }] },
      { name: 'Gwyneth Paltrow', knownFor: [{ titleCa: 'Shakespeare in Love', titleEs: 'Shakespeare enamorado', year: 1998 }, { titleCa: 'Iron Man', titleEs: 'Iron Man', year: 2008 }] }
    ],
    title: { ca: 'Seven', es: 'Seven', original: 'Se7en', aliases: ['Se7en'] },
    taboo: {
      ca: ['Pecats', 'Capsa', 'Detectius', 'Pluja', 'Assassí'],
      es: ['Pecados', 'Caja', 'Detectives', 'Lluvia', 'Asesino']
    },
    censoredSynopsis: {
      ca: 'En una ciutat fosca on no para de ploure, un inspector a punt de jubilar-se i el seu relleu impulsiu persegueixen un criminal meticulós que s’inspira en la Divina Comèdia.',
      es: 'En una ciudad oscura donde no para de llover, un inspector a punto de jubilarse y su relevo impulsivo persiguen a un criminal meticuloso inspirado en los pecados capitales.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Què hi ha dins la caixa?! Què hi ha dins la caixa?!»',
      es: '«¡¿Qué hay en la caja?! ¡¿Qué hay en la caja?!»'
    },
    iconicHint: {
      ca: 'Una furgoneta de repartiment al mig del desert sota torres elèctriques i centenars de llibretes escrites a mà.',
      es: 'Una furgoneta de reparto en mitad del desierto bajo torres eléctricas y cientos de libretas escritas a mano.'
    }
  },
  {
    id: 'fight-club',
    tmdbId: 550,
    year: 1999,
    decade: '1990s',
    runtimeMin: 139,
    genres: ['drama', 'thriller'],
    tier: 'blockbuster',
    director: 'David Fincher',
    cast: [
      { name: 'Edward Norton', knownFor: [{ titleCa: 'American History X', titleEs: 'American History X', year: 1998 }, { titleCa: 'Birdman', titleEs: 'Birdman', year: 2014 }] },
      { name: 'Brad Pitt', knownFor: [{ titleCa: 'Seven', titleEs: 'Seven', year: 1995 }, { titleCa: 'Maleïts malparits', titleEs: 'Malditos bastardos', year: 2009 }] },
      { name: 'Helena Bonham Carter', knownFor: [{ titleCa: 'Charlie i la fàbrica de xocolata', titleEs: 'Charlie y la fábrica de chocolate', year: 2005 }, { titleCa: 'Harry Potter', titleEs: 'Harry Potter', year: 2007 }] }
    ],
    title: { ca: 'El club de la lluita', es: 'El club de la lucha', original: 'Fight Club' },
    taboo: {
      ca: ['Sabó', 'Brad Pitt', 'Baralles', 'Regla', 'Tyler'],
      es: ['Jabón', 'Brad Pitt', 'Peleas', 'Regla', 'Tyler']
    },
    censoredSynopsis: {
      ca: 'Un oficinista amb insomni crònic coneix un carismàtic venedor en un avió i funden una societat secreta clandestina en un soterrani que acaba derivant en un pla antisistema.',
      es: 'Un oficinista con insomnio crónico conoce a un carismático vendedor en un avión y fundan una sociedad secreta clandestina en un sótano que deriva en un plan antisistema.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«La primera regla és que no es parla d’això!» / Cançó «Where Is My Mind?» dels Pixies',
      es: '«¡La primera regla es que no se habla de esto!» / Canción «Where Is My Mind?» de Pixies'
    },
    iconicHint: {
      ca: 'Una pastilla rosa amb lletres estampades i mirar edificis financers caure agafats de la mà.',
      es: 'Una pastilla rosa con letras estampadas y ver caer edificios financieros cogidos de la mano.'
    }
  },
  {
    id: 'avengers',
    tmdbId: 24428,
    year: 2012,
    decade: '2010s',
    runtimeMin: 143,
    genres: ['action', 'scifi', 'adventure'],
    tier: 'blockbuster',
    director: 'Joss Whedon',
    cast: [
      { name: 'Robert Downey Jr.', knownFor: [{ titleCa: 'Oppenheimer', titleEs: 'Oppenheimer', year: 2023 }, { titleCa: 'Sherlock Holmes', titleEs: 'Sherlock Holmes', year: 2009 }] },
      { name: 'Chris Evans', knownFor: [{ titleCa: 'Punyalades per l’esquena', titleEs: 'Puñales por la espalda', year: 2019 }, { titleCa: 'Snowpiercer', titleEs: 'Snowpiercer', year: 2013 }] },
      { name: 'Scarlett Johansson', knownFor: [{ titleCa: 'Lost in Translation', titleEs: 'Lost in Translation', year: 2003 }, { titleCa: 'Història d’un matrimoni', titleEs: 'Historia de un matrimonio', year: 2019 }] }
    ],
    title: { ca: 'Els Venjadors', es: 'Los Vengadores', original: 'The Avengers', aliases: ['Avengers'] },
    taboo: {
      ca: ['Marvel', 'Iron Man', 'Thor', 'Hulk', 'Superherois'],
      es: ['Marvel', 'Iron Man', 'Thor', 'Hulk', 'Superhéroes']
    },
    censoredSynopsis: {
      ca: 'Quan un déu nòrdic entremaliat roba un cub d’energia còsmica per obrir un portal sobre Manhattan, una agència d’espionatge reuneix sis herois molt diferents per salvar la Terra.',
      es: 'Cuando un dios nórdico travieso roba un cubo de energía cósmica para abrir un portal sobre Manhattan, una agencia reúne a seis héroes muy distintos para salvar la Tierra.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«El meu secret és que sempre estic enfadat» / Taral·leja el tema èpic de metalls d’Alan Silvestri!',
      es: '«Mi secreto es que siempre estoy enfadado» / ¡Tararea el tema épico de Alan Silvestri!'
    },
    iconicHint: {
      ca: 'Un pla circular dels sis herois a Nova York i una escena postcrèdits menjant shawarma en silenci.',
      es: 'Un plano circular de los seis héroes en Nueva York y una escena postcréditos comiendo shawarma.'
    }
  },
  {
    id: 'iron-man',
    tmdbId: 1726,
    year: 2008,
    decade: '2000s',
    runtimeMin: 126,
    genres: ['action', 'scifi', 'adventure'],
    tier: 'blockbuster',
    director: 'Jon Favreau',
    cast: [
      { name: 'Robert Downey Jr.', knownFor: [{ titleCa: 'Els Venjadors', titleEs: 'Los Vengadores', year: 2012 }, { titleCa: 'Chaplin', titleEs: 'Chaplin', year: 1992 }] },
      { name: 'Gwyneth Paltrow', knownFor: [{ titleCa: 'Seven', titleEs: 'Seven', year: 1995 }, { titleCa: 'Shakespeare in Love', titleEs: 'Shakespeare enamorado', year: 1998 }] },
      { name: 'Jeff Bridges', knownFor: [{ titleCa: 'El gran Lebowski', titleEs: 'El gran Lebowski', year: 1998 }, { titleCa: 'Valor de llei', titleEs: 'Valor de ley', year: 2010 }] }
    ],
    title: { ca: 'Iron Man', es: 'Iron Man', original: 'Iron Man' },
    taboo: {
      ca: ['Tony Stark', 'Armadura', 'Ferro', 'Marvel', 'Volar'],
      es: ['Tony Stark', 'Armadura', 'Hierro', 'Marvel', 'Volar']
    },
    censoredSynopsis: {
      ca: 'Un multimilionari fabricant d’armes segrestat en una cova de l’Afganistan construeix un exoesquelet metàl·lic i un reactor al pit per escapar i canviar el seu llegat.',
      es: 'Un multimillonario fabricante de armas secuestrado en una cueva de Afganistán construye un exoesqueleto metálico y un reactor en el pecho para escapar y cambiar su legado.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«La veritat és que... jo soc [████].» / Música d’AC/DC «Back in Black»',
      es: '«La verdad es que... yo soy [████].» / Música de AC/DC «Back in Black»'
    },
    iconicHint: {
      ca: 'Un cercle blau brillant al pit, un assistent de veu anomenat JARVIS i demanar una hamburguesa de formatge.',
      es: 'Un círculo azul brillante en el pecho, un asistente llamado JARVIS y pedir una hamburguesa con queso.'
    }
  },
  {
    id: 'joker',
    tmdbId: 475557,
    year: 2019,
    decade: '2010s',
    runtimeMin: 122,
    genres: ['drama', 'thriller'],
    tier: 'blockbuster',
    director: 'Todd Phillips',
    cast: [
      { name: 'Joaquin Phoenix', knownFor: [{ titleCa: 'Gladiator', titleEs: 'Gladiator', year: 2000 }, { titleCa: 'Her', titleEs: 'Her', year: 2013 }] },
      { name: 'Robert De Niro', knownFor: [{ titleCa: 'Taxi Driver', titleEs: 'Taxi Driver', year: 1976 }, { titleCa: 'Un dels nostres', titleEs: 'Uno de los nuestros', year: 1990 }] },
      { name: 'Zazie Beetz', knownFor: [{ titleCa: 'Deadpool 2', titleEs: 'Deadpool 2', year: 2018 }, { titleCa: 'Bullet Train', titleEs: 'Bullet Train', year: 2022 }] }
    ],
    title: { ca: 'Joker', es: 'Joker', original: 'Joker' },
    taboo: {
      ca: ['Pallasso', 'Riure', 'Gotham', 'Escales', 'Maquillatge'],
      es: ['Payaso', 'Risa', 'Gotham', 'Escaleras', 'Maquillaje']
    },
    censoredSynopsis: {
      ca: 'Un comediant solitari amb un trastorn que li provoca riallades incontrolables perd la feina i la medicació en una ciutat en crisi fins a convertir-se en símbol del caos en un programa de TV.',
      es: 'Un comediante solitario con un trastorno de risa incontrolable pierde su trabajo y medicación en una ciudad en crisis hasta volverse símbolo del caos en un programa de televisión.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Un ball lent i sinuós baixant unes escales del Bronx amb vestit granat i cabells verds.',
      es: 'Un baile lento bajando unas escaleras del Bronx con traje granate y pelo verde.'
    },
    iconicHint: {
      ca: 'Una targeta plastificada per explicar la seva condició mèdica i un bany públic on balla sol.',
      es: 'Una tarjeta plastificada para explicar su condición médica y un baño público donde baila solo.'
    }
  },
  {
    id: 'mad-max-fury-road',
    tmdbId: 76341,
    year: 2015,
    decade: '2010s',
    runtimeMin: 120,
    genres: ['action', 'scifi', 'adventure'],
    tier: 'blockbuster',
    director: 'George Miller',
    cast: [
      { name: 'Tom Hardy', knownFor: [{ titleCa: 'Venom', titleEs: 'Venom', year: 2018 }, { titleCa: 'Origen', titleEs: 'Origen', year: 2010 }] },
      { name: 'Charlize Theron', knownFor: [{ titleCa: 'Monster', titleEs: 'Monster', year: 2003 }, { titleCa: 'Atòmica', titleEs: 'Atómica', year: 2017 }] },
      { name: 'Nicholas Hoult', knownFor: [{ titleCa: 'El menú', titleEs: 'El menú', year: 2022 }, { titleCa: 'X-Men: Primera generació', titleEs: 'X-Men: Primera generación', year: 2011 }] }
    ],
    title: { ca: 'Mad Max: Fúria a la carretera', es: 'Mad Max: Furia en la carretera', original: 'Mad Max: Fury Road', aliases: ['Mad Max'] },
    taboo: {
      ca: ['Desert', 'Camió', 'Furiosa', 'Gasolina', 'Guitarra'],
      es: ['Desierto', 'Camión', 'Furiosa', 'Gasolina', 'Guitarra']
    },
    censoredSynopsis: {
      ca: 'En un futur àrid on l’aigua és el poder absolut, una conductora amb braç mecànic fuig amb un camió blindat ple d’esposes fugitives perseguida per un exèrcit de vehicles modificats.',
      es: 'En un futuro árido donde el agua es el poder absoluto, una conductora con brazo mecánico huye con un camión blindado perseguida por un ejército de vehículos modificados.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Testimoni!!» / Un guitarrista cec penjat d’un camió tocant una guitarra llançaflames!',
      es: '«¡Atestíguame!!» / ¡Un guitarrista ciego colgado de un camión tocando una guitarra lanzallamas!'
    },
    iconicHint: {
      ca: 'Pintura platejada en esprai a la boca i una persecució sense pausa per una tempesta de sorra elèctrica.',
      es: 'Pintura plateada en espray en la boca y una persecución sin pausa por una tormenta de arena.'
    }
  },
  {
    id: 'hunger-games',
    tmdbId: 70160,
    year: 2012,
    decade: '2010s',
    runtimeMin: 142,
    genres: ['scifi', 'adventure', 'action'],
    tier: 'blockbuster',
    director: 'Gary Ross',
    cast: [
      { name: 'Jennifer Lawrence', knownFor: [{ titleCa: 'El costat bo de les coses', titleEs: 'El lado bueno de las cosas', year: 2012 }, { titleCa: 'No miris amunt', titleEs: 'No mires arriba', year: 2021 }] },
      { name: 'Josh Hutcherson', knownFor: [{ titleCa: 'Five Nights at Freddy’s', titleEs: 'Five Nights at Freddy’s', year: 2023 }, { titleCa: 'Un pont cap a Terabithia', titleEs: 'Un puente hacia Terabithia', year: 2007 }] },
      { name: 'Woody Harrelson', knownFor: [{ titleCa: 'Zombieland', titleEs: 'Bienvenidos a Zombieland', year: 2009 }, { titleCa: 'Tres anuncis als afores', titleEs: 'Tres anuncios en las afueras', year: 2017 }] }
    ],
    title: { ca: 'Els jocs de la fam', es: 'Los juegos del hambre', original: 'The Hunger Games' },
    taboo: {
      ca: ['Katniss', 'Arc', 'Fletxes', 'Districtes', 'Tributs'],
      es: ['Katniss', 'Arco', 'Flechas', 'Distritos', 'Tributos']
    },
    censoredSynopsis: {
      ca: 'En un país distòpic dividit en dotze zones, una noia s’ofereix voluntària per substituir la seva germana petita en un concurs televisat de supervivència al bosc on només en pot quedar un.',
      es: 'En un país distópico dividido en doce zonas, una chica se ofrece voluntaria para sustituir a su hermana pequeña en un concurso televisado de supervivencia donde solo queda uno.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Em presento voluntària!» / Xiulet de quatre notes amb tres dits enlaire.',
      es: '«¡Me presento voluntaria!» / Silbido de cuatro notas con tres dedos en alto.'
    },
    iconicHint: {
      ca: 'Un fermall daurat d’un ocell, un vestit que fa flames i baies verinoses a la mà.',
      es: 'Un broche dorado de un pájaro, un vestido en llamas y bayas venenosas en la mano.'
    }
  },
  {
    id: 'kill-bill-1',
    tmdbId: 24,
    year: 2003,
    decade: '2000s',
    runtimeMin: 111,
    genres: ['action', 'thriller'],
    tier: 'blockbuster',
    director: 'Quentin Tarantino',
    cast: [
      { name: 'Uma Thurman', knownFor: [{ titleCa: 'Pulp Fiction', titleEs: 'Pulp Fiction', year: 1994 }, { titleCa: 'Gattaca', titleEs: 'Gattaca', year: 1997 }] },
      { name: 'Lucy Liu', knownFor: [{ titleCa: 'Els àngels de Charlie', titleEs: 'Los ángeles de Charlie', year: 2000 }, { titleCa: 'Kung Fu Panda', titleEs: 'Kung Fu Panda', year: 2008 }] },
      { name: 'David Carradine', knownFor: [{ titleCa: 'Kung Fu', titleEs: 'Kung Fu', year: 1972 }, { titleCa: 'Camí a la glòria', titleEs: 'Esta tierra es mi tierra', year: 1976 }] }
    ],
    title: { ca: 'Kill Bill: Volum 1', es: 'Kill Bill: Volumen 1', original: 'Kill Bill: Vol. 1', aliases: ['Kill Bill'] },
    taboo: {
      ca: ['Katana', 'Groc', 'Núvia', 'Venjança', 'Japó'],
      es: ['Katana', 'Amarillo', 'Novia', 'Venganza', 'Japón']
    },
    censoredSynopsis: {
      ca: 'Després de despertar de quatre anys en coma per un atac al seu casament, una exassassina d’elit escriu una llista de cinc noms i viatja a Okinawa per forjar una espasa llegendària.',
      es: 'Tras despertar de cuatro años en coma por un ataque en su boda, una exasesina de élite escribe una lista de cinco nombres y viaja a Okinawa para forjar una espada legendaria.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'El xiulet sinistre a l’hospital («Twisted Nerve») i les trompetes de «Battle Without Honor or Humanity»!',
      es: 'El silbido siniestro en el hospital («Twisted Nerve») y las trompetas de «Battle Without Honor or Humanity»!'
    },
    iconicHint: {
      ca: 'Un mono groc amb ratlles negres, una furgoneta cridanera i un combat sobre neu a un jardí japonès.',
      es: 'Un mono amarillo con rayas negras, una furgoneta llamativa y un duelo sobre nieve en un jardín japonés.'
    }
  },
  {
    id: 'parasite',
    tmdbId: 496243,
    year: 2019,
    decade: '2010s',
    runtimeMin: 132,
    genres: ['thriller', 'drama', 'comedy'],
    tier: 'blockbuster',
    director: 'Bong Joon-ho',
    cast: [
      { name: 'Song Kang-ho', knownFor: [{ titleCa: 'Memories of Murder', titleEs: 'Memories of Murder', year: 2003 }, { titleCa: 'Snowpiercer', titleEs: 'Snowpiercer', year: 2013 }] },
      { name: 'Cho Yeo-jeong', knownFor: [{ titleCa: 'The Servant', titleEs: 'The Servant', year: 2010 }, { titleCa: 'Obsessed', titleEs: 'Obsessed', year: 2014 }] },
      { name: 'Choi Woo-shik', knownFor: [{ titleCa: 'Train to Busan', titleEs: 'Train to Busan', year: 2016 }, { titleCa: 'Okja', titleEs: 'Okja', year: 2017 }] }
    ],
    title: { ca: 'Paràsits', es: 'Parásitos', original: 'Gisaengchung', aliases: ['Parasite'] },
    taboo: {
      ca: ['Corea', 'Soterrani', 'Rics', 'Família', 'Pressec'],
      es: ['Corea', 'Sótano', 'Ricos', 'Familia', 'Melocotón']
    },
    censoredSynopsis: {
      ca: 'Els quatre membres d’una llar sense recursos que plega caixes de pizza s’infiltren a poc a poc com a professors, xofer i majordoma en una mansió minimalista, fins que descobreixen una porta oculta.',
      es: 'Los cuatro miembros de un hogar sin recursos que dobla cajas de pizza se infiltran poco a poco como profesores, chófer y asistenta en una mansión minimalista, hasta descubrir una puerta oculta.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Jessica, filla única, Illinois, Chicago...» (cantant per memoritzar una identitat falsa)',
      es: '«Jessica, hija única, Illinois, Chicago...» (cantando para memorizar una identidad falsa)'
    },
    iconicHint: {
      ca: 'Una pedra de la sort, un llum d’escala que parpelleja en codi Morse i un semisoterrani inundat.',
      es: 'Una piedra de la suerte, una luz de escalera que parpadea en código Morse y un semisótano inundado.'
    }
  },
  {
    id: 'oppenheimer',
    tmdbId: 872585,
    year: 2023,
    decade: '2020s',
    runtimeMin: 180,
    genres: ['drama', 'thriller'],
    tier: 'blockbuster',
    director: 'Christopher Nolan',
    cast: [
      { name: 'Cillian Murphy', knownFor: [{ titleCa: '28 dies després', titleEs: '28 días después', year: 2002 }, { titleCa: 'Peaky Blinders', titleEs: 'Peaky Blinders', year: 2013 }] },
      { name: 'Emily Blunt', knownFor: [{ titleCa: 'Un lloc tranquil', titleEs: 'Un lugar tranquilo', year: 2018 }, { titleCa: 'Al límit del demà', titleEs: 'Al filo del mañana', year: 2014 }] },
      { name: 'Robert Downey Jr.', knownFor: [{ titleCa: 'Iron Man', titleEs: 'Iron Man', year: 2008 }, { titleCa: 'Tropic Thunder', titleEs: 'Tropic Thunder', year: 2008 }] }
    ],
    title: { ca: 'Oppenheimer', es: 'Oppenheimer', original: 'Oppenheimer' },
    taboo: {
      ca: ['Bomba', 'Atòmica', 'Físic', 'Nolan', 'Desert'],
      es: ['Bomba', 'Atómica', 'Físico', 'Nolan', 'Desierto']
    },
    censoredSynopsis: {
      ca: 'Un científic brillant dirigeix el secret Projecte Manhattan en un poble construït al mig de Nou Mèxic durant la Segona Guerra Mundial i afronta anys després una audiència política.',
      es: 'Un científico brillante dirige el secreto Proyecto Manhattan en un pueblo construido en Nuevo México durante la Segunda Guerra Mundial y afronta años después una audiencia política.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Ara m’he convertit en la Mort, la destructora de mons» / Silenci absolut seguit d’una ona expansiva.',
      es: '«Ahora me he convertido en la Muerte, el destructor de mundos» / Silencio absoluto seguido de un estruendo.'
    },
    iconicHint: {
      ca: 'Un barret fedora, una pipa, escenes en blanc i negre alternades amb color i una prova anomenada Trinity.',
      es: 'Un sombrero fedora, una pipa, escenas en blanco y negro alternadas con color y la prueba Trinity.'
    }
  },
  {
    id: 'barbie',
    tmdbId: 346698,
    year: 2023,
    decade: '2020s',
    runtimeMin: 114,
    genres: ['comedy', 'fantasy', 'adventure'],
    tier: 'blockbuster',
    director: 'Greta Gerwig',
    cast: [
      { name: 'Margot Robbie', knownFor: [{ titleCa: 'El llop de Wall Street', titleEs: 'El lobo de Wall Street', year: 2013 }, { titleCa: 'Jo, Tonya', titleEs: 'Yo, Tonya', year: 2017 }] },
      { name: 'Ryan Gosling', knownFor: [{ titleCa: 'La La Land', titleEs: 'La La Land', year: 2016 }, { titleCa: 'Drive', titleEs: 'Drive', year: 2011 }] },
      { name: 'America Ferrera', knownFor: [{ titleCa: 'Com ensinistrar un drac', titleEs: 'Cómo entrenar a tu dragón', year: 2010 }, { titleCa: 'Superstore', titleEs: 'Superstore', year: 2015 }] }
    ],
    title: { ca: 'Barbie', es: 'Barbie', original: 'Barbie' },
    taboo: {
      ca: ['Nina', 'Rosa', 'Ken', 'Mattel', 'Plàstic'],
      es: ['Muñeca', 'Rosa', 'Ken', 'Mattel', 'Plástico']
    },
    censoredSynopsis: {
      ca: 'Quan descobreix que li han baixat els talons a terra i pensa en la mort, una habitant d’un món perfecte viatja en patins al món real de Califòrnia per trobar la nena que juga amb ella.',
      es: 'Cuando descubre que sus pies se han vuelto planos y piensa en la muerte, una habitante de un mundo perfecto viaja en patines al mundo real para encontrar a la niña que juega con ella.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«I’m Just [████]!» / «Hola, [████]!»',
      es: '«¡I’m Just [████]!» / «¡Hola, [████]!»'
    },
    iconicHint: {
      ca: 'Escollir entre una sabata de taló i una sandàlia Birkenstock, una casa sense parets i cavalls.',
      es: 'Elegir entre un zapato de tacón y una sandalia Birkenstock, una casa sin paredes y caballos.'
    }
  },
  {
    id: 'dune',
    tmdbId: 438631,
    year: 2021,
    decade: '2020s',
    runtimeMin: 155,
    genres: ['scifi', 'adventure', 'drama'],
    tier: 'blockbuster',
    director: 'Denis Villeneuve',
    cast: [
      { name: 'Timothée Chalamet', knownFor: [{ titleCa: 'Wonka', titleEs: 'Wonka', year: 2023 }, { titleCa: 'Donetes', titleEs: 'Mujercitas', year: 2019 }] },
      { name: 'Rebecca Ferguson', knownFor: [{ titleCa: 'Missió: Impossible - Nació secreta', titleEs: 'Misión: Imposible - Nación secreta', year: 2015 }, { titleCa: 'El gran showman', titleEs: 'El gran showman', year: 2017 }] },
      { name: 'Zendaya', knownFor: [{ titleCa: 'Spider-Man: No Way Home', titleEs: 'Spider-Man: No Way Home', year: 2021 }, { titleCa: 'Rivales', titleEs: 'Rivales', year: 2024 }] }
    ],
    title: { ca: 'Dune', es: 'Dune', original: 'Dune' },
    taboo: {
      ca: ['Desert', 'Cucs', 'Espècia', 'Arrakis', 'Sorra'],
      es: ['Desierto', 'Gusanos', 'Especia', 'Arrakis', 'Arena']
    },
    censoredSynopsis: {
      ca: 'El jove hereu de la Casa Atreides viatja al planeta més àrid i perillós de l’univers, única font d’una substància vital per als viatges espacials, on pateix una traïció mortal.',
      es: 'El joven heredero de la Casa Atreides viaja al planeta más árido y peligroso del universo, única fuente de una sustancia vital para los viajes espaciales, donde sufre una traición.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«La por mata la ment...» / Crits èpics de gaites i veus del desert de Hans Zimmer.',
      es: '«El miedo mata la mente...» / Gritos épicos de gaitas y voces del desierto de Hans Zimmer.'
    },
    iconicHint: {
      ca: 'Ulls completament blaus, vestits que reciclen la suor, caminar sense ritme i criatures gegants sota la sorra.',
      es: 'Ojos completamente azules, trajes que reciclan el sudor, caminar sin ritmo y criaturas bajo la arena.'
    }
  },
  {
    id: 'la-la-land',
    tmdbId: 313369,
    year: 2016,
    decade: '2010s',
    runtimeMin: 128,
    genres: ['musical', 'romance', 'drama'],
    tier: 'blockbuster',
    director: 'Damien Chazelle',
    cast: [
      { name: 'Ryan Gosling', knownFor: [{ titleCa: 'Barbie', titleEs: 'Barbie', year: 2023 }, { titleCa: 'Blade Runner 2049', titleEs: 'Blade Runner 2049', year: 2017 }] },
      { name: 'Emma Stone', knownFor: [{ titleCa: 'Pobres criatures', titleEs: 'Pobres criaturas', year: 2023 }, { titleCa: 'Birdman', titleEs: 'Birdman', year: 2014 }] },
      { name: 'John Legend', knownFor: [{ titleCa: 'Selma', titleEs: 'Selma', year: 2014 }, { titleCa: 'Soul', titleEs: 'Soul', year: 2020 }] }
    ],
    title: { ca: 'La La Land', es: 'La La Land', original: 'La La Land', aliases: ['La ciudad de las estrellas'] },
    taboo: {
      ca: ['Jazz', 'Actriu', 'Piano', 'Los Angeles', 'Ballar'],
      es: ['Jazz', 'Actriz', 'Piano', 'Los Ángeles', 'Bailar']
    },
    censoredSynopsis: {
      ca: 'Una cambrera que somia triomfar a Hollywood i un pianista purista viuen una història d’amor al llarg de quatre estacions mentre els seus somnis professionals els separen.',
      es: 'Una camarera que sueña con triunfar en Hollywood y un pianista purista viven una historia de amor a lo largo de cuatro estaciones mientras sus sueños profesionales los separan.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja «City of Stars» o el número inicial ballant damunt dels cotxes en un embús!',
      es: '¡Tararea «City of Stars» o el número inicial bailando sobre los coches en un atasco!'
    },
    iconicHint: {
      ca: 'Un vestit groc ballant claqué al capvespre, flotar entre estrelles a l’observatori i un somriure final.',
      es: 'Un vestido amarillo bailando claqué al atardecer, flotar entre estrellas en el observatorio y una sonrisa final.'
    }
  },
  {
    id: 'bohemian-rhapsody',
    tmdbId: 424694,
    year: 2018,
    decade: '2010s',
    runtimeMin: 134,
    genres: ['musical', 'drama'],
    tier: 'blockbuster',
    director: 'Bryan Singer',
    cast: [
      { name: 'Rami Malek', knownFor: [{ titleCa: 'Sense temps per morir', titleEs: 'Sin tiempo para morir', year: 2021 }, { titleCa: 'Oppenheimer', titleEs: 'Oppenheimer', year: 2023 }] },
      { name: 'Lucy Boynton', knownFor: [{ titleCa: 'Sing Street', titleEs: 'Sing Street', year: 2016 }, { titleCa: 'Assassinat a l’Orient Express', titleEs: 'Asesinato en el Orient Express', year: 2017 }] },
      { name: 'Mike Myers', knownFor: [{ titleCa: 'Shrek', titleEs: 'Shrek', year: 2001 }, { titleCa: 'Austin Powers', titleEs: 'Austin Powers', year: 1997 }] }
    ],
    title: { ca: 'Bohemian Rhapsody', es: 'Bohemian Rhapsody', original: 'Bohemian Rhapsody' },
    taboo: {
      ca: ['Queen', 'Freddie Mercury', 'Rock', 'Wembley', 'Bigoti'],
      es: ['Queen', 'Freddie Mercury', 'Rock', 'Wembley', 'Bigote']
    },
    censoredSynopsis: {
      ca: 'L’ascens meteòric d’una mítica banda britànica dels anys 70 i 80 i del seu carismàtic vocalista, culminant en una actuació històrica de vint minuts al concert benèfic Live Aid.',
      es: 'El ascenso meteórico de una mítica banda británica de los años 70 y 80 y de su carismático vocalista, culminando en una actuación histórica de veinte minutos en el Live Aid.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Eeeeee-ooo!» / «Mama, just killed a man...» / «We Will Rock You» (bum-bum-CLAC!)',
      es: '«¡Eeeeee-ooo!» / «Mama, just killed a man...» / «We Will Rock You» (¡bum-bum-CLAC!)'
    },
    iconicHint: {
      ca: 'Un peu de micròfon partit per la meitat, samarreta blanca de tirants i gots de cervesa damunt un piano.',
      es: 'Un pie de micrófono partido por la mitad, camiseta blanca de tirantes y vasos sobre un piano.'
    }
  },
  {
    id: 'wolf-of-wall-street',
    tmdbId: 106646,
    year: 2013,
    decade: '2010s',
    runtimeMin: 180,
    genres: ['comedy', 'drama'],
    tier: 'blockbuster',
    director: 'Martin Scorsese',
    cast: [
      { name: 'Leonardo DiCaprio', knownFor: [{ titleCa: 'Titanic', titleEs: 'Titanic', year: 1997 }, { titleCa: 'Origen', titleEs: 'Origen', year: 2010 }] },
      { name: 'Jonah Hill', knownFor: [{ titleCa: 'Supersortits', titleEs: 'Supersalidos', year: 2007 }, { titleCa: 'Moneyball', titleEs: 'Moneyball', year: 2011 }] },
      { name: 'Margot Robbie', knownFor: [{ titleCa: 'Barbie', titleEs: 'Barbie', year: 2023 }, { titleCa: 'Hi havia una vegada a Hollywood', titleEs: 'Érase una vez en Hollywood', year: 2019 }] }
    ],
    title: { ca: 'El llop de Wall Street', es: 'El lobo de Wall Street', original: 'The Wolf of Wall Street' },
    taboo: {
      ca: ['Borsa', 'Diners', 'Jordan Belfort', 'DiCaprio', 'Estafa'],
      es: ['Bolsa', 'Dinero', 'Jordan Belfort', 'DiCaprio', 'Estafa']
    },
    censoredSynopsis: {
      ca: 'Un corredor financer ambiciós aixeca un imperi fraudulent venent accions barates per telèfon als anys 90 mentre porta un estil de vida descontrolat perseguit per l’FBI.',
      es: 'Un corredor financiero ambicioso levanta un imperio fraudulento vendiendo acciones baratas por teléfono en los 90 mientras lleva una vida descontrolada perseguido por el FBI.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Ven-me aquest bolígraf!» / Picar-se el pit amb el puny taral·lejant «Mmm-hmm-mmm!»',
      es: '«¡Véndeme este bolígrafo!» / Golpearse el pecho con el puño tarareando «¡Mmm-hmm-mmm!»'
    },
    iconicHint: {
      ca: 'Arrossegar-se fins a un Lamborghini blanc, llançar bitllets des d’un iot i un discurs de «No me’n vaig!».',
      es: 'Arrastrarse hasta un Lamborghini blanco, lanzar billetes desde un yate y gritar «¡No me voy!».'
    }
  },
  {
    id: 'inglourious-basterds',
    tmdbId: 16869,
    year: 2009,
    decade: '2000s',
    runtimeMin: 153,
    genres: ['drama', 'action', 'thriller'],
    tier: 'blockbuster',
    director: 'Quentin Tarantino',
    cast: [
      { name: 'Brad Pitt', knownFor: [{ titleCa: 'Seven', titleEs: 'Seven', year: 1995 }, { titleCa: 'El club de la lluita', titleEs: 'El club de la lucha', year: 1999 }] },
      { name: 'Christoph Waltz', knownFor: [{ titleCa: 'Django desencadenat', titleEs: 'Django desencadenado', year: 2012 }, { titleCa: 'Spectre', titleEs: 'Spectre', year: 2015 }] },
      { name: 'Mélanie Laurent', knownFor: [{ titleCa: 'Ara em veus', titleEs: 'Ahora me ves', year: 2013 }, { titleCa: 'Beginners', titleEs: 'Beginners', year: 2010 }] }
    ],
    title: { ca: 'Maleïts malparits', es: 'Malditos bastardos', original: 'Inglourious Basterds' },
    taboo: {
      ca: ['Nazis', 'Tarantino', 'Cinema', 'Landa', 'Guerra'],
      es: ['Nazis', 'Tarantino', 'Cine', 'Landa', 'Guerra']
    },
    censoredSynopsis: {
      ca: 'A la França ocupada dels anys 40, un comando aliat dedicat a caçar oficials enemics i la propietària jueva d’una sala de projecció coincideixen en un pla explosiu durant una estrena.',
      es: 'En la Francia ocupada de los años 40, un comando aliado dedicado a cazar oficiales enemigos y la dueña judía de una sala de cine coinciden en un plan explosivo durante un estreno.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Bon-joor-no!» (amb accent de Tennessee) / «Això és un bingo!»',
      es: '«¡Bon-joor-no!» (con acento americano) / «¡Eso es un bingo!»'
    },
    iconicHint: {
      ca: 'Demanar tres gots aixecant els dits equivocats en una taverna i un pastís de poma amb nata.',
      es: 'Pedir tres vasos levantando los dedos equivocados en una taberna y un strudel de manzana con nata.'
    }
  },
  {
    id: 'django-unchained',
    tmdbId: 68718,
    year: 2012,
    decade: '2010s',
    runtimeMin: 165,
    genres: ['drama', 'action', 'adventure'],
    tier: 'blockbuster',
    director: 'Quentin Tarantino',
    cast: [
      { name: 'Jamie Foxx', knownFor: [{ titleCa: 'Soul', titleEs: 'Soul', year: 2020 }, { titleCa: 'Collateral', titleEs: 'Collateral', year: 2004 }] },
      { name: 'Christoph Waltz', knownFor: [{ titleCa: 'Maleïts malparits', titleEs: 'Malditos bastardos', year: 2009 }, { titleCa: 'Alita', titleEs: 'Alita', year: 2019 }] },
      { name: 'Leonardo DiCaprio', knownFor: [{ titleCa: 'Titanic', titleEs: 'Titanic', year: 1997 }, { titleCa: 'Origen', titleEs: 'Origen', year: 2010 }] }
    ],
    title: { ca: 'Django desencadenat', es: 'Django desencadenado', original: 'Django Unchained' },
    taboo: {
      ca: ['Esclau', 'Oest', 'Caçarecompenses', 'Dentista', 'Tarantino'],
      es: ['Esclavo', 'Oeste', 'Cazarrecompensas', 'Dentista', 'Tarantino']
    },
    censoredSynopsis: {
      ca: 'Dos anys abans de la Guerra Civil americana, un antic odontòleg alemany allibera un home per caçar criminals junts i rescatar la seva esposa d’una plantació brutal de Mississipí.',
      es: 'Dos años antes de la Guerra Civil americana, un antiguo odontólogo alemán libera a un hombre para cazar criminales juntos y rescatar a su esposa de una plantación brutal de Misisipi.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«La D és muda.» / Un carro amb un queixal gegant que es balanceja al sostre.',
      es: '«La D es muda.» / Un carro con una muela gigante balanceándose en el techo.'
    },
    iconicHint: {
      ca: 'Un vestit de vellut blau cel, un sopar tens amb una mà sagnant i una explosió a una mansió del sud.',
      es: 'Un traje de terciopelo azul cielo, una cena tensa con una mano sangrante y una explosión final.'
    }
  },
  {
    id: 'shutter-island',
    tmdbId: 11324,
    year: 2010,
    decade: '2010s',
    runtimeMin: 138,
    genres: ['thriller', 'drama'],
    tier: 'blockbuster',
    director: 'Martin Scorsese',
    cast: [
      { name: 'Leonardo DiCaprio', knownFor: [{ titleCa: 'Origen', titleEs: 'Origen', year: 2010 }, { titleCa: 'Infiltrats', titleEs: 'Infiltrados', year: 2006 }] },
      { name: 'Mark Ruffalo', knownFor: [{ titleCa: 'Els Venjadors', titleEs: 'Los Vengadores', year: 2012 }, { titleCa: 'Spotlight', titleEs: 'Spotlight', year: 2015 }] },
      { name: 'Ben Kingsley', knownFor: [{ titleCa: 'La llista de Schindler', titleEs: 'La lista de Schindler', year: 1993 }, { titleCa: 'Gandhi', titleEs: 'Gandhi', year: 1982 }] }
    ],
    title: { ca: 'Shutter Island', es: 'Shutter Island', original: 'Shutter Island' },
    taboo: {
      ca: ['Illa', 'Psiquiàtric', 'Detectiu', 'Far', 'Pacient'],
      es: ['Isla', 'Psiquiátrico', 'Detective', 'Faro', 'Paciente']
    },
    censoredSynopsis: {
      ca: 'El 1954, dos agents federals desembarquen en un hospital penal aïllat per investigar la desaparició impossible d’una interna d’una cel·la tancada mentre esclata un huracà.',
      es: 'En 1954, dos agentes federales desembarcan en un hospital penal aislado para investigar la desaparición imposible de una interna de una celda cerrada mientras estalla un huracán.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Què seria pitjor: viure com un monstre o morir com un home bo?»',
      es: '«¿Qué sería peor: vivir como un monstruo o morir como un hombre bueno?»'
    },
    iconicHint: {
      ca: 'Una nota que diu «La llei del 4: qui és el 67?», un got d’aigua invisible i un far al penya-segat.',
      es: 'Una nota que dice «La ley del 4: ¿quién es el 67?», un vaso de agua invisible y un faro.'
    }
  },
  {
    id: 'oceans-eleven',
    tmdbId: 161,
    year: 2001,
    decade: '2000s',
    runtimeMin: 116,
    genres: ['comedy', 'thriller', 'action'],
    tier: 'blockbuster',
    director: 'Steven Soderbergh',
    cast: [
      { name: 'George Clooney', knownFor: [{ titleCa: 'Gravity', titleEs: 'Gravity', year: 2013 }, { titleCa: 'O Brother!', titleEs: 'O Brother!', year: 2000 }] },
      { name: 'Brad Pitt', knownFor: [{ titleCa: 'Seven', titleEs: 'Seven', year: 1995 }, { titleCa: 'Bullet Train', titleEs: 'Bullet Train', year: 2022 }] },
      { name: 'Matt Damon', knownFor: [{ titleCa: 'El indomable Will Hunting', titleEs: 'El indomable Will Hunting', year: 1997 }, { titleCa: 'Mart (The Martian)', titleEs: 'Marte (The Martian)', year: 2015 }] }
    ],
    title: { ca: 'Ocean’s Eleven', es: 'Ocean’s Eleven', original: "Ocean's Eleven", aliases: ['Oceans Eleven', 'Oceans 11'] },
    taboo: {
      ca: ['Casino', 'Robatori', 'Las Vegas', 'Onze', 'Clooney'],
      es: ['Casino', 'Robo', 'Las Vegas', 'Once', 'Clooney']
    },
    censoredSynopsis: {
      ca: 'Tot just sortir de presó, un lladre amb encant reuneix una banda d’especialistes —incloent un acròbata i un carterista— per buidar simultàniament la cambra cuirassada de tres hotels durant un combat de boxa.',
      es: 'Recién salido de prisión, un ladrón con encanto reúne una banda de especialistas para vaciar simultáneamente la cámara acorazada de tres hoteles durante un combate de boxeo.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Clair de Lune» sonant mentre tota la banda mira les fonts ballant de nit abans de separar-se.',
      es: '«Clair de Lune» sonando mientras toda la banda observa las fuentes bailando de noche.'
    },
    iconicHint: {
      ca: 'Un personatge que no para de menjar en gairebé cada escena i una cambra falsa gravada en vídeo.',
      es: 'Un personaje que no deja de comer en casi cada escena y una cámara falsa grabada en vídeo.'
    }
  },
  {
    id: 'mission-impossible',
    tmdbId: 954,
    year: 1996,
    decade: '1990s',
    runtimeMin: 110,
    genres: ['action', 'thriller'],
    tier: 'blockbuster',
    director: 'Brian De Palma',
    cast: [
      { name: 'Tom Cruise', knownFor: [{ titleCa: 'Top Gun', titleEs: 'Top Gun', year: 1986 }, { titleCa: 'Minority Report', titleEs: 'Minority Report', year: 2002 }] },
      { name: 'Jon Voight', knownFor: [{ titleCa: 'Cowboy de mitjanit', titleEs: 'Cowboy de medianoche', year: 1969 }, { titleCa: 'Heat', titleEs: 'Heat', year: 1995 }] },
      { name: 'Jean Reno', knownFor: [{ titleCa: 'Léon (El professional)', titleEs: 'El profesional (Léon)', year: 1994 }, { titleCa: 'El codi Da Vinci', titleEs: 'El código Da Vinci', year: 2006 }] }
    ],
    title: { ca: 'Missió: Impossible', es: 'Misión: Imposible', original: 'Mission: Impossible', aliases: ['Mision Imposible'] },
    taboo: {
      ca: ['Espia', 'Ethan Hunt', 'Tom Cruise', 'Corda', 'CIA'],
      es: ['Espía', 'Ethan Hunt', 'Tom Cruise', 'Cuerda', 'CIA']
    },
    censoredSynopsis: {
      ca: 'Acusat de traïció després d’una operació fallida a Praga, un agent secret ha d’infiltrar-se a la seu de Langley per robar una llista d’agents encoberts i trobar el veritable talp.',
      es: 'Acusado de traición tras una operación fallida en Praga, un agente secreto debe infiltrarse en la sede de Langley para robar una lista de agentes encubiertos y hallar al topo.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja el famós ritme en 5/4 de Lalo Schifrin! / «Aquest missatge s’autodestruirà en 5 segons»',
      es: '¡Tararea el famoso ritmo de Lalo Schifrin! / «Este mensaje se autodestruirá en 5 segundos»'
    },
    iconicHint: {
      ca: 'Penjar horitzontalment a centímetres d’un terra sensible a la pressió atrapant una gota de suor i un helicòpter dins un túnel de tren.',
      es: 'Colgar horizontalmente a centímetros de un suelo con sensores atrapando una gota de sudor.'
    }
  },
  {
    id: 'men-in-black',
    tmdbId: 607,
    year: 1997,
    decade: '1990s',
    runtimeMin: 98,
    genres: ['scifi', 'comedy', 'action'],
    tier: 'blockbuster',
    director: 'Barry Sonnenfeld',
    cast: [
      { name: 'Will Smith', knownFor: [{ titleCa: 'Independence Day', titleEs: 'Independence Day', year: 1996 }, { titleCa: 'A la recerca de la felicitat', titleEs: 'En busca de la felicidad', year: 2006 }] },
      { name: 'Tommy Lee Jones', knownFor: [{ titleCa: 'El fugitiu', titleEs: 'El fugitivo', year: 1993 }, { titleCa: 'No és país per a vells', titleEs: 'No es país para viejos', year: 2007 }] },
      { name: 'Vincent D’Onofrio', knownFor: [{ titleCa: 'La jaqueta metàl·lica', titleEs: 'La chaqueta metálica', year: 1987 }, { titleCa: 'Jurassic World', titleEs: 'Jurassic World', year: 2015 }] }
    ],
    title: { ca: 'Homes de negre', es: 'Hombres de negro', original: 'Men in Black', aliases: ['MIB'] },
    taboo: {
      ca: ['Extraterrestres', 'Memòria', 'Ulleres', 'Will Smith', 'Vestit'],
      es: ['Extraterrestres', 'Memoria', 'Gafas', 'Will Smith', 'Traje']
    },
    censoredSynopsis: {
      ca: 'Un policia de Nova York és reclutat per una agència governamental ultrasecreta que controla els immigrants d’altres planetes a la Terra mentre busca una galàxia amagada al collar d’un gat.',
      es: 'Un policía de Nueva York es reclutado por una agencia secreta que vigila a los visitantes de otros planetas en la Tierra mientras busca una galaxia oculta en el collar de un gato.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Miri aquí, si us plau...» (FLAXX!) / Rap «Here come the Men in Black!»',
      es: '«Mire aquí, por favor...» (¡FLASH!) / Rap «Here come the Men in Black!»'
    },
    iconicHint: {
      ca: 'Una pistola diminuta anomenada el «Grillet Sorollós», un gos carlí que parla i una panerola gegant.',
      es: 'Una pistola diminuta llamada «Grillo Ruidoso», un perro carlino que habla y una cucaracha gigante.'
    }
  },
  {
    id: 'cast-away',
    tmdbId: 8358,
    year: 2000,
    decade: '2000s',
    runtimeMin: 143,
    genres: ['adventure', 'drama'],
    tier: 'blockbuster',
    director: 'Robert Zemeckis',
    cast: [
      { name: 'Tom Hanks', knownFor: [{ titleCa: 'Forrest Gump', titleEs: 'Forrest Gump', year: 1994 }, { titleCa: 'Toy Story', titleEs: 'Toy Story', year: 1995 }] },
      { name: 'Helen Hunt', knownFor: [{ titleCa: 'Millor, impossible', titleEs: 'Mejor... imposible', year: 1997 }, { titleCa: 'Twister', titleEs: 'Twister', year: 1996 }] },
      { name: 'Chris Noth', knownFor: [{ titleCa: 'Sexe a Nova York', titleEs: 'Sexo en Nueva York', year: 2008 }, { titleCa: 'Llei i ordre', titleEs: 'Ley y orden', year: 1990 }] }
    ],
    title: { ca: 'Nàufrag', es: 'Náufrago', original: 'Cast Away' },
    taboo: {
      ca: ['Illa', 'Pilota', 'Wilson', 'FedEx', 'Avió'],
      es: ['Isla', 'Pelota', 'Wilson', 'FedEx', 'Avión']
    },
    censoredSynopsis: {
      ca: 'L’únic supervivent d’un accident aeri de missatgeria sobreviu quatre anys sol en un illot del Pacífic aprenent a fer foc, pescar i conversar amb un objecte esportiu amb una mà pintada.',
      es: 'El único superviviente de un accidente aéreo de mensajería sobrevive cuatro años solo en un islote del Pacífico aprendiendo a hacer fuego y hablando con un objeto deportivo.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Wiiiilsooon!! Perdona’m!!» (cridant desesperat des d’un rai al mar)',
      es: '«¡Wiiiilsooon!! ¡Lo siento!!» (gritando desesperado desde una balsa en el mar)'
    },
    iconicHint: {
      ca: 'Treure’s un queixal amb un patí de gel i un paquet amb ales dibuixades que mai no obre.',
      es: 'Sacarse una muela con un patín de hielo y un paquete con alas dibujadas que nunca abre.'
    }
  },
  {
    id: 'saving-private-ryan',
    tmdbId: 857,
    year: 1998,
    decade: '1990s',
    runtimeMin: 169,
    genres: ['drama', 'action'],
    tier: 'blockbuster',
    director: 'Steven Spielberg',
    cast: [
      { name: 'Tom Hanks', knownFor: [{ titleCa: 'Forrest Gump', titleEs: 'Forrest Gump', year: 1994 }, { titleCa: 'La milla verda', titleEs: 'La milla verde', year: 1999 }] },
      { name: 'Matt Damon', knownFor: [{ titleCa: 'Ocean’s Eleven', titleEs: 'Ocean’s Eleven', year: 2001 }, { titleCa: 'El cas Bourne', titleEs: 'El caso Bourne', year: 2002 }] },
      { name: 'Vin Diesel', knownFor: [{ titleCa: 'Fast & Furious', titleEs: 'A todo gas', year: 2001 }, { titleCa: 'Guardians de la Galàxia', titleEs: 'Guardianes de la Galaxia', year: 2014 }] }
    ],
    title: { ca: 'Salvar el soldat Ryan', es: 'Salvar al soldado Ryan', original: 'Saving Private Ryan' },
    taboo: {
      ca: ['Normandia', 'Guerra', 'Germans', 'Platja', 'Exèrcit'],
      es: ['Normandía', 'Guerra', 'Hermanos', 'Playa', 'Ejército']
    },
    censoredSynopsis: {
      ca: 'Després del desembarcament del Dia D, un capità rep l’ordre de guiar un escamot darrere les línies enemigues per localitzar un paracaigudista l’últim dels quatre fills vius d’una mare.',
      es: 'Tras el desembarco del Día D, un capitán recibe la orden de guiar a un pelotón tras las líneas enemigas para localizar a un paracaidista, el último hijo vivo de una madre.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Guanya-t’ho... guanya-t’ho.» / «Digues-me que he viscut una bona vida.»',
      es: '«Házte merecedor de esto.» / «Dime que he sido un buen hombre.»'
    },
    iconicHint: {
      ca: 'Els 25 minuts inicials a la platja d’Omaha, una mà que tremola i defensar un pont d’un tanc Tiger.',
      es: 'Los 25 minutos iniciales en la playa de Omaha, una mano temblorosa y defender un puente.'
    }
  },
  {
    id: 'truman-show',
    tmdbId: 37165,
    year: 1998,
    decade: '1990s',
    runtimeMin: 103,
    genres: ['comedy', 'drama', 'scifi'],
    tier: 'blockbuster',
    director: 'Peter Weir',
    cast: [
      { name: 'Jim Carrey', knownFor: [{ titleCa: 'La màscara', titleEs: 'La máscara', year: 1994 }, { titleCa: 'Oblida’t de mi!', titleEs: '¡Olvídate de mí!', year: 2004 }] },
      { name: 'Ed Harris', knownFor: [{ titleCa: 'Apol·lo 13', titleEs: 'Apolo 13', year: 1995 }, { titleCa: 'La Roca', titleEs: 'La Roca', year: 1996 }] },
      { name: 'Laura Linney', knownFor: [{ titleCa: 'Love Actually', titleEs: 'Love Actually', year: 2003 }, { titleCa: 'Mystic River', titleEs: 'Mystic River', year: 2003 }] }
    ],
    title: { ca: 'El xou de Truman', es: 'El show de Truman', original: 'The Truman Show' },
    taboo: {
      ca: ['Càmeres', 'Televisió', 'Jim Carrey', 'Plató', 'Fals'],
      es: ['Cámaras', 'Televisión', 'Jim Carrey', 'Plató', 'Falso']
    },
    censoredSynopsis: {
      ca: 'Un venedor d’assegurances alegre comença a sospitar que la seva vida perfecta a una illa idíl·lica és en realitat un programa emès en directe 24 hores arreu del planeta on tots són actors.',
      es: 'Un vendedor de seguros alegre empieza a sospechar que su vida perfecta en una isla idílica es en realidad un programa emitido en directo 24 horas donde todos son actores.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«I per si no ens tornem a veure: bon dia, bona tarda i bona nit!» (fent una reverència)',
      es: '«Y por si no nos volvemos a ver: ¡buenos días, buenas tardes y buenas noches!»'
    },
    iconicHint: {
      ca: 'Un focus de teatre que cau del cel, un veler que xoca contra una paret pintada de núvols i unes escales al cel.',
      es: 'Un foco que cae del cielo, un velero chocando contra una pared pintada de nubes y unas escaleras.'
    }
  },
  {
    id: 'shawshank',
    tmdbId: 278,
    year: 1994,
    decade: '1990s',
    runtimeMin: 142,
    genres: ['drama'],
    tier: 'blockbuster',
    director: 'Frank Darabont',
    cast: [
      { name: 'Tim Robbins', knownFor: [{ titleCa: 'Mystic River', titleEs: 'Mystic River', year: 2003 }, { titleCa: 'La guerra dels mons', titleEs: 'La guerra de los mundos', year: 2005 }] },
      { name: 'Morgan Freeman', knownFor: [{ titleCa: 'Seven', titleEs: 'Seven', year: 1995 }, { titleCa: 'Invictus', titleEs: 'Invictus', year: 2009 }] },
      { name: 'Bob Gunton', knownFor: [{ titleCa: 'Ace Ventura 2', titleEs: 'Ace Ventura 2', year: 1995 }, { titleCa: 'Argo', titleEs: 'Argo', year: 2012 }] }
    ],
    title: { ca: 'Cadena perpètua', es: 'Cadena perpetua', original: 'The Shawshank Redemption' },
    taboo: {
      ca: ['Presó', 'Túnel', 'Pòster', 'Martell', 'Fuga'],
      es: ['Cárcel', 'Túnel', 'Póster', 'Martillo', 'Fuga']
    },
    censoredSynopsis: {
      ca: 'Un banquer condemnat injustament forja una amistat inoblidable durant dinou anys entre reixes amb un reclus capaç d’aconseguir-ho tot, mentre prepara pacientment la seva llibertat.',
      es: 'Un banquero condenado injustamente forja una amistad inolvidable durante diecinueve años entre rejas con un preso que lo consigue todo, mientras prepara pacientemente su libertad.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Posar un disc d’òpera de Mozart pels altaveus del pati / «Ocupa’t a viure o ocupa’t a morir.»',
      es: 'Poner un disco de ópera de Mozart por los altavoces del patio / «Empéñate en vivir o empéñate en morir.»'
    },
    iconicHint: {
      ca: 'Un martell de geòleg amagat dins d’una Bíblia, una platja de Zihuatanejo i els braços oberts sota la pluja.',
      es: 'Un martillo de geólogo dentro de una Biblia, una playa en Zihuatanejo y brazos abiertos bajo la lluvia.'
    }
  },
  {
    id: 'silence-lambs',
    tmdbId: 274,
    year: 1991,
    decade: '1990s',
    runtimeMin: 119,
    genres: ['thriller', 'drama'],
    tier: 'blockbuster',
    director: 'Jonathan Demme',
    cast: [
      { name: 'Jodie Foster', knownFor: [{ titleCa: 'Taxi Driver', titleEs: 'Taxi Driver', year: 1976 }, { titleCa: 'Contact', titleEs: 'Contact', year: 1997 }] },
      { name: 'Anthony Hopkins', knownFor: [{ titleCa: 'El pare', titleEs: 'El padre', year: 2020 }, { titleCa: 'Thor', titleEs: 'Thor', year: 2011 }] },
      { name: 'Scott Glenn', knownFor: [{ titleCa: 'La caça de l’Octubre Roig', titleEs: 'La caza del Octubre Rojo', year: 1990 }, { titleCa: 'Training Day', titleEs: 'Training Day', year: 2001 }] }
    ],
    title: { ca: 'El silenci dels anyells', es: 'El silencio de los corderos', original: 'The Silence of the Lambs' },
    taboo: {
      ca: ['Hannibal', 'Caníbal', 'FBI', 'Clarice', 'Màscara'],
      es: ['Hannibal', 'Caníbal', 'FBI', 'Clarice', 'Máscara']
    },
    censoredSynopsis: {
      ca: 'Una jove aspirant a agent federal entrevista un brillant psiquiatre reclòs en una cel·la de vidre per obtenir pistes psicològiques que permetin atrapar un segrestador en sèrie.',
      es: 'Una joven aspirante a agente federal entrevista a un brillante psiquiatra recluido tras un cristal para obtener pistas psicológicas y atrapar a un secuestrador en serie.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Em vaig menjar el seu fetge amb faves i un bon Chianti... f-f-f-f-f!»',
      es: '«Me comí su hígado con habas y un buen Chianti... ¡f-f-f-f-f!»'
    },
    iconicHint: {
      ca: 'Una arna amb una calavera dibuixada a l’esquena sobre uns llavis i unes ulleres de visió nocturna.',
      es: 'Una polilla con una calavera en la espalda sobre unos labios y unas gafas de visión nocturna.'
    }
  },
  {
    id: 'jaws',
    tmdbId: 578,
    year: 1975,
    decade: 'pre80s',
    runtimeMin: 124,
    genres: ['thriller', 'adventure'],
    tier: 'blockbuster',
    director: 'Steven Spielberg',
    cast: [
      { name: 'Roy Scheider', knownFor: [{ titleCa: 'French Connection', titleEs: 'Contra el imperio de la droga', year: 1971 }, { titleCa: 'All That Jazz', titleEs: 'Empieza el espectáculo', year: 1979 }] },
      { name: 'Robert Shaw', knownFor: [{ titleCa: 'El cop', titleEs: 'El golpe', year: 1973 }, { titleCa: 'Des de Rússia amb amor', titleEs: 'Desde Rusia con amor', year: 1963 }] },
      { name: 'Richard Dreyfuss', knownFor: [{ titleCa: 'Encontres a la tercera fase', titleEs: 'Encuentros en la tercera fase', year: 1977 }, { titleCa: 'Compte amb mi', titleEs: 'Cuenta conmigo', year: 1986 }] }
    ],
    title: { ca: 'Tauró', es: 'Tiburón', original: 'Jaws' },
    taboo: {
      ca: ['Platja', 'Aleta', 'Dents', 'Vaixell', 'Peix'],
      es: ['Playa', 'Aleta', 'Dientes', 'Barco', 'Pez']
    },
    censoredSynopsis: {
      ca: 'Quan un enorme depredador marí ataca banyistes en un poble turístic just abans del 4 de juliol, el cap de policia, un biòleg i un pescador surten a caçar-lo a mar obert.',
      es: 'Cuando un enorme depredador marino ataca a bañistas en un pueblo turístico antes del 4 de julio, el jefe de policía, un biólogo y un pescador salen a cazarlo a mar abierto.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Dues notes greus que acceleren: «Dum-dum... dum-dum... dum-dum-dum-dum!» / «Necessitaràs un vaixell més gran»',
      es: 'Dos notas graves que aceleran: «¡Dum-dum... dum-dum... dum-dum-dum!» / «Necesitarás un barco más grande»'
    },
    iconicHint: {
      ca: 'Tres barrils grocs flotant a l’aigua i una bombona d’oxigen dins d’una boca gegant.',
      es: 'Tres barriles amarillos flotando en el agua y una bombona de oxígeno en una boca gigante.'
    }
  },
  {
    id: 'godfather',
    tmdbId: 238,
    year: 1972,
    decade: 'pre80s',
    runtimeMin: 175,
    genres: ['drama', 'thriller'],
    tier: 'blockbuster',
    director: 'Francis Ford Coppola',
    cast: [
      { name: 'Marlon Brando', knownFor: [{ titleCa: 'Apocalypse Now', titleEs: 'Apocalypse Now', year: 1979 }, { titleCa: 'La llei del silenci', titleEs: 'La ley del silencio', year: 1954 }] },
      { name: 'Al Pacino', knownFor: [{ titleCa: 'Scarface', titleEs: 'El precio del poder', year: 1983 }, { titleCa: 'Heat', titleEs: 'Heat', year: 1995 }] },
      { name: 'James Caan', knownFor: [{ titleCa: 'Misery', titleEs: 'Misery', year: 1990 }, { titleCa: 'Elf', titleEs: 'Elf', year: 2003 }] }
    ],
    title: { ca: 'El Padrí', es: 'El Padrino', original: 'The Godfather' },
    taboo: {
      ca: ['Màfia', 'Corleone', 'Família', 'Sicília', 'Gàngster'],
      es: ['Mafia', 'Corleone', 'Familia', 'Sicilia', 'Gánster']
    },
    censoredSynopsis: {
      ca: 'El patriarca d’una poderosa dinastia criminal italoamericana a Nova York passa el relleu a contracor al seu fill petit, un heroi de guerra que volia mantenir-se al marge dels negocis.',
      es: 'El patriarca de una poderosa dinastía criminal italoamericana en Nueva York pasa el relevo a su hijo menor, un héroe de guerra que quería mantenerse al margen de los negocios.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Li faré una oferta que no podrà rebutjar.» / Melodia de trompeta i mandolina de Nino Rota.',
      es: '«Le haré una oferta que no podrá rechazar.» / Melodía de trompeta y mandolina de Nino Rota.'
    },
    iconicHint: {
      ca: 'Acariciar un gat al despatx, un cap de cavall al llit, taronges i besar un anell.',
      es: 'Acariciar un gato en el despacho, una cabeza de caballo en la cama, naranjas y besar un anillo.'
    }
  },
  {
    id: 'everything-everywhere',
    tmdbId: 545611,
    year: 2022,
    decade: '2020s',
    runtimeMin: 139,
    genres: ['scifi', 'action', 'comedy', 'drama'],
    tier: 'blockbuster',
    director: 'Daniel Kwan & Daniel Scheinert',
    cast: [
      { name: 'Michelle Yeoh', knownFor: [{ titleCa: 'Tigre i drac', titleEs: 'Tigre y dragón', year: 2000 }, { titleCa: 'Crazy Rich Asians', titleEs: 'Crazy Rich Asians', year: 2018 }] },
      { name: 'Ke Huy Quan', knownFor: [{ titleCa: 'Els Goonies', titleEs: 'Los Goonies', year: 1985 }, { titleCa: 'Indiana Jones i el temple maleït', titleEs: 'Indiana Jones y el templo maldito', year: 1984 }] },
      { name: 'Jamie Lee Curtis', knownFor: [{ titleCa: 'Halloween', titleEs: 'La noche de Halloween', year: 1978 }, { titleCa: 'Mentides arriscades', titleEs: 'Mentiras arriesgadas', year: 1994 }] }
    ],
    title: { ca: 'Tot a la vegada a tot arreu', es: 'Todo a la vez en todas partes', original: 'Everything Everywhere All at Once' },
    taboo: {
      ca: ['Multivers', 'Bugaderia', 'Dits', 'Bagel', 'Ulls'],
      es: ['Multiverso', 'Lavandería', 'Dedos', 'Bagel', 'Ojos']
    },
    censoredSynopsis: {
      ca: 'Mentre intenta passar una inspecció d’Hisenda per salvar el negoci familiar, una mare immigrant descobreix que pot saltar entre vides paral·leles fent accions absurdes per salvar la seva filla.',
      es: 'Mientras intenta pasar una inspección de Hacienda para salvar el negocio familiar, una madre inmigrante descubre que puede saltar entre vidas paralelas haciendo actos absurdos.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«En una altra vida, m’hauria encantat fer la bugada i els impostos amb tu.»',
      es: '«En otra vida, me habría encantado hacer la colada y los impuestos contigo.»'
    },
    iconicHint: {
      ca: 'Dits de salsitxa, dues pedres parlant amb subtítols, un ull de plàstic al front i una ronyonera com a arma.',
      es: 'Dedos de salchicha, dos piedras hablando con subtítulos, un ojo de plástico en la frente y una riñonera.'
    }
  },
  {
    id: 'knives-out',
    tmdbId: 546554,
    year: 2019,
    decade: '2010s',
    runtimeMin: 130,
    genres: ['thriller', 'comedy'],
    tier: 'blockbuster',
    director: 'Rian Johnson',
    cast: [
      { name: 'Daniel Craig', knownFor: [{ titleCa: 'Casino Royale', titleEs: 'Casino Royale', year: 2006 }, { titleCa: 'Skyfall', titleEs: 'Skyfall', year: 2012 }] },
      { name: 'Ana de Armas', knownFor: [{ titleCa: 'Blade Runner 2049', titleEs: 'Blade Runner 2049', year: 2017 }, { titleCa: 'Sense temps per morir', titleEs: 'Sin tiempo para morir', year: 2021 }] },
      { name: 'Chris Evans', knownFor: [{ titleCa: 'Els Venjadors', titleEs: 'Los Vengadores', year: 2012 }, { titleCa: 'Capità Amèrica', titleEs: 'Capitán América', year: 2011 }] }
    ],
    title: { ca: 'Punyalades per l’esquena', es: 'Puñales por la espalda', original: 'Knives Out' },
    taboo: {
      ca: ['Detectiu', 'Herència', 'Mansió', 'Escriptor', 'Crim'],
      es: ['Detective', 'Herencia', 'Mansión', 'Escritor', 'Crimen']
    },
    censoredSynopsis: {
      ca: 'Després de la mort sospitosa d’un ric novel·lista de misteri el dia del seu 85è aniversari, un investigador excèntric interroga tots els seus familiars cobdiciosos i la infermera que vomita quan menteix.',
      es: 'Tras la muerte sospechosa de un rico novelista de misterio en su 85 cumpleaños, un investigador excéntrico interroga a toda su familia codiciosa y a la enfermera que vomita si miente.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Un dònut dins d’un forat d’un dònut!» (explicant la resolució del misteri)',
      es: '«¡Un dónut dentro del agujero de un dónut!» (explicando la resolución del misterio)'
    },
    iconicHint: {
      ca: 'Un tron circular fet de ganivets, un jersei blanc de punt trenat i una tassa que diu «Casa meva, les meves regles».',
      es: 'Un trono circular hecho de cuchillos, un jersey blanco de punto y una taza de «Mi casa, mis reglas».'
    }
  },
  {
    id: 'braveheart',
    tmdbId: 197,
    year: 1995,
    decade: '1990s',
    runtimeMin: 178,
    genres: ['drama', 'action', 'adventure'],
    tier: 'blockbuster',
    director: 'Mel Gibson',
    cast: [
      { name: 'Mel Gibson', knownFor: [{ titleCa: 'Arma letal', titleEs: 'Arma letal', year: 1987 }, { titleCa: 'Mad Max', titleEs: 'Mad Max', year: 1979 }] },
      { name: 'Sophie Marceau', knownFor: [{ titleCa: 'El món mai no és prou', titleEs: 'El mundo nunca es suficiente', year: 1999 }, { titleCa: 'La Boum', titleEs: 'La fiesta', year: 1980 }] },
      { name: 'Brendan Gleeson', knownFor: [{ titleCa: 'Amagats a Bruges', titleEs: 'Escondidos en Brujas', year: 2008 }, { titleCa: 'Ànimes en pena d’Inisherin', titleEs: 'Almas en pena de Inisherin', year: 2022 }] }
    ],
    title: { ca: 'Braveheart', es: 'Braveheart', original: 'Braveheart' },
    taboo: {
      ca: ['Escòcia', 'Llibertat', 'Cara blava', 'Faldilla', 'William Wallace'],
      es: ['Escocia', 'Libertad', 'Cara azul', 'Falda', 'William Wallace']
    },
    censoredSynopsis: {
      ca: 'Al segle XIII, un guerrer rebel lidera els clans de les Terres Altes contra el rei anglès Eduard I després que els soldats ocupants matin la seva esposa en secret.',
      es: 'En el siglo XIII, un guerrero rebelde lidera a los clanes de las Tierras Altas contra el rey inglés Eduardo I después de que los soldados ocupantes maten a su esposa.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Poden treure’ns la vida, però mai no ens trauran la [████]!!» / So de gaita escocesa!',
      es: '«Podrán quitarnos la vida, pero jamás nos quitarán la [████]!!» / ¡Sonido de gaita escocesa!'
    },
    iconicHint: {
      ca: 'Mitja cara pintada de color blau, aixecar-se el kilt davant l’enemic i una flor seca de card.',
      es: 'Media cara pintada de azul, levantarse el kilt ante el enemigo y una flor seca de cardo.'
    }
  },
  {
    id: 'departed',
    tmdbId: 1422,
    year: 2006,
    decade: '2000s',
    runtimeMin: 151,
    genres: ['thriller', 'drama'],
    tier: 'blockbuster',
    director: 'Martin Scorsese',
    cast: [
      { name: 'Leonardo DiCaprio', knownFor: [{ titleCa: 'Shutter Island', titleEs: 'Shutter Island', year: 2010 }, { titleCa: 'Origen', titleEs: 'Origen', year: 2010 }] },
      { name: 'Matt Damon', knownFor: [{ titleCa: 'El indomable Will Hunting', titleEs: 'El indomable Will Hunting', year: 1997 }, { titleCa: 'Ocean’s Eleven', titleEs: 'Ocean’s Eleven', year: 2001 }] },
      { name: 'Jack Nicholson', knownFor: [{ titleCa: 'El resplendor', titleEs: 'El resplandor', year: 1980 }, { titleCa: 'Algú va volar sobre el niu del cucut', titleEs: 'Alguien voló sobre el nido del cuco', year: 1975 }] }
    ],
    title: { ca: 'Infiltrats', es: 'Infiltrados', original: 'The Departed' },
    taboo: {
      ca: ['Policia', 'Màfia', 'Boston', 'Talp', 'Espia'],
      es: ['Policía', 'Mafia', 'Boston', 'Topo', 'Espía']
    },
    censoredSynopsis: {
      ca: 'Un agent novell s’introdueix dins la banda d’un poderós cap irlandès mentre, alhora, un protegit del criminal treballa dins el cos policial; tots dos busquen descobrir la identitat de l’altre.',
      es: 'Un agente novato se introduce en la banda de un poderoso jefe irlandés mientras, al mismo tiempo, un protegido del criminal trabaja en la policía; ambos buscan destaparse.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Rock cèltic «I’m Shipping Up to Boston» i escriure missatges SMS a cegues dins la butxaca.',
      es: 'Rock celta «I’m Shipping Up to Boston» y escribir mensajes SMS a ciegas dentro del bolsillo.'
    },
    iconicHint: {
      ca: 'Una rata caminant per la barana del balcó al pla final i un sobre groc de «Ciutadans».',
      es: 'Una rata caminando por la barandilla del balcón al final y un sobre amarillo.'
    }
  },
  {
    id: 'devil-wears-prada',
    tmdbId: 350,
    year: 2006,
    decade: '2000s',
    runtimeMin: 109,
    genres: ['comedy', 'drama'],
    tier: 'blockbuster',
    director: 'David Frankel',
    cast: [
      { name: 'Meryl Streep', knownFor: [{ titleCa: 'Mamma Mia!', titleEs: 'Mamma Mia!', year: 2008 }, { titleCa: 'Memòries d’Àfrica', titleEs: 'Memorias de África', year: 1985 }] },
      { name: 'Anne Hathaway', knownFor: [{ titleCa: 'Interstellar', titleEs: 'Interstellar', year: 2014 }, { titleCa: 'Princesa per sorpresa', titleEs: 'Princesa por sorpresa', year: 2001 }] },
      { name: 'Emily Blunt', knownFor: [{ titleCa: 'Oppenheimer', titleEs: 'Oppenheimer', year: 2023 }, { titleCa: 'Un lloc tranquil', titleEs: 'Un lugar tranquilo', year: 2018 }] }
    ],
    title: { ca: 'El diable vesteix de Prada', es: 'El diablo viste de Prada', original: 'The Devil Wears Prada' },
    taboo: {
      ca: ['Moda', 'Revista', 'Miranda', 'Cap', 'Roba'],
      es: ['Moda', 'Revista', 'Miranda', 'Jefa', 'Ropa']
    },
    censoredSynopsis: {
      ca: 'Una jove periodista sense interès per les passarel·les aconsegueix la feina que milions de noies desitgen: ser la segona assistent de l’exigent i glacial directora de Runway a Nova York.',
      es: 'Una joven periodista sin interés por las pasarelas consigue el trabajo que millones desean: ser la segunda asistente de la exigente y glacial directora de Runway en Nueva York.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Flors? Per a la primavera? Que innovador.» / «Això és tot.»',
      es: '«¿Flores? ¿Para primavera? Qué original.» / «Eso es todo.»'
    },
    iconicHint: {
      ca: 'Un monòleg sobre el blau ceruli, aconseguir el manuscrit inèdit de Harry Potter i tirar el mòbil a una font de París.',
      es: 'Un monólogo sobre el azul cerúleo, conseguir el manuscrito de Harry Potter y tirar el móvil a una fuente.'
    }
  },
  {
    id: 'mamma-mia',
    tmdbId: 11631,
    year: 2008,
    decade: '2000s',
    runtimeMin: 108,
    genres: ['musical', 'comedy', 'romance'],
    tier: 'blockbuster',
    director: 'Phyllida Lloyd',
    cast: [
      { name: 'Meryl Streep', knownFor: [{ titleCa: 'El diable vesteix de Prada', titleEs: 'El diablo viste de Prada', year: 2006 }, { titleCa: 'La dama de ferro', titleEs: 'La dama de hierro', year: 2011 }] },
      { name: 'Amanda Seyfried', knownFor: [{ titleCa: 'Noies dolentes', titleEs: 'Chicas malas', year: 2004 }, { titleCa: 'Els miserables', titleEs: 'Los miserables', year: 2012 }] },
      { name: 'Pierce Brosnan', knownFor: [{ titleCa: 'GoldenEye', titleEs: 'GoldenEye', year: 1995 }, { titleCa: 'Mrs. Doubtfire', titleEs: 'Señora Doubtfire', year: 1993 }] }
    ],
    title: { ca: 'Mamma Mia!', es: 'Mamma Mia!', original: 'Mamma Mia!' },
    taboo: {
      ca: ['ABBA', 'Grècia', 'Boda', 'Pares', 'Illa'],
      es: ['ABBA', 'Grecia', 'Boda', 'Padres', 'Isla']
    },
    censoredSynopsis: {
      ca: 'Abans del seu casament en un petit hotel del Mediterrani, una noia llegeix el diari antic de la seva mare i convida en secret tres homes del seu passat per esbrinar qui és el seu progenitor.',
      es: 'Antes de su boda en un pequeño hotel del Mediterráneo, una chica lee el diario antiguo de su madre e invita en secreto a tres hombres de su pasado para averiguar quién es su padre.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja «Dancing Queen», «Gimme! Gimme! Gimme!» o «Waterloo»!',
      es: '¡Tararea «Dancing Queen», «Gimme! Gimme! Gimme!» o «Waterloo»!'
    },
    iconicHint: {
      ca: 'Saltar al mar des d’un moll blanc i blau i granotes brillants de plataforma dels anys 70.',
      es: 'Saltar al mar desde un muelle blanco y azul y monos brillantes con plataformas de los 70.'
    }
  },
  {
    id: 'grease',
    tmdbId: 621,
    year: 1978,
    decade: 'pre80s',
    runtimeMin: 110,
    genres: ['musical', 'romance', 'comedy'],
    tier: 'blockbuster',
    director: 'Randal Kleiser',
    cast: [
      { name: 'John Travolta', knownFor: [{ titleCa: 'Pulp Fiction', titleEs: 'Pulp Fiction', year: 1994 }, { titleCa: 'Febre del dissabte nit', titleEs: 'Fiebre del sábado noche', year: 1977 }] },
      { name: 'Olivia Newton-John', knownFor: [{ titleCa: 'Xanadu', titleEs: 'Xanadu', year: 1980 }, { titleCa: 'Tal per a qual', titleEs: 'Tal para cual', year: 1983 }] },
      { name: 'Stockard Channing', knownFor: [{ titleCa: 'L’ala oest de la Casa Blanca', titleEs: 'El ala oeste de la Casa Blanca', year: 1999 }, { titleCa: 'Sis graus de separació', titleEs: 'Seis grados de separación', year: 1993 }] }
    ],
    title: { ca: 'Grease', es: 'Grease', original: 'Grease' },
    taboo: {
      ca: ['Danny', 'Sandy', 'Institut', 'Travolta', 'Cuir'],
      es: ['Danny', 'Sandy', 'Instituto', 'Travolta', 'Cuero']
    },
    censoredSynopsis: {
      ca: 'Després d’un romanç d’estiu a la platja, una noia australiana dolça i el líder rebel dels T-Birds es retroben per sorpresa al mateix institut dels anys 50 ple de curses de cotxes i balls.',
      es: 'Tras un romance de verano en la playa, una chica australiana dulce y el líder rebelde de los T-Birds se reencuentran por sorpresa en el mismo instituto de los años 50.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«You’re the One That I Want! Uuh-uuh-uuh!» / «Summer Nights (Tell me more!)»',
      es: '«¡You’re the One That I Want! ¡Uuh-uuh-uuh!» / «Summer Nights (Tell me more!)»'
    },
    iconicHint: {
      ca: 'Pentinats amb gomina, una fira de fi de curs i marxar volant dins un descapotable vermell.',
      es: 'Tupés con gomina, una feria de fin de curso y marcharse volando en un descapotable rojo.'
    }
  },
  {
    id: 'love-actually',
    tmdbId: 508,
    year: 2003,
    decade: '2000s',
    runtimeMin: 135,
    genres: ['romance', 'comedy'],
    tier: 'blockbuster',
    director: 'Richard Curtis',
    cast: [
      { name: 'Hugh Grant', knownFor: [{ titleCa: 'Notting Hill', titleEs: 'Notting Hill', year: 1999 }, { titleCa: 'Wonka', titleEs: 'Wonka', year: 2023 }] },
      { name: 'Emma Thompson', knownFor: [{ titleCa: 'Sentit i sensibilitat', titleEs: 'Sentido y sensibilidad', year: 1995 }, { titleCa: 'Nanny McPhee', titleEs: 'La niñera mágica', year: 2005 }] },
      { name: 'Liam Neeson', knownFor: [{ titleCa: 'La llista de Schindler', titleEs: 'La lista de Schindler', year: 1993 }, { titleCa: 'Venjança (Taken)', titleEs: 'Venganza', year: 2008 }] }
    ],
    title: { ca: 'Love Actually', es: 'Love Actually', original: 'Love Actually' },
    taboo: {
      ca: ['Nadal', 'Londres', 'Cartells', 'Amor', 'Primer Ministre'],
      es: ['Navidad', 'Londres', 'Carteles', 'Amor', 'Primer Ministro']
    },
    censoredSynopsis: {
      ca: 'Deu històries sentimentals s’entrecreuen a Anglaterra durant les cinc setmanes prèvies al 25 de desembre: un governant ballarí, un nen enamorat que aprèn a tocar la bateria i un escriptor a França.',
      es: 'Diez historias sentimentales se entrecruzan en Inglaterra las cinco semanas previas al 25 de diciembre: un gobernante bailarín, un niño baterista y un escritor en Francia.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Passar cartolines blanques en silenci davant d’una porta mentre sona una nadala / «All I Want for Christmas Is You»!',
      es: 'Pasar cartulinas blancas en silencio ante una puerta mientras suena un villancico / «¡All I Want for Christmas!»'
    },
    iconicHint: {
      ca: 'Un nen vestit de llagosta a l’obra escolar i un aeroport ple d’abraçades a l’inici i al final.',
      es: 'Un niño disfrazado de langosta en la función escolar y un aeropuerto lleno de abrazos.'
    }
  },
  {
    id: 'notting-hill',
    tmdbId: 509,
    year: 1999,
    decade: '1990s',
    runtimeMin: 124,
    genres: ['romance', 'comedy'],
    tier: 'blockbuster',
    director: 'Roger Michell',
    cast: [
      { name: 'Julia Roberts', knownFor: [{ titleCa: 'Pretty Woman', titleEs: 'Pretty Woman', year: 1990 }, { titleCa: 'Ocean’s Eleven', titleEs: 'Ocean’s Eleven', year: 2001 }] },
      { name: 'Hugh Grant', knownFor: [{ titleCa: 'Quatre bodes i un funeral', titleEs: 'Cuatro bodas y un funeral', year: 1994 }, { titleCa: 'Love Actually', titleEs: 'Love Actually', year: 2003 }] },
      { name: 'Rhys Ifans', knownFor: [{ titleCa: 'The Amazing Spider-Man', titleEs: 'The Amazing Spider-Man', year: 2012 }, { titleCa: 'Harry Potter i les relíquies de la Mort', titleEs: 'Harry Potter y las reliquias de la Muerte', year: 2010 }] }
    ],
    title: { ca: 'Notting Hill', es: 'Notting Hill', original: 'Notting Hill' },
    taboo: {
      ca: ['Llibreria', 'Actriu', 'Londres', 'Porta blava', 'Famosa'],
      es: ['Librería', 'Actriz', 'Londres', 'Puerta azul', 'Famosa']
    },
    censoredSynopsis: {
      ca: 'La vida tranquil·la del propietari d’una botiga de llibres de viatges fa un tomb quan l’estrella més famosa de Hollywood entra a comprar i més tard li cau un suc de taronja a sobre.',
      es: 'La vida tranquila del dueño de una tienda de libros de viajes cambia cuando la estrella más famosa de Hollywood entra a comprar y luego le cae un zumo de naranja encima.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Només soc una noia dreta davant d’un noi demanant-li que l’estimi.» / Cançó «She»',
      es: '«Solo soy una chica delante de un chico pidiéndole que la quiera.» / Canción «She»'
    },
    iconicHint: {
      ca: 'Un company de pis posant en calçotets davant dels paparazzis i travessar quatre estacions caminant per un mercat.',
      es: 'Un compañero de piso posando en calzoncillos ante paparazzis y cruzar cuatro estaciones caminando.'
    }
  },
  {
    id: 'ghost',
    tmdbId: 251,
    year: 1990,
    decade: '1990s',
    runtimeMin: 127,
    genres: ['romance', 'fantasy', 'drama'],
    tier: 'blockbuster',
    director: 'Jerry Zucker',
    cast: [
      { name: 'Patrick Swayze', knownFor: [{ titleCa: 'Dirty Dancing', titleEs: 'Dirty Dancing', year: 1987 }, { titleCa: 'Li diuen Bodhi', titleEs: 'Le llaman Bodhi', year: 1991 }] },
      { name: 'Demi Moore', knownFor: [{ titleCa: 'Alguns homes bons', titleEs: 'Algunos hombres buenos', year: 1992 }, { titleCa: 'La substància', titleEs: 'La sustancia', year: 2024 }] },
      { name: 'Whoopi Goldberg', knownFor: [{ titleCa: 'Sister Act', titleEs: 'Sister Act', year: 1992 }, { titleCa: 'El color porpra', titleEs: 'El color púrpura', year: 1985 }] }
    ],
    title: { ca: 'Ghost', es: 'Ghost', original: 'Ghost' },
    taboo: {
      ca: ['Fantasma', 'Fang', 'Ceràmica', 'Mèdium', 'Moneda'],
      es: ['Fantasma', 'Barro', 'Cerámica', 'Médium', 'Moneda']
    },
    censoredSynopsis: {
      ca: 'Després de ser assassinat en un atracament a Nova York, l’esperit d’un banquer queda atrapat entre dos mons i recorre a una vident escèptica per avisar la seva parella que corre perill.',
      es: 'Tras ser asesinado en un atraco en Nueva York, el espíritu de un banquero queda atrapado y recurre a una vidente escéptica para avisar a su pareja de que corre peligro.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Unchained Melody» mentre dues parelles de mans modelen un gerro al torn! / «Ídem.»',
      es: '«Unchained Melody» mientras dos parejas de manos modelan un jarrón en el torno / «Ídem.»'
    },
    iconicHint: {
      ca: 'Fer pujar un penic per una porta i una vident que pateix en haver de donar un xec milionari a unes monges.',
      es: 'Hacer subir un penique por una puerta y una vidente sufriendo al donar un cheque millonario.'
    }
  },
  {
    id: 'groundhog-day',
    tmdbId: 137,
    year: 1993,
    decade: '1990s',
    runtimeMin: 101,
    genres: ['comedy', 'fantasy', 'romance'],
    tier: 'blockbuster',
    director: 'Harold Ramis',
    cast: [
      { name: 'Bill Murray', knownFor: [{ titleCa: 'Els caçafantasmes', titleEs: 'Los cazafantasmas', year: 1984 }, { titleCa: 'Lost in Translation', titleEs: 'Lost in Translation', year: 2003 }] },
      { name: 'Andie MacDowell', knownFor: [{ titleCa: 'Quatre bodes i un funeral', titleEs: 'Cuatro bodas y un funeral', year: 1994 }, { titleCa: 'Sexe, mentides i cintes de vídeo', titleEs: 'Sexo, mentiras y cintas de vídeo', year: 1989 }] },
      { name: 'Chris Elliott', knownFor: [{ titleCa: 'Alguna cosa passa amb la Mary', titleEs: 'Algo pasa con Mary', year: 1998 }, { titleCa: 'Scary Movie 2', titleEs: 'Scary Movie 2', year: 2001 }] }
    ],
    title: { ca: 'Atrapat en el temps', es: 'Atrapado en el tiempo', original: 'Groundhog Day', aliases: ['El dia de la marmota', 'El día de la marmota'] },
    taboo: {
      ca: ['Marmota', 'Bucle', 'Despertador', 'Repetir', 'Temps'],
      es: ['Marmota', 'Bucle', 'Despertador', 'Repetir', 'Tiempo']
    },
    censoredSynopsis: {
      ca: 'Un meteoròleg de televisió arrogant enviat a cobrir una festa tradicional de Pennsilvània es desperta cada matí a les 6:00 vivint exactament el mateix 2 de febrer una vegada i una altra.',
      es: 'Un meteorólogo de televisión arrogante enviado a cubrir una fiesta de Pensilvania despierta cada mañana a las 6:00 viviendo exactamente el mismo 2 de febrero una y otra vez.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Despertador a les 6:00 sonant «I Got You Babe» de Sonny & Cher cada matí!',
      es: '¡Despertador a las 6:00 sonando «I Got You Babe» de Sonny & Cher cada mañana!'
    },
    iconicHint: {
      ca: 'Trepitjar sempre el mateix bassal gelat, aprendre piano i esculpir gel a la perfecció.',
      es: 'Pisar siempre el mismo charco helado, aprender piano y esculpir hielo a la perfección.'
    }
  },
  {
    id: 'indep-day',
    tmdbId: 602,
    year: 1996,
    decade: '1990s',
    runtimeMin: 145,
    genres: ['scifi', 'action', 'adventure'],
    tier: 'blockbuster',
    director: 'Roland Emmerich',
    cast: [
      { name: 'Will Smith', knownFor: [{ titleCa: 'Homes de negre', titleEs: 'Hombres de negro', year: 1997 }, { titleCa: 'Sóc llegenda', titleEs: 'Soy leyenda', year: 2007 }] },
      { name: 'Jeff Goldblum', knownFor: [{ titleCa: 'Parc Juràssic', titleEs: 'Parque Jurásico', year: 1993 }, { titleCa: 'La mosca', titleEs: 'La mosca', year: 1986 }] },
      { name: 'Bill Pullman', knownFor: [{ titleCa: 'Casper', titleEs: 'Casper', year: 1995 }, { titleCa: 'La boja història de les galàxies', titleEs: 'La loca historia de las galaxias', year: 1987 }] }
    ],
    title: { ca: 'Independence Day', es: 'Independence Day', original: 'Independence Day', aliases: ['El dia de la independència', 'Día de la independencia'] },
    taboo: {
      ca: ['Alienígenes', 'Casa Blanca', '4 de juliol', 'Naus', 'Virus'],
      es: ['Alienígenas', 'Casa Blanca', '4 de julio', 'Naves', 'Virus']
    },
    censoredSynopsis: {
      ca: 'Unes naus gegants cobreixen les grans capitals mundials i destrueixen monuments clau; un pilot de caça, un informàtic i el president dels EUA improvisen un contraatac amb un virus informàtic.',
      es: 'Unas naves gigantes cubren las capitales mundiales y destruyen monumentos; un piloto, un informático y el presidente de EE. UU. improvisan un contraataque con un virus informático.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Benvingut a la Terra!» (donant un cop de puny) / El discurs èpic del president abans de volar.',
      es: '«¡Bienvenido a la Tierra!» (dando un puñetazo) / El discurso épico del presidente antes de despegar.'
    },
    iconicHint: {
      ca: 'Un raig blau polvoritzant la residència presidencial americana i l’Àrea 51.',
      es: 'Un rayo azul pulverizando la residencia presidencial estadounidense y el Área 51.'
    }
  },
  {
    id: 'sixth-mask',
    tmdbId: 854,
    year: 1994,
    decade: '1990s',
    runtimeMin: 101,
    genres: ['comedy', 'fantasy', 'action'],
    tier: 'blockbuster',
    director: 'Chuck Russell',
    cast: [
      { name: 'Jim Carrey', knownFor: [{ titleCa: 'El xou de Truman', titleEs: 'El show de Truman', year: 1998 }, { titleCa: 'Ace Ventura', titleEs: 'Ace Ventura', year: 1994 }] },
      { name: 'Cameron Diaz', knownFor: [{ titleCa: 'Shrek', titleEs: 'Shrek', year: 2001 }, { titleCa: 'Alguna cosa passa amb la Mary', titleEs: 'Algo pasa con Mary', year: 1998 }] },
      { name: 'Peter Greene', knownFor: [{ titleCa: 'Pulp Fiction', titleEs: 'Pulp Fiction', year: 1994 }, { titleCa: 'Sospitosos habituals', titleEs: 'Sospechosos habituales', year: 1995 }] }
    ],
    title: { ca: 'La màscara', es: 'La máscara', original: 'The Mask' },
    taboo: {
      ca: ['Verd', 'Jim Carrey', 'Cara', 'Vestit groc', 'Loki'],
      es: ['Verde', 'Jim Carrey', 'Cara', 'Traje amarillo', 'Loki']
    },
    censoredSynopsis: {
      ca: 'Un empleat de banca tímid troba una peça de fusta antiga al riu que, en posar-se-la a la cara, el converteix en un personatge esbojarrat amb poders de dibuixos animats.',
      es: 'Un empleado de banca tímido encuentra una pieza de madera antigua en el río que, al ponérsela en el rostro, lo convierte en un personaje alocado con poderes de dibujos animados.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Txispejant!!» / «Cuban Pete (Chic-chicky-boom!)» fent ballar tota la policia!',
      es: '«¡Chispeante!!» / «Cuban Pete (¡Chic-chicky-boom!)» haciendo bailar a toda la policía!'
    },
    iconicHint: {
      ca: 'Un gos Jack Russell anomenat Milo que també es transforma i els ulls que surten de les òrbites.',
      es: 'Un perro Jack Russell llamado Milo que también se transforma y ojos que salen de las órbitas.'
    }
  },
  {
    id: 'skyfall',
    tmdbId: 37724,
    year: 2012,
    decade: '2010s',
    runtimeMin: 143,
    genres: ['action', 'thriller', 'adventure'],
    tier: 'blockbuster',
    director: 'Sam Mendes',
    cast: [
      { name: 'Daniel Craig', knownFor: [{ titleCa: 'Punyalades per l’esquena', titleEs: 'Puñales por la espalda', year: 2019 }, { titleCa: 'Casino Royale', titleEs: 'Casino Royale', year: 2006 }] },
      { name: 'Javier Bardem', knownFor: [{ titleCa: 'No és país per a vells', titleEs: 'No es país para viejos', year: 2007 }, { titleCa: 'Mar adentro', titleEs: 'Mar adentro', year: 2004 }] },
      { name: 'Judi Dench', knownFor: [{ titleCa: 'Shakespeare in Love', titleEs: 'Shakespeare enamorado', year: 1998 }, { titleCa: 'Belfast', titleEs: 'Belfast', year: 2021 }] }
    ],
    title: { ca: 'Skyfall', es: 'Skyfall', original: 'Skyfall' },
    taboo: {
      ca: ['James Bond', '007', 'Espia', 'Adele', 'Escòcia'],
      es: ['James Bond', '007', 'Espía', 'Adele', 'Escocia']
    },
    censoredSynopsis: {
      ca: 'Quan un antic agent ciberterrorista roba la llista d’espies britànics i ataca la seu del MI6 a Londres, l’agent més famós del servei secret protegeix la seva cap a la seva casa d’infància.',
      es: 'Cuando un exagente ciberterrorista roba la lista de espías británicos y ataca el MI6 en Londres, el agente más famoso protege a su jefa en su antigua casa escocesa.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Balada potent d’Adele guanyadora de l’Oscar + tema clàssic d’espies britànics!',
      es: 'Balada potente de Adele ganadora del Óscar + ¡tema clásico de espías británicos!'
    },
    iconicHint: {
      ca: 'Un Aston Martin DB5 gris platejat, un metro que s’estavella i un malvat ros amb pròtesi dental.',
      es: 'Un Aston Martin DB5 plateado, un metro que se estrella y un villano rubio con prótesis dental.'
    }
  },
  {
    id: 'martian',
    tmdbId: 286217,
    year: 2015,
    decade: '2010s',
    runtimeMin: 144,
    genres: ['scifi', 'adventure', 'drama'],
    tier: 'blockbuster',
    director: 'Ridley Scott',
    cast: [
      { name: 'Matt Damon', knownFor: [{ titleCa: 'Ocean’s Eleven', titleEs: 'Ocean’s Eleven', year: 2001 }, { titleCa: 'Oppenheimer', titleEs: 'Oppenheimer', year: 2023 }] },
      { name: 'Jessica Chastain', knownFor: [{ titleCa: 'Interstellar', titleEs: 'Interstellar', year: 2014 }, { titleCa: 'La nit més fosca', titleEs: 'La noche más oscura', year: 2012 }] },
      { name: 'Chiwetel Ejiofor', knownFor: [{ titleCa: '12 anys d’esclavitud', titleEs: '12 años de esclavitud', year: 2013 }, { titleCa: 'Doctor Strange', titleEs: 'Doctor Strange', year: 2016 }] }
    ],
    title: { ca: 'Mart (The Martian)', es: 'Marte (The Martian)', original: 'The Martian', aliases: ['Mart', 'Marte', 'El marciano'] },
    taboo: {
      ca: ['Astronauta', 'Patates', 'Planeta vermell', 'NASA', 'Matt Damon'],
      es: ['Astronauta', 'Patatas', 'Planeta rojo', 'NASA', 'Matt Damon']
    },
    censoredSynopsis: {
      ca: 'Donat per mort durant una tempesta de sorra i abandonat per la seva tripulació, un botànic espaviladíssim fa servir la ciència i música disco per cultivar menjar i comunicar-se amb la Terra.',
      es: 'Dado por muerto en una tormenta de arena y abandonado por su tripulación, un botánico ingenioso usa la ciencia y música disco para cultivar comida y contactar con la Tierra.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Hauré de fer servir la ciència a sac!» / Cançó «I Will Survive» i «Starman»',
      es: '«¡Voy a tener que tirar de ciencia a lo bestia!» / Canciones «I Will Survive» y «Starman»'
    },
    iconicHint: {
      ca: 'Arreglar una càpsula amb cinta americana, plantar tubercles dins l’hàbitat i foradar un guant per volar com Iron Man.',
      es: 'Arreglar un casco con cinta americana, plantar tubérculos y perforar un guante para impulsarse.'
    }
  },
  {
    id: 'gravity',
    tmdbId: 49047,
    year: 2013,
    decade: '2010s',
    runtimeMin: 91,
    genres: ['scifi', 'thriller', 'drama'],
    tier: 'blockbuster',
    director: 'Alfonso Cuarón',
    cast: [
      { name: 'Sandra Bullock', knownFor: [{ titleCa: 'Speed', titleEs: 'Speed', year: 1994 }, { titleCa: 'Miss Agent Especial', titleEs: 'Miss Agente Especial', year: 2000 }] },
      { name: 'George Clooney', knownFor: [{ titleCa: 'Ocean’s Eleven', titleEs: 'Ocean’s Eleven', year: 2001 }, { titleCa: 'Syriana', titleEs: 'Syriana', year: 2005 }] },
      { name: 'Ed Harris', knownFor: [{ titleCa: 'El xou de Truman', titleEs: 'El show de Truman', year: 1998 }, { titleCa: 'Apol·lo 13', titleEs: 'Apolo 13', year: 1995 }] }
    ],
    title: { ca: 'Gravity', es: 'Gravity', original: 'Gravity' },
    taboo: {
      ca: ['Espai', 'Astronauta', 'Satèl·lit', 'Sandra Bullock', 'Flotar'],
      es: ['Espacio', 'Astronauta', 'Satélite', 'Sandra Bullock', 'Flotar']
    },
    censoredSynopsis: {
      ca: 'Una pluja de deixalles orbitals destrossa un transbordador durant una reparació exterior i deixa una enginyera novella i un veterà a la deriva intentant arribar a una estació espacial.',
      es: 'Una lluvia de basura orbital destroza un transbordador durante una reparación y deja a una ingeniera novata y un veterano a la deriva intentando alcanzar una estación espacial.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Respiració agitada dins el casc i fer servir un extintor com a propulsor en òrbita!',
      es: 'Respiración agitada dentro del casco y usar un extintor como propulsor en órbita.'
    },
    iconicHint: {
      ca: 'Una llàgrima surant en ingravidesa i posar-se dreta sobre fang al final després de caure a un llac.',
      es: 'Una lágrima flotando sin peso y ponerse de pie sobre el barro al final tras caer en un lago.'
    }
  },
  {
    id: 'speed',
    tmdbId: 1637,
    year: 1994,
    decade: '1990s',
    runtimeMin: 116,
    genres: ['action', 'thriller'],
    tier: 'blockbuster',
    director: 'Jan de Bont',
    cast: [
      { name: 'Keanu Reeves', knownFor: [{ titleCa: 'Matrix', titleEs: 'Matrix', year: 1999 }, { titleCa: 'John Wick', titleEs: 'John Wick', year: 2014 }] },
      { name: 'Sandra Bullock', knownFor: [{ titleCa: 'Gravity', titleEs: 'Gravity', year: 2013 }, { titleCa: 'Un somni possible', titleEs: 'Un sueño posible', year: 2009 }] },
      { name: 'Dennis Hopper', knownFor: [{ titleCa: 'Easy Rider', titleEs: 'Easy Rider', year: 1969 }, { titleCa: 'Vellut blau', titleEs: 'Terciopelo azul', year: 1986 }] }
    ],
    title: { ca: 'Speed', es: 'Speed', original: 'Speed', aliases: ['Máxima potencia'] },
    taboo: {
      ca: ['Autobús', 'Bomba', 'Velocitat', 'Frenar', '80'],
      es: ['Autobús', 'Bomba', 'Velocidad', 'Frenar', '80']
    },
    censoredSynopsis: {
      ca: 'Un extorsionador expert en explosius col·loca un artefacte en un vehicle de transport públic de Los Angeles que esclatarà si l’agulla baixa de 50 milles per hora.',
      es: 'Un extorsionador experto en explosivos coloca un artefacto en un transporte público de Los Ángeles que estallará si la aguja baja de 50 millas por hora.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Examen sorpresa, llest! Què fas?!» / Saltar un tram d’autopista inacabat a tota màquina!',
      es: '«¡Examen sorpresa, listo! ¿Qué haces?!» / ¡Saltar un tramo de autopista sin terminar a toda pastilla!'
    },
    iconicHint: {
      ca: 'Un ascensor al començament, donar voltes per la pista d’un aeroport i un vagó de metro desbocat.',
      es: 'Un ascensor al principio, dar vueltas por la pista de un aeropuerto y un metro desbocado.'
    }
  },
  {
    id: 'john-wick',
    tmdbId: 245891,
    year: 2014,
    decade: '2010s',
    runtimeMin: 101,
    genres: ['action', 'thriller'],
    tier: 'blockbuster',
    director: 'Chad Stahelski',
    cast: [
      { name: 'Keanu Reeves', knownFor: [{ titleCa: 'Matrix', titleEs: 'Matrix', year: 1999 }, { titleCa: 'Speed', titleEs: 'Speed', year: 1994 }] },
      { name: 'Ian McShane', knownFor: [{ titleCa: 'Pirates del Carib 4', titleEs: 'Piratas del Caribe 4', year: 2011 }, { titleCa: 'Kung Fu Panda', titleEs: 'Kung Fu Panda', year: 2008 }] },
      { name: 'Willem Dafoe', knownFor: [{ titleCa: 'Spider-Man', titleEs: 'Spider-Man', year: 2002 }, { titleCa: 'Pobres criatures', titleEs: 'Pobres criaturas', year: 2023 }] }
    ],
    title: { ca: 'John Wick', es: 'John Wick', original: 'John Wick' },
    taboo: {
      ca: ['Gos', 'Assassí', 'Cotxe', 'Keanu Reeves', 'Hotel'],
      es: ['Perro', 'Asesino', 'Coche', 'Keanu Reeves', 'Hotel']
    },
    censoredSynopsis: {
      ca: 'El fill arrogant d’un mafiós rus roba un Mustang clàssic i mata l’últim regal que la difunta esposa havia deixat a un home aparentment tranquil, sense saber que era la llegenda Baba Yaga.',
      es: 'El hijo arrogante de un mafioso ruso roba un Mustang clásico y mata el último regalo de la difunta esposa de un hombre aparentemente tranquilo, sin saber que era Baba Yaga.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«La gent no para de preguntar-me si he tornat... Sí, crec que he tornat!»',
      es: '«La gente no para de preguntarme si he vuelto... ¡Sí, creo que he vuelto!»'
    },
    iconicHint: {
      ca: 'Monedes d’or per pagar a l’Hotel Continental, un llapis mortal i trencar el ciment del soterrani a cops de maça.',
      es: 'Monedas de oro en el Hotel Continental, un lápiz letal y romper el cemento del sótano a mazazos.'
    }
  },
  {
    id: 'spiderman-2002',
    tmdbId: 557,
    year: 2002,
    decade: '2000s',
    runtimeMin: 121,
    genres: ['action', 'scifi', 'adventure'],
    tier: 'blockbuster',
    director: 'Sam Raimi',
    cast: [
      { name: 'Tobey Maguire', knownFor: [{ titleCa: 'El gran Gatsby', titleEs: 'El gran Gatsby', year: 2013 }, { titleCa: 'Babylon', titleEs: 'Babylon', year: 2022 }] },
      { name: 'Willem Dafoe', knownFor: [{ titleCa: 'Platoon', titleEs: 'Platoon', year: 1986 }, { titleCa: 'El far', titleEs: 'El faro', year: 2019 }] },
      { name: 'Kirsten Dunst', knownFor: [{ titleCa: 'Jumanji', titleEs: 'Jumanji', year: 1995 }, { titleCa: 'El poder del gos', titleEs: 'El poder del perro', year: 2021 }] }
    ],
    title: { ca: 'Spider-Man', es: 'Spider-Man', original: 'Spider-Man', aliases: ['Spiderman'] },
    taboo: {
      ca: ['Aranya', 'Peter Parker', 'Teranyina', 'Duende Verd', 'Tia May'],
      es: ['Araña', 'Peter Parker', 'Telaraña', 'Duende Verde', 'Tía May']
    },
    censoredSynopsis: {
      ca: 'Un estudiant de fotografia tímid adquireix habilitats sorprenents després d’una picada en un laboratori i aprèn la responsabilitat del seu do enfrontant-se a un científic amb planador volador.',
      es: 'Un estudiante de fotografía tímido adquiere habilidades asombrosas tras una picadura en un laboratorio y aprende la responsabilidad enfrentándose a un científico con planeador.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Un gran poder comporta una gran responsabilitat!»',
      es: '«¡Un gran poder conlleva una gran responsabilidad!»'
    },
    iconicHint: {
      ca: 'Un petó sota la pluja penjat cap per avall i atrapar tota una safata de dinar a l’aire.',
      es: 'Un beso bajo la lluvia colgado boca abajo y atrapar toda una bandeja de comida al vuelo.'
    }
  },
  {
    id: 'quiet-place',
    tmdbId: 447332,
    year: 2018,
    decade: '2010s',
    runtimeMin: 90,
    genres: ['thriller', 'scifi', 'drama'],
    tier: 'blockbuster',
    director: 'John Krasinski',
    cast: [
      { name: 'Emily Blunt', knownFor: [{ titleCa: 'Oppenheimer', titleEs: 'Oppenheimer', year: 2023 }, { titleCa: 'El diable vesteix de Prada', titleEs: 'El diablo viste de Prada', year: 2006 }] },
      { name: 'John Krasinski', knownFor: [{ titleCa: 'The Office', titleEs: 'The Office', year: 2005 }, { titleCa: 'Jack Ryan', titleEs: 'Jack Ryan', year: 2018 }] },
      { name: 'Millicent Simmonds', knownFor: [{ titleCa: 'Wonderstruck', titleEs: 'El museo de las maravillas', year: 2017 }, { titleCa: 'Un lloc tranquil 2', titleEs: 'Un lugar tranquilo 2', year: 2020 }] }
    ],
    title: { ca: 'Un lloc tranquil', es: 'Un lugar tranquilo', original: 'A Quiet Place' },
    taboo: {
      ca: ['Silenci', 'Soroll', 'Monstres', 'Signes', 'Família'],
      es: ['Silencio', 'Ruido', 'Monstruos', 'Signos', 'Familia']
    },
    censoredSynopsis: {
      ca: 'En un món arrasat per criatures cegues però amb una oïda extrema, una parella i els seus fills caminen descalços sobre camins de sorra i es comuniquen per gestos per sobreviure.',
      es: 'En un mundo arrasado por criaturas ciegas con oído extremo, una pareja y sus hijos caminan descalzos por caminos de arena y se comunican por gestos para sobrevivir.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Jugar al Monopoly amb fitxes de feltre i un clau sortint d’un graó de fusta!',
      es: '¡Jugar al Monopoly con fichas de fieltro y un clavo sobresaliendo en un escalón de madera!'
    },
    iconicHint: {
      ca: 'Un nadó dins d’una caixa insonoritzada, una cascada on es pot cridar i un audiòfon que acobla.',
      es: 'Un bebé en una caja insonorizada, una cascada donde se puede gritar y un audífono que acopla.'
    }
  },
  {
    id: 'get-out',
    tmdbId: 419430,
    year: 2017,
    decade: '2010s',
    runtimeMin: 104,
    genres: ['thriller', 'drama'],
    tier: 'blockbuster',
    director: 'Jordan Peele',
    cast: [
      { name: 'Daniel Kaluuya', knownFor: [{ titleCa: 'Black Panther', titleEs: 'Black Panther', year: 2018 }, { titleCa: 'Nop (Nope)', titleEs: 'Nop', year: 2022 }] },
      { name: 'Allison Williams', knownFor: [{ titleCa: 'M3GAN', titleEs: 'M3GAN', year: 2022 }, { titleCa: 'Girls', titleEs: 'Girls', year: 2012 }] },
      { name: 'Bradley Whitford', knownFor: [{ titleCa: 'L’ala oest de la Casa Blanca', titleEs: 'El ala oeste de la Casa Blanca', year: 1999 }, { titleCa: 'El conte de la serventa', titleEs: 'El cuento de la criada', year: 2017 }] }
    ],
    title: { ca: 'Déjame salir', es: 'Déjame salir', original: 'Get Out', aliases: ['Deixa’m sortir'] },
    taboo: {
      ca: ['Hipnosi', 'Tassa', 'Sogres', 'Cervell', 'Càmera'],
      es: ['Hipnosis', 'Taza', 'Suegros', 'Cerebro', 'Cámara']
    },
    censoredSynopsis: {
      ca: 'Un fotògraf acompanya la seva xicota a conèixer els seus pares en una finca aïllada el cap de setmana, on el comportament estrany del servei i una festa amaguen una conspiració macabra.',
      es: 'Un fotógrafo acompaña a su novia a conocer a sus padres en una finca aislada el fin de semana, donde la actitud extraña del servicio y una fiesta ocultan una conspiración.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'El tintineig lent d’una cullereta remenant una tassa de te: «Ara ets al lloc enfonsat.»',
      es: 'El tintineo lento de una cucharilla removiendo una taza de té: «Ahora estás en el lugar hundido.»'
    },
    iconicHint: {
      ca: 'El flaix d’un mòbil que desperta algú, cotó d’una butaca a les orelles i un cap de cérvol.',
      es: 'El flash de un móvil que despierta a alguien, algodón de un sillón en los oídos y un ciervo.'
    }
  },
  {
    id: 'poor-things',
    tmdbId: 792307,
    year: 2023,
    decade: '2020s',
    runtimeMin: 141,
    genres: ['comedy', 'scifi', 'drama'],
    tier: 'blockbuster',
    director: 'Yorgos Lanthimos',
    cast: [
      { name: 'Emma Stone', knownFor: [{ titleCa: 'La La Land', titleEs: 'La La Land', year: 2016 }, { titleCa: 'La favorita', titleEs: 'La favorita', year: 2018 }] },
      { name: 'Mark Ruffalo', knownFor: [{ titleCa: 'Els Venjadors', titleEs: 'Los Vengadores', year: 2012 }, { titleCa: 'Shutter Island', titleEs: 'Shutter Island', year: 2010 }] },
      { name: 'Willem Dafoe', knownFor: [{ titleCa: 'Spider-Man', titleEs: 'Spider-Man', year: 2002 }, { titleCa: 'El far', titleEs: 'El faro', year: 2019 }] }
    ],
    title: { ca: 'Pobres criatures', es: 'Pobres criaturas', original: 'Poor Things' },
    taboo: {
      ca: ['Bella', 'Cervell', 'Científic', 'Lisboa', 'Emma Stone'],
      es: ['Bella', 'Cerebro', 'Científico', 'Lisboa', 'Emma Stone']
    },
    censoredSynopsis: {
      ca: 'Una jove ressuscitada per un cirurgià excèntric amb la ment d’un nadó fuig amb un advocat vanitós per recórrer Europa i descobrir la llibertat, els pastissos de nata i la filosofia.',
      es: 'Una joven resucitada por un cirujano excéntrico con la mente de un bebé huye con un abogado vanidoso por Europa para descubrir la libertad, los pasteles de nata y la filosofía.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Un ball frenètic i excèntric a un saló de Lisboa amb mànigues bombades gegants.',
      es: 'Un baile frenético y excéntrico en un salón de Lisboa con mangas abullonadas gigantes.'
    },
    iconicHint: {
      ca: 'Un gos amb cos d’ànec, lents d’ull de peix i una transició del blanc i negre a colors saturats.',
      es: 'Un perro con cuerpo de pato, lentes de ojo de pez y paso del blanco y negro a colores saturados.'
    }
  },
  {
    id: 'green-mile',
    tmdbId: 497,
    year: 1999,
    decade: '1990s',
    runtimeMin: 189,
    genres: ['drama', 'fantasy'],
    tier: 'blockbuster',
    director: 'Frank Darabont',
    cast: [
      { name: 'Tom Hanks', knownFor: [{ titleCa: 'Forrest Gump', titleEs: 'Forrest Gump', year: 1994 }, { titleCa: 'Salvar el soldat Ryan', titleEs: 'Salvar al soldado Ryan', year: 1998 }] },
      { name: 'Michael Clarke Duncan', knownFor: [{ titleCa: 'Armageddon', titleEs: 'Armageddon', year: 1998 }, { titleCa: 'Sin City', titleEs: 'Sin City', year: 2005 }] },
      { name: 'Sam Rockwell', knownFor: [{ titleCa: 'Tres anuncis als afores', titleEs: 'Tres anuncios en las afueras', year: 2017 }, { titleCa: 'Moon', titleEs: 'Moon', year: 2009 }] }
    ],
    title: { ca: 'La milla verda', es: 'La milla verde', original: 'The Green Mile' },
    taboo: {
      ca: ['Presó', 'Gegant', 'Ratolí', 'Cadira elèctrica', 'Miracle'],
      es: ['Cárcel', 'Gigante', 'Ratón', 'Silla eléctrica', 'Milagro']
    },
    censoredSynopsis: {
      ca: 'Al corredor de la mort de Louisiana el 1935, un funcionari descobreix que un reclús gegantí i dolç condemnat injustament posseeix un do sobrenatural per guarir malalties.',
      es: 'En el corredor de la muerte de Luisiana en 1935, un funcionario descubre que un recluso gigantesco y bondadoso condenado injustamente tiene el don de curar enfermedades.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Estic cansat, cap...» / «Com el cafè, però no s’escriu igual.»',
      es: '«Estoy cansado, jefe...» / «Como el café, pero no se escribe igual.»'
    },
    iconicHint: {
      ca: 'Un rosegador ensinistrat anomenat Mr. Jingles, una esponja seca i un terra de linòleum d’un color concret.',
      es: 'Un roedor amaestrado llamado Mr. Jingles, una esponja seca y un suelo de linóleo de un color concreto.'
    }
  },
  {
    id: 'slumdog-millionaire',
    tmdbId: 12405,
    year: 2008,
    decade: '2000s',
    runtimeMin: 120,
    genres: ['drama', 'romance'],
    tier: 'blockbuster',
    director: 'Danny Boyle',
    cast: [
      { name: 'Dev Patel', knownFor: [{ titleCa: 'Lion', titleEs: 'Lion', year: 2016 }, { titleCa: 'El cavaller verd', titleEs: 'El caballero verde', year: 2021 }] },
      { name: 'Freida Pinto', knownFor: [{ titleCa: 'L’origen del planeta dels simis', titleEs: 'El origen del planeta de los simios', year: 2011 }, { titleCa: 'Immortals', titleEs: 'Immortals', year: 2011 }] },
      { name: 'Anil Kapoor', knownFor: [{ titleCa: 'Missió: Impossible 4', titleEs: 'Misión: Imposible 4', year: 2011 }, { titleCa: 'Dil Dhadakne Do', titleEs: 'Dil Dhadakne Do', year: 2015 }] }
    ],
    title: { ca: 'Slumdog Millionaire', es: 'Slumdog Millionaire', original: 'Slumdog Millionaire' },
    taboo: {
      ca: ['Índia', 'Concurs', 'Preguntes', 'Bombai', 'Milionari'],
      es: ['India', 'Concurso', 'Preguntas', 'Bombay', 'Millonario']
    },
    censoredSynopsis: {
      ca: 'Un noi pobre de Bombai que serveix te està a una sola pregunta de guanyar el gran premi televisiu, i la policia l’interroga sospitant que fa trampes mentre ell explica com la seva vida li va donar cada resposta.',
      es: 'Un chico pobre de Bombay que sirve té está a una pregunta de ganar el gran premio televisivo, y la policía lo interroga sospechando trampas mientras relata cómo su vida le dio cada respuesta.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Ball multitudinari de Bollywood a l’estació de tren amb la cançó «Jai Ho!»',
      es: 'Baile multitudinario de Bollywood en la estación de tren con la canción «¡Jai Ho!»'
    },
    iconicHint: {
      ca: 'Els Tres Mosqueters, una pregunta de 20 milions de rúpies i la frase «Estava escrit».',
      es: 'Los Tres Mosqueteros, una pregunta de 20 millones de rupias y la frase «Estaba escrito».'
    }
  },
  {
    id: '300',
    tmdbId: 1271,
    year: 2006,
    decade: '2000s',
    runtimeMin: 117,
    genres: ['action', 'drama'],
    tier: 'blockbuster',
    director: 'Zack Snyder',
    cast: [
      { name: 'Gerard Butler', knownFor: [{ titleCa: 'Com ensinistrar un drac', titleEs: 'Cómo entrenar a tu dragón', year: 2010 }, { titleCa: 'Un ciutadà exemplar', titleEs: 'Un ciudadano ejemplar', year: 2009 }] },
      { name: 'Lena Headey', knownFor: [{ titleCa: 'Joc de trons', titleEs: 'Juego de tronos', year: 2011 }, { titleCa: 'Dredd', titleEs: 'Dredd', year: 2012 }] },
      { name: 'Michael Fassbender', knownFor: [{ titleCa: 'X-Men: Primera generació', titleEs: 'X-Men: Primera generación', year: 2011 }, { titleCa: 'Maleïts malparits', titleEs: 'Malditos bastardos', year: 2009 }] }
    ],
    title: { ca: '300', es: '300', original: '300' },
    taboo: {
      ca: ['Esparta', 'Leònides', 'Perses', 'Capa vermella', 'Escut'],
      es: ['Esparta', 'Leónidas', 'Persas', 'Capa roja', 'Escudo']
    },
    censoredSynopsis: {
      ca: 'Un rei guerrer lidera una petita tropa d’elit grega al pas estret de les Termòpiles per frenar l’immens exèrcit de l’emperador Xerxes en una batalla estilitzada com un còmic.',
      es: 'Un rey guerrero lidera una pequeña tropa de élite griega en las Termópilas para frenar al inmenso ejército de Jerjes en una batalla estilizada como un cómic.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Això és [████]!!» (donant una puntada de peu al pit cap a un pou) / «Avui soparem a l’infern!»',
      es: '«¡Esto es [████]!!» (dando una patada al pecho hacia un pozo) / «¡Hoy cenaremos en el infierno!»'
    },
    iconicHint: {
      ca: 'Càmera lenta extrema, una pluja de fletxes que tapa el sol («Llavors lluitarem a l’ombra») i abdominals marcats.',
      es: 'Cámara lenta extrema, lluvia de flechas que tapa el sol («Lucharemos a la sombra») y cascos de bronce.'
    }
  },
  {
    id: 'matrix-guardian',
    tmdbId: 118340,
    year: 2014,
    decade: '2010s',
    runtimeMin: 121,
    genres: ['scifi', 'action', 'comedy', 'adventure'],
    tier: 'blockbuster',
    director: 'James Gunn',
    cast: [
      { name: 'Chris Pratt', knownFor: [{ titleCa: 'Jurassic World', titleEs: 'Jurassic World', year: 2015 }, { titleCa: 'Super Mario Bros.', titleEs: 'Super Mario Bros.', year: 2023 }] },
      { name: 'Zoe Saldaña', knownFor: [{ titleCa: 'Avatar', titleEs: 'Avatar', year: 2009 }, { titleCa: 'Star Trek', titleEs: 'Star Trek', year: 2009 }] },
      { name: 'Bradley Cooper', knownFor: [{ titleCa: 'Ha nascut una estrella', titleEs: 'Ha nacido una estrella', year: 2018 }, { titleCa: 'Ressaca a Las Vegas', titleEs: 'Resacón en Las Vegas', year: 2009 }] }
    ],
    title: { ca: 'Guardians de la Galàxia', es: 'Guardianes de la Galaxia', original: 'Guardians of the Galaxy' },
    taboo: {
      ca: ['Groot', 'Ós rentador', 'Walkman', 'Star-Lord', 'Marvel'],
      es: ['Groot', 'Mapache', 'Walkman', 'Star-Lord', 'Marvel']
    },
    censoredSynopsis: {
      ca: 'Cinc inadaptats intergalàctics que es coneixen a una presó espacial —un saquejador, una assassina verda, un arbre vivent, un animal armat i un guerrer literal— han d’impedir que un fanàtic destrueixi un planeta.',
      es: 'Cinco inadaptados intergalácticos que se conocen en prisión —un saqueador, una asesina verde, un árbol viviente, un animal armado y un guerrero literal— deben salvar un planeta.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Hooked on a Feeling (Ooga-Chaka!)» / «Jo soc [████]!» / Desafiar el malvat a un duel de ball!',
      es: '«Hooked on a Feeling (¡Ooga-Chaka!)» / «¡Yo soy [████]!» / ¡Retar al villano a un duelo de baile!'
    },
    iconicHint: {
      ca: 'Una cinta de casset anomenada «Awesome Mix Vol. 1» i una planteta ballant dins d’un test.',
      es: 'Una cinta de casete llamada «Awesome Mix Vol. 1» y una plantita bailando en una maceta.'
    }
  },
  {
    id: 'hangover',
    tmdbId: 18785,
    year: 2009,
    decade: '2000s',
    runtimeMin: 100,
    genres: ['comedy'],
    tier: 'blockbuster',
    director: 'Todd Phillips',
    cast: [
      { name: 'Bradley Cooper', knownFor: [{ titleCa: 'El costat bo de les coses', titleEs: 'El lado bueno de las cosas', year: 2012 }, { titleCa: 'Ha nascut una estrella', titleEs: 'Ha nacido una estrella', year: 2018 }] },
      { name: 'Ed Helms', knownFor: [{ titleCa: 'The Office', titleEs: 'The Office', year: 2006 }, { titleCa: 'Som els Miller', titleEs: 'Somos los Miller', year: 2013 }] },
      { name: 'Zach Galifianakis', knownFor: [{ titleCa: 'Sortida de comptes', titleEs: 'Salidos de cuentas', year: 2010 }, { titleCa: 'Birdman', titleEs: 'Birdman', year: 2014 }] }
    ],
    title: { ca: 'Ressaca a Las Vegas', es: 'Resacón en Las Vegas', original: 'The Hangover' },
    taboo: {
      ca: ['Comiat', 'Tigre', 'Nadó', 'Dent', 'Casament'],
      es: ['Despedida', 'Tigre', 'Bebé', 'Diente', 'Boda']
    },
    censoredSynopsis: {
      ca: 'Tres amics es desperten en una suite destrossada de Nevada sense recordar res de la nit anterior, amb una gallina al saló, un animal salvatge al bany i sense el nuvi que es casa l’endemà.',
      es: 'Tres amigos despiertan en una suite destrozada de Nevada sin recordar la noche anterior, con una gallina en el salón, un felino en el baño y sin el novio que se casa al día siguiente.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Mike Tyson cantant «In the Air Tonight» abans de donar un cop de puny!',
      es: '¡Mike Tyson cantando «In the Air Tonight» antes de soltar un puñetazo!'
    },
    iconicHint: {
      ca: 'Un nadó amb ulleres de sol, un matalàs clavat a una estàtua i les fotos finals dels crèdits.',
      es: 'Un bebé con gafas de sol, un colchón clavado en una estatua y las fotos finales de los créditos.'
    }
  },
  {
    id: 'schindlers-list',
    tmdbId: 424,
    year: 1993,
    decade: '1990s',
    runtimeMin: 195,
    genres: ['drama'],
    tier: 'blockbuster',
    director: 'Steven Spielberg',
    cast: [
      { name: 'Liam Neeson', knownFor: [{ titleCa: 'Love Actually', titleEs: 'Love Actually', year: 2003 }, { titleCa: 'Star Wars: Episodi I', titleEs: 'Star Wars: Episodio I', year: 1999 }] },
      { name: 'Ben Kingsley', knownFor: [{ titleCa: 'Shutter Island', titleEs: 'Shutter Island', year: 2010 }, { titleCa: 'Gandhi', titleEs: 'Gandhi', year: 1982 }] },
      { name: 'Ralph Fiennes', knownFor: [{ titleCa: 'El gran hotel Budapest', titleEs: 'El gran hotel Budapest', year: 2014 }, { titleCa: 'Harry Potter', titleEs: 'Harry Potter', year: 2005 }] }
    ],
    title: { ca: 'La llista de Schindler', es: 'La lista de Schindler', original: "Schindler's List" },
    taboo: {
      ca: ['Nazis', 'Fàbrica', 'Jueus', 'Blanc i negre', 'Abric vermell'],
      es: ['Nazis', 'Fábrica', 'Judíos', 'Blanco y negro', 'Abrigo rojo']
    },
    censoredSynopsis: {
      ca: 'Durant la Segona Guerra Mundial a Cracòvia, un empresari alemany oportunista acaba gastant tota la seva fortuna per contractar i salvar més de mil treballadors dels camps d’extermini.',
      es: 'Durante la Segunda Guerra Mundial en Cracovia, un empresario alemán oportunista acaba gastando toda su fortuna para contratar y salvar a más de mil trabajadores del exterminio.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Solo de violí commovedor de John Williams / «Qui salva una vida, salva el món sencer.»',
      es: 'Solo de violín conmovedor de John Williams / «Quien salva una vida, salva el mundo entero.»'
    },
    iconicHint: {
      ca: 'Una pel·lícula rodada gairebé sencera sense color excepte una nena petita caminant pel carrer.',
      es: 'Una película rodada casi entera sin color excepto una niña pequeña caminando por la calle.'
    }
  },
  {
    id: 'dead-poets',
    tmdbId: 207,
    year: 1989,
    decade: '1980s',
    runtimeMin: 128,
    genres: ['drama'],
    tier: 'blockbuster',
    director: 'Peter Weir',
    cast: [
      { name: 'Robin Williams', knownFor: [{ titleCa: 'El indomable Will Hunting', titleEs: 'El indomable Will Hunting', year: 1997 }, { titleCa: 'Jumanji', titleEs: 'Jumanji', year: 1995 }] },
      { name: 'Ethan Hawke', knownFor: [{ titleCa: 'Abans de l’alba', titleEs: 'Antes del amanecer', year: 1995 }, { titleCa: 'Boyhood', titleEs: 'Boyhood', year: 2014 }] },
      { name: 'Robert Sean Leonard', knownFor: [{ titleCa: 'House', titleEs: 'House', year: 2004 }, { titleCa: 'Molt soroll per no res', titleEs: 'Mucho ruido y pocas nueces', year: 1993 }] }
    ],
    title: { ca: 'El club dels poetes morts', es: 'El club de los poetas muertos', original: 'Dead Poets Society' },
    taboo: {
      ca: ['Professor', 'Pupitre', 'Carpe Diem', 'Internat', 'Poesia'],
      es: ['Profesor', 'Pupitre', 'Carpe Diem', 'Internado', 'Poesía']
    },
    censoredSynopsis: {
      ca: 'Un docent de literatura poc convencional inspira els alumnes d’un estricte col·legi masculí de 1959 a arrencar les pàgines del manual, pensar per si mateixos i ressuscitar una societat secreta.',
      es: 'Un docente de literatura poco convencional inspira a los alumnos de un estricto internado de 1959 a arrancar páginas del manual, pensar por sí mismos y revivir una sociedad secreta.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Oh, capità, el meu capità!» (enfilant-se dret damunt d’una taula d’aula)',
      es: '«¡Oh, capitán, mi capitán!» (subiéndose de pie sobre una mesa del aula)'
    },
    iconicHint: {
      ca: 'Llegir versos de nit en una cova del bosc i una corona de branques d’una obra de Shakespeare.',
      es: 'Leer versos de noche en una cueva del bosque y una corona de ramas de una obra de Shakespeare.'
    }
  },
  {
    id: 'good-will-hunting',
    tmdbId: 489,
    year: 1997,
    decade: '1990s',
    runtimeMin: 126,
    genres: ['drama', 'romance'],
    tier: 'blockbuster',
    director: 'Gus Van Sant',
    cast: [
      { name: 'Matt Damon', knownFor: [{ titleCa: 'Mart (The Martian)', titleEs: 'Marte (The Martian)', year: 2015 }, { titleCa: 'Infiltrats', titleEs: 'Infiltrados', year: 2006 }] },
      { name: 'Robin Williams', knownFor: [{ titleCa: 'El club dels poetes morts', titleEs: 'El club de los poetas muertos', year: 1989 }, { titleCa: 'Mrs. Doubtfire', titleEs: 'Señora Doubtfire', year: 1993 }] },
      { name: 'Ben Affleck', knownFor: [{ titleCa: 'Argo', titleEs: 'Argo', year: 2012 }, { titleCa: 'Perduda (Gone Girl)', titleEs: 'Perdida', year: 2014 }] }
    ],
    title: { ca: 'El indomable Will Hunting', es: 'El indomable Will Hunting', original: 'Good Will Hunting' },
    taboo: {
      ca: ['Matemàtiques', 'Pissarra', 'Netejador', 'Psicòleg', 'Boston'],
      es: ['Matemáticas', 'Pizarra', 'Limpiador', 'Psicólogo', 'Boston']
    },
    censoredSynopsis: {
      ca: 'Un jove rebel que frega els passadissos del MIT resol en secret una equació impossible i, per evitar la presó, ha de fer sessions de teràpia amb un professor vidu que l’ajuda a obrir-se al món.',
      es: 'Un joven rebelde que friega los pasillos del MIT resuelve en secreto una ecuación imposible y, para evitar la cárcel, debe acudir a terapia con un profesor viudo.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«No és culpa teva... No és culpa teva.» / «T’agraden les pomes?»',
      es: '«No es culpa tuya... No es culpa tuya.» / «¿Te gustan las manzanas?»'
    },
    iconicHint: {
      ca: 'Una conversa inoblidable asseguts en un banc del parc i una nota que diu «He d’anar a veure una noia».',
      es: 'Una charla inolvidable en un banco del parque y una nota que dice «Tengo que ir a ver a una chica».'
    }
  },
  {
    id: 'rocky-bohemian-rock-et-apollo13',
    tmdbId: 568,
    year: 1995,
    decade: '1990s',
    runtimeMin: 140,
    genres: ['drama', 'adventure'],
    tier: 'blockbuster',
    director: 'Ron Howard',
    cast: [
      { name: 'Tom Hanks', knownFor: [{ titleCa: 'Nàufrag', titleEs: 'Náufrago', year: 2000 }, { titleCa: 'Forrest Gump', titleEs: 'Forrest Gump', year: 1994 }] },
      { name: 'Kevin Bacon', knownFor: [{ titleCa: 'Footloose', titleEs: 'Footloose', year: 1984 }, { titleCa: 'Mystic River', titleEs: 'Mystic River', year: 2003 }] },
      { name: 'Ed Harris', knownFor: [{ titleCa: 'El xou de Truman', titleEs: 'El show de Truman', year: 1998 }, { titleCa: 'La Roca', titleEs: 'La Roca', year: 1996 }] }
    ],
    title: { ca: 'Apol·lo 13', es: 'Apolo 13', original: 'Apollo 13' },
    taboo: {
      ca: ['Lluna', 'Houston', 'Astronautes', 'Explosió', 'NASA'],
      es: ['Luna', 'Houston', 'Astronautas', 'Explosión', 'NASA']
    },
    censoredSynopsis: {
      ca: 'El 1970, una avaria greu en un tanc d’oxigen obliga tres viatgers espacials a avortar l’allunatge i a improvisar un retorn desesperat cap a la Terra amb els enginyers del control de missió.',
      es: 'En 1970, una avería grave en un tanque de oxígeno obliga a tres viajeros espaciales a abortar el alunizaje e improvisar un regreso desesperado con el control de misión.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«[████], tenim un problema!» / «Fracassar no és una opció!»',
      es: '«¡[████], tenemos un problema!» / «¡Fracasar no es una opción!»'
    },
    iconicHint: {
      ca: 'Encaixar un filtre quadrat en un forat rodó amb bosses de plàstic, cartró i cinta adhesiva.',
      es: 'Encajar un filtro cuadrado en un agujero redondo con bolsas de plástico, cartón y cinta.'
    }
  },
  {
    id: 'terminator-avatar-twilight',
    tmdbId: 8966,
    year: 2008,
    decade: '2000s',
    runtimeMin: 122,
    genres: ['romance', 'fantasy', 'drama'],
    tier: 'blockbuster',
    director: 'Catherine Hardwicke',
    cast: [
      { name: 'Kristen Stewart', knownFor: [{ titleCa: 'Spencer', titleEs: 'Spencer', year: 2021 }, { titleCa: 'Blancaneus i la llegenda del caçador', titleEs: 'Blancanieves y la leyenda del cazador', year: 2012 }] },
      { name: 'Robert Pattinson', knownFor: [{ titleCa: 'The Batman', titleEs: 'The Batman', year: 2022 }, { titleCa: 'El far', titleEs: 'El faro', year: 2019 }] },
      { name: 'Taylor Lautner', knownFor: [{ titleCa: 'Sense sortida', titleEs: 'Sin salida', year: 2011 }, { titleCa: 'Dia de Sant Valentí', titleEs: 'Historias de San Valentín', year: 2010 }] }
    ],
    title: { ca: 'Crepuscle', es: 'Crepúsculo', original: 'Twilight' },
    taboo: {
      ca: ['Vampir', 'Bella', 'Edward', 'Llops', 'Brillar'],
      es: ['Vampiro', 'Bella', 'Edward', 'Lobos', 'Brillar']
    },
    censoredSynopsis: {
      ca: 'Una adolescent es muda a un poble plujós del nord-oest dels EUA on s’enamora d’un company d’institut pàl·lid i misteriós que li salva la vida aturant una furgoneta amb una mà.',
      es: 'Una adolescente se muda a un pueblo lluvioso del noroeste de EE. UU. donde se enamora de un compañero pálido y misterioso que le salva la vida parando una furgoneta con una mano.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Aquesta és la pell d’un assassí!» / Partit de beisbol sota una tempesta amb música de Muse.',
      es: '«¡Esta es la piel de un asesino!» / Partido de béisbol bajo una tormenta con música de Muse.'
    },
    iconicHint: {
      ca: 'Una pell que centelleja com diamants al sol, una poma vermella entre les mans i un Volvo platejat.',
      es: 'Una piel que destella como diamantes al sol, una manzana roja entre las manos y un Volvo plateado.'
    }
  },
  {
    id: 'black-panther',
    tmdbId: 284054,
    year: 2018,
    decade: '2010s',
    runtimeMin: 134,
    genres: ['action', 'scifi', 'adventure'],
    tier: 'blockbuster',
    director: 'Ryan Coogler',
    cast: [
      { name: 'Chadwick Boseman', knownFor: [{ titleCa: 'La mare del blues', titleEs: 'La madre del blues', year: 2020 }, { titleCa: '42', titleEs: '42', year: 2013 }] },
      { name: 'Michael B. Jordan', knownFor: [{ titleCa: 'Creed', titleEs: 'Creed', year: 2015 }, { titleCa: 'Fruitvale Station', titleEs: 'Fruitvale Station', year: 2013 }] },
      { name: 'Lupita Nyong’o', knownFor: [{ titleCa: 'Robot salvatge', titleEs: 'Robot salvaje', year: 2024 }, { titleCa: 'Nosaltres (Us)', titleEs: 'Nosotros', year: 2019 }] }
    ],
    title: { ca: 'Black Panther', es: 'Black Panther', original: 'Black Panther', aliases: ['Pantera Negra'] },
    taboo: {
      ca: ['Wakanda', 'Vibranium', 'Rei', 'Marvel', 'Àfrica'],
      es: ['Wakanda', 'Vibranium', 'Rey', 'Marvel', 'África']
    },
    censoredSynopsis: {
      ca: 'Després de la mort del seu pare, el jove monarca d’una nació africana tecnològicament oculta al món ha de defensar el tron davant d’un cosí exiliat que vol compartir les seves armes.',
      es: 'Tras la muerte de su padre, el joven monarca de una nación africana tecnológicamente oculta al mundo debe defender el trono frente a un primo exiliado que quiere usar sus armas.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Creuar els braços en X sobre el pit cridant «[████] per sempre!!»',
      es: 'Cruzar los brazos en X sobre el pecho gritando «¡[████] por siempre!!»'
    },
    iconicHint: {
      ca: 'Un duel ritual en una cascada, un vestit que absorbeix energia violeta i una científica germana petita.',
      es: 'Un duelo ritual en una cascada, un traje que absorbe energía violeta y una hermana científica.'
    }
  },
  {
    id: 'gone-girl',
    tmdbId: 210577,
    year: 2014,
    decade: '2010s',
    runtimeMin: 149,
    genres: ['thriller', 'drama'],
    tier: 'blockbuster',
    director: 'David Fincher',
    cast: [
      { name: 'Ben Affleck', knownFor: [{ titleCa: 'Argo', titleEs: 'Argo', year: 2012 }, { titleCa: 'El indomable Will Hunting', titleEs: 'El indomable Will Hunting', year: 1997 }] },
      { name: 'Rosamund Pike', knownFor: [{ titleCa: 'Orgull i prejudici', titleEs: 'Orgullo y prejuicio', year: 2005 }, { titleCa: 'I Care a Lot', titleEs: 'I Care a Lot', year: 2020 }] },
      { name: 'Neil Patrick Harris', knownFor: [{ titleCa: 'Com vaig conèixer la vostra mare', titleEs: 'Cómo conocí a vuestra madre', year: 2005 }, { titleCa: 'Starship Troopers', titleEs: 'Starship Troopers', year: 1997 }] }
    ],
    title: { ca: 'Perduda', es: 'Perdida', original: 'Gone Girl' },
    taboo: {
      ca: ['Esposa', 'Desaparició', 'Diari', 'Aniversari', 'Mentida'],
      es: ['Esposa', 'Desaparición', 'Diario', 'Aniversario', 'Mentira']
    },
    censoredSynopsis: {
      ca: 'El matí del seu cinquè aniversari de boda, una dona desapareix deixant pistes d’una gimcana i tota la premsa sospita del marit... fins que la història fa un gir radical a mitja pel·lícula.',
      es: 'La mañana de su quinto aniversario de boda, una mujer desaparece dejando pistas de una gincana y toda la prensa sospecha del marido... hasta un giro radical a mitad del film.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'El famós monòleg sobre la «Cool Girl» mentre condueix per l’autopista.',
      es: 'El famoso monólogo sobre la «Chica Guay (Cool Girl)» mientras conduce por la autopista.'
    },
    iconicHint: {
      ca: 'Un somriure incòmode davant d’un cartell de desapareguda i uns llibres infantils anomenats «Amazing Amy».',
      es: 'Una sonrisa incómoda ante un cartel de desaparecida y unos libros infantiles llamados «Amazing Amy».'
    }
  },
  {
    id: 'casino-royale',
    tmdbId: 36557,
    year: 2006,
    decade: '2000s',
    runtimeMin: 144,
    genres: ['action', 'thriller'],
    tier: 'blockbuster',
    director: 'Martin Campbell',
    cast: [
      { name: 'Daniel Craig', knownFor: [{ titleCa: 'Skyfall', titleEs: 'Skyfall', year: 2012 }, { titleCa: 'Punyalades per l’esquena', titleEs: 'Puñales por la espalda', year: 2019 }] },
      { name: 'Eva Green', knownFor: [{ titleCa: 'Els somiadors', titleEs: 'Soñadores', year: 2003 }, { titleCa: 'El regne del cel', titleEs: 'El reino de los cielos', year: 2005 }] },
      { name: 'Mads Mikkelsen', knownFor: [{ titleCa: 'Una altra ronda', titleEs: 'Otra ronda', year: 2020 }, { titleCa: 'La caça', titleEs: 'La caza', year: 2012 }] }
    ],
    title: { ca: 'Casino Royale', es: 'Casino Royale', original: 'Casino Royale' },
    taboo: {
      ca: ['Pòquer', 'James Bond', '007', 'Montenegro', 'Martini'],
      es: ['Póker', 'James Bond', '007', 'Montenegro', 'Martini']
    },
    censoredSynopsis: {
      ca: 'En la seva primera missió amb llicència per matar, un espia britànic ha de derrotar en una partida milionària de cartes el banquer dels terroristes mentre s’enamora de la tresorera que controla els fons.',
      es: 'En su primera misión con licencia para matar, un espía británico debe derrotar en una partida millonaria de cartas al banquero de los terroristas mientras se enamora de la tesorera.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Remenat o agitat?» — «Li sembla que m’importa?!» / Persecució inicial de parkour per grues!',
      es: '«¿Mezclado o agitado?» — «¿Le parece que me importa?!» / ¡Persecución inicial de parkour por grúas!'
    },
    iconicHint: {
      ca: 'Un malvat que plora sang per un ull, un desfibril·lador a la guantera del cotxe i un edifici que s’enfonsa a Venècia.',
      es: 'Un villano que llora sangre por un ojo, un desfibrilador en la guantera y un edificio hundiéndose en Venecia.'
    }
  },
  {
    id: 'sixth-sense-memento',
    tmdbId: 77,
    year: 2000,
    decade: '2000s',
    runtimeMin: 113,
    genres: ['thriller', 'drama'],
    tier: 'blockbuster',
    director: 'Christopher Nolan',
    cast: [
      { name: 'Guy Pearce', knownFor: [{ titleCa: 'L.A. Confidential', titleEs: 'L.A. Confidential', year: 1997 }, { titleCa: 'El discurs del rei', titleEs: 'El discurso del rey', year: 2010 }] },
      { name: 'Carrie-Anne Moss', knownFor: [{ titleCa: 'Matrix', titleEs: 'Matrix', year: 1999 }, { titleCa: 'Chocolat', titleEs: 'Chocolat', year: 2000 }] },
      { name: 'Joe Pantoliano', knownFor: [{ titleCa: 'Matrix', titleEs: 'Matrix', year: 1999 }, { titleCa: 'Els Goonies', titleEs: 'Los Goonies', year: 1985 }] }
    ],
    title: { ca: 'Memento', es: 'Memento', original: 'Memento' },
    taboo: {
      ca: ['Memòria', 'Tatuatges', 'Polaroid', 'Enrere', 'Oblidar'],
      es: ['Memoria', 'Tatuajes', 'Polaroid', 'Atrás', 'Olvidar']
    },
    censoredSynopsis: {
      ca: 'Un home incapaç de crear nous records de més d’uns minuts fa servir notes, fotos instantànies i pistes gravades a la pell per buscar l’assassí de la seva esposa en una narració explicada al revés.',
      es: 'Un hombre incapaz de crear nuevos recuerdos de más de unos minutos usa notas, fotos instantáneas y pistas en su piel para buscar al asesino de su esposa en una historia contada al revés.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«No et creguis les seves mentides» escrit al dors d’una foto / «Recorda Sammy Jankis.»',
      es: '«No te creas sus mentiras» escrito detrás de una foto / «Recuerda a Sammy Jankis.»'
    },
    iconicHint: {
      ca: 'Escenes en color que retrocedeixen en el temps i escenes en blanc i negre que avancen fins a trobar-se.',
      es: 'Escenas en color que retroceden en el tiempo y escenas en blanco y negro que avanzan hasta cruzarse.'
    }
  },
  {
    id: 'prestige',
    tmdbId: 1124,
    year: 2006,
    decade: '2000s',
    runtimeMin: 130,
    genres: ['thriller', 'drama', 'scifi'],
    tier: 'blockbuster',
    director: 'Christopher Nolan',
    cast: [
      { name: 'Hugh Jackman', knownFor: [{ titleCa: 'Logan', titleEs: 'Logan', year: 2017 }, { titleCa: 'El gran showman', titleEs: 'El gran showman', year: 2017 }] },
      { name: 'Christian Bale', knownFor: [{ titleCa: 'El cavaller fosc', titleEs: 'El caballero oscuro', year: 2008 }, { titleCa: 'Ford v Ferrari', titleEs: 'Le Mans ’66', year: 2019 }] },
      { name: 'Scarlett Johansson', knownFor: [{ titleCa: 'Els Venjadors', titleEs: 'Los Vengadores', year: 2012 }, { titleCa: 'Lost in Translation', titleEs: 'Lost in Translation', year: 2003 }] }
    ],
    title: { ca: 'El truc final', es: 'El truco final (El prestigio)', original: 'The Prestige', aliases: ['El prestigio'] },
    taboo: {
      ca: ['Mags', 'Il·lusionisme', 'Bessons', 'Tesla', 'Barrets'],
      es: ['Magos', 'Ilusionismo', 'Gemelos', 'Tesla', 'Sombreros']
    },
    censoredSynopsis: {
      ca: 'Al Londres victorià, dos antics companys d’espectacle es converteixen en rivals obsessius disposats a sabotejar-se i sacrificar-ho tot per crear la teletransportació perfecta sobre l’escenari.',
      es: 'En el Londres victoriano, dos antiguos compañeros de escenario se vuelven rivales obsesivos dispuestos a sabotearse y sacrificarlo todo por crear la teletransportación perfecta.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Esteu mirant atentament?» / «Tot acte consta de tres parts: la promesa, el gir i el prestigi.»',
      es: '«¿Estáis mirando atentamente?» / «Todo acto tiene tres partes: la promesa, el giro y el prestigio.»'
    },
    iconicHint: {
      ca: 'Un bosc ple de barrets de copa idèntics, David Bowie fent d’inventor elèctric i un ocell dins una gàbia.',
      es: 'Un bosque lleno de sombreros de copa idénticos, David Bowie de inventor eléctrico y un pájaro.'
    }
  },
  {
    id: 'ghost-sixth-matrix-eternal-greatest',
    tmdbId: 316029,
    year: 2017,
    decade: '2010s',
    runtimeMin: 105,
    genres: ['musical', 'drama'],
    tier: 'blockbuster',
    director: 'Michael Gracey',
    cast: [
      { name: 'Hugh Jackman', knownFor: [{ titleCa: 'El truc final', titleEs: 'El truco final', year: 2006 }, { titleCa: 'Els miserables', titleEs: 'Los miserables', year: 2012 }] },
      { name: 'Zac Efron', knownFor: [{ titleCa: 'High School Musical', titleEs: 'High School Musical', year: 2006 }, { titleCa: 'El clan de ferro', titleEs: 'El clan de hierro', year: 2023 }] },
      { name: 'Zendaya', knownFor: [{ titleCa: 'Dune', titleEs: 'Dune', year: 2021 }, { titleCa: 'Spider-Man: Homecoming', titleEs: 'Spider-Man: Homecoming', year: 2017 }] }
    ],
    title: { ca: 'El gran showman', es: 'El gran showman', original: 'The Greatest Showman' },
    taboo: {
      ca: ['Circ', 'Barnum', 'Hugh Jackman', 'Trapezi', 'Musical'],
      es: ['Circo', 'Barnum', 'Hugh Jackman', 'Trapecio', 'Musical']
    },
    censoredSynopsis: {
      ca: 'Un somiador sense recursos del segle XIX reuneix artistes marginats i extraordinaris a Nova York per crear l’espectacle sota carpa més famós del món.',
      es: 'Un soñador sin recursos del siglo XIX reúne a artistas marginados y extraordinarios en Nueva York para crear el espectáculo bajo carpa más famoso del mundo.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Taral·leja «This Is Me», «The Greatest Show» o «Rewrite the Stars» (amb cordes al trapezi)!',
      es: '¡Tararea «This Is Me», «The Greatest Show» o «Rewrite the Stars» (volando en trapecio)!'
    },
    iconicHint: {
      ca: 'Una dona barbuda, un ball de gots en una barra de bar i una jaqueta vermella amb barret de copa.',
      es: 'Una mujer barbuda, un baile con chupitos en una barra de bar y casaca roja con chistera.'
    }
  },
  {
    id: 'back-matrix-rocky-jaws-blade2049',
    tmdbId: 335984,
    year: 2017,
    decade: '2010s',
    runtimeMin: 164,
    genres: ['scifi', 'drama', 'thriller'],
    tier: 'blockbuster',
    director: 'Denis Villeneuve',
    cast: [
      { name: 'Ryan Gosling', knownFor: [{ titleCa: 'La La Land', titleEs: 'La La Land', year: 2016 }, { titleCa: 'Drive', titleEs: 'Drive', year: 2011 }] },
      { name: 'Harrison Ford', knownFor: [{ titleCa: 'Star Wars', titleEs: 'Star Wars', year: 1977 }, { titleCa: 'A la recerca de l’arca perduda', titleEs: 'En busca del arca perdida', year: 1981 }] },
      { name: 'Ana de Armas', knownFor: [{ titleCa: 'Punyalades per l’esquena', titleEs: 'Puñales por la espalda', year: 2019 }, { titleCa: 'Blonde', titleEs: 'Blonde', year: 2022 }] }
    ],
    title: { ca: 'Blade Runner 2049', es: 'Blade Runner 2049', original: 'Blade Runner 2049' },
    taboo: {
      ca: ['Replicants', 'Futur', 'Holograma', 'Cavall', 'Gosling'],
      es: ['Replicantes', 'Futuro', 'Holograma', 'Caballo', 'Gosling']
    },
    censoredSynopsis: {
      ca: 'Trenta anys després dels fets originals, un oficial policial sintètic desenterra un secret sota un arbre mort que el porta a buscar un antic detectiu desaparegut a una Las Vegas taronja.',
      es: 'Treinta años después de los hechos originales, un oficial sintético desentierra un secreto bajo un árbol muerto que lo lleva a buscar a un antiguo detective en una Las Vegas naranja.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Cèl·lules entrellaçades dins de cèl·lules entrellaçades...» / Un anunci gegant rosa sota la pluja.',
      es: '«Células entrelazadas dentro de células entrelazadas...» / Un anuncio holográfico gigante rosa.'
    },
    iconicHint: {
      ca: 'Un cavallet de fusta tallat amb una data gravada i estirar-se sota la neu al final.',
      es: 'Un caballito de madera tallado con una fecha grabada y tumbarse bajo la nieve al final.'
    }
  },
  {
    id: 'social-network',
    tmdbId: 37799,
    year: 2010,
    decade: '2010s',
    runtimeMin: 120,
    genres: ['drama'],
    tier: 'blockbuster',
    director: 'David Fincher',
    cast: [
      { name: 'Jesse Eisenberg', knownFor: [{ titleCa: 'Zombieland', titleEs: 'Bienvenidos a Zombieland', year: 2009 }, { titleCa: 'Ara em veus', titleEs: 'Ahora me ves', year: 2013 }] },
      { name: 'Andrew Garfield', knownFor: [{ titleCa: 'The Amazing Spider-Man', titleEs: 'The Amazing Spider-Man', year: 2012 }, { titleCa: 'Fins a l’últim home', titleEs: 'Hasta el último hombre', year: 2016 }] },
      { name: 'Justin Timberlake', knownFor: [{ titleCa: 'In Time', titleEs: 'In Time', year: 2011 }, { titleCa: 'Trolls', titleEs: 'Trolls', year: 2016 }] }
    ],
    title: { ca: 'La xarxa social', es: 'La red social', original: 'The Social Network' },
    taboo: {
      ca: ['Facebook', 'Zuckerberg', 'Harvard', 'Internet', 'Bessons'],
      es: ['Facebook', 'Zuckerberg', 'Harvard', 'Internet', 'Gemelos']
    },
    censoredSynopsis: {
      ca: 'Una nit de tardor del 2003, un estudiant brillant i maldestre socialment programa una web universitària que es converteix en un fenomen mundial mentre perd el seu millor amic entre demandes judicials.',
      es: 'Una noche de otoño de 2003, un estudiante brillante programa una web universitaria que se vuelve fenómeno mundial mientras pierde a su mejor amigo entre demandas judiciales.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Un milió de dòlars no mola. Saps què mola? Mil milions de dòlars.» / «Treu el "The", queda més net.»',
      es: '«Un millón de dólares no mola. ¿Sabes qué mola? Mil millones.» / «Quita el "The", queda más limpio.»'
    },
    iconicHint: {
      ca: 'Xancletes a una reunió de Silicon Valley, una regata de rem i actualitzar la pantalla sense parar al final.',
      es: 'Chanclas en una reunión de Silicon Valley, una regata de remo y pulsar F5 al final.'
    }
  },
  {
    id: 'indiana-matrix-arrival',
    tmdbId: 329865,
    year: 2016,
    decade: '2010s',
    runtimeMin: 116,
    genres: ['scifi', 'drama'],
    tier: 'blockbuster',
    director: 'Denis Villeneuve',
    cast: [
      { name: 'Amy Adams', knownFor: [{ titleCa: 'Encantada', titleEs: 'Encantada', year: 2007 }, { titleCa: 'La gran estafa americana', titleEs: 'La gran estafa americana', year: 2013 }] },
      { name: 'Jeremy Renner', knownFor: [{ titleCa: 'En terra hostil', titleEs: 'En tierra hostil', year: 2008 }, { titleCa: 'Els Venjadors', titleEs: 'Los Vengadores', year: 2012 }] },
      { name: 'Forest Whitaker', knownFor: [{ titleCa: 'L’últim rei d’Escòcia', titleEs: 'El último rey de Escocia', year: 2006 }, { titleCa: 'Rogue One', titleEs: 'Rogue One', year: 2016 }] }
    ],
    title: { ca: 'L’arribada', es: 'La llegada', original: 'Arrival' },
    taboo: {
      ca: ['Alienígenes', 'Idioma', 'Cercles', 'Naus', 'Lingüista'],
      es: ['Alienígenas', 'Idioma', 'Círculos', 'Naves', 'Lingüista']
    },
    censoredSynopsis: {
      ca: 'Quan dotze objectes negres gegants en forma de closca s’aturen arreu del planeta, l’exèrcit recluta una experta en llengües per desxifrar el seu sistema d’escriptura i evitar una guerra global.',
      es: 'Cuando doce objetos negros gigantes se posan por el planeta, el ejército recluta a una experta en lenguas para descifrar su escritura y evitar una guerra global.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Quin és el vostre propòsit a la Terra?» escrit amb retolador en una pissarra blanca davant un vidre.',
      es: '«¿Cuál es vuestro propósito en la Tierra?» escrito con rotulador en una pizarra blanca.'
    },
    iconicHint: {
      ca: 'Anells de tinta negra que recorden taques de cafè, un canari dins d’una gàbia i percebre el temps en cercle.',
      es: 'Anillos de tinta negra que parecen manchas de café, un canario en una jaula y percibir el tiempo sin principio ni fin.'
    }
  },
  {
    id: 'zombieland',
    tmdbId: 19908,
    year: 2009,
    decade: '2000s',
    runtimeMin: 88,
    genres: ['comedy', 'action'],
    tier: 'blockbuster',
    director: 'Ruben Fleischer',
    cast: [
      { name: 'Jesse Eisenberg', knownFor: [{ titleCa: 'La xarxa social', titleEs: 'La red social', year: 2010 }, { titleCa: 'Ara em veus', titleEs: 'Ahora me ves', year: 2013 }] },
      { name: 'Woody Harrelson', knownFor: [{ titleCa: 'Els jocs de la fam', titleEs: 'Los juegos del hambre', year: 2012 }, { titleCa: 'True Detective', titleEs: 'True Detective', year: 2014 }] },
      { name: 'Emma Stone', knownFor: [{ titleCa: 'La La Land', titleEs: 'La La Land', year: 2016 }, { titleCa: 'Pobres criatures', titleEs: 'Pobres criaturas', year: 2023 }] }
    ],
    title: { ca: 'Zombieland', es: 'Bienvenidos a Zombieland', original: 'Zombieland' },
    taboo: {
      ca: ['Zombis', 'Regles', 'Twinkie', 'Parc d’atraccions', 'Bill Murray'],
      es: ['Zombis', 'Reglas', 'Twinkie', 'Parque de atracciones', 'Bill Murray']
    },
    censoredSynopsis: {
      ca: 'Quatre supervivents que fan servir noms de ciutats —un universitari poruc amb una llista de normes, un tipus dur i dues germanes estafadores— creuen els EUA en plena apocalipsi.',
      es: 'Cuatro supervivientes que usan nombres de ciudades —un universitario miedoso con una lista de normas, un tipo duro y dos hermanas— cruzan EE. UU. en pleno apocalipsis.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Regla número 1: Cardio. Regla número 2: Rematar sempre!»',
      es: '«Regla número 1: Cardio. Regla número 2: ¡Rematar siempre!»'
    },
    iconicHint: {
      ca: 'Buscar obsessivament l’últim pastisset groc del país i un cameo hilarant a la mansió d’un famós actor.',
      es: 'Buscar obsesivamente el último pastelito amarillo del país y un cameo hilarante en casa de un actor.'
    }
  },
  {
    id: 'million-dollar-baby',
    tmdbId: 70,
    year: 2004,
    decade: '2000s',
    runtimeMin: 132,
    genres: ['drama'],
    tier: 'blockbuster',
    director: 'Clint Eastwood',
    cast: [
      { name: 'Hilary Swank', knownFor: [{ titleCa: 'Boys Don’t Cry', titleEs: 'Boys Don’t Cry', year: 1999 }, { titleCa: 'P.S. I Love You', titleEs: 'Posdata: Te quiero', year: 2007 }] },
      { name: 'Clint Eastwood', knownFor: [{ titleCa: 'Gran Torino', titleEs: 'Gran Torino', year: 2008 }, { titleCa: 'Sense perdó', titleEs: 'Sin perdón', year: 1992 }] },
      { name: 'Morgan Freeman', knownFor: [{ titleCa: 'Cadena perpètua', titleEs: 'Cadena perpetua', year: 1994 }, { titleCa: 'Seven', titleEs: 'Seven', year: 1995 }] }
    ],
    title: { ca: 'Million Dollar Baby', es: 'Million Dollar Baby', original: 'Million Dollar Baby' },
    taboo: {
      ca: ['Boxa', 'Entrenador', 'Clint Eastwood', 'Ring', 'Tamboret'],
      es: ['Boxeo', 'Entrenador', 'Clint Eastwood', 'Ring', 'Taburete']
    },
    censoredSynopsis: {
      ca: 'Una cambrera de 31 anys tossuda convenç un veterà preparador d’un gimnàs humil perquè l’entreni, iniciant un ascens fulgurant cap al títol mundial abans d’un cop tràgic del destí.',
      es: 'Una camarera de 31 años obstinada convence a un veterano preparador de un gimnasio humilde para que la entrene, iniciando un ascenso fulgurante antes de un golpe trágico.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Mo cuishle» (el sobrenom gaèlic brodat a la bata verda: «el meu estimat, la meva sang»)',
      es: '«Mo cuishle» (el apodo gaélico bordado en la bata verde: «mi querido, mi sangre»)'
    },
    iconicHint: {
      ca: 'Menjar tarta de llimona, guardar sobres de restaurant per sopar i la regla d’or «Protegeix-te en tot moment».',
      es: 'Comer tarta de limón, guardar sobras del restaurante y la regla de «Protégete en todo momento».'
    }
  },
  {
    id: 'gran-torino',
    tmdbId: 13223,
    year: 2008,
    decade: '2000s',
    runtimeMin: 116,
    genres: ['drama'],
    tier: 'blockbuster',
    director: 'Clint Eastwood',
    cast: [
      { name: 'Clint Eastwood', knownFor: [{ titleCa: 'Million Dollar Baby', titleEs: 'Million Dollar Baby', year: 2004 }, { titleCa: 'El bo, el lleig i el dolent', titleEs: 'El bueno, el feo y el malo', year: 1966 }] },
      { name: 'Bee Vang', knownFor: [{ titleCa: 'Sunset Stories', titleEs: 'Sunset Stories', year: 2012 }, { titleCa: 'Comedian', titleEs: 'Comedian', year: 2014 }] },
      { name: 'Ahney Her', knownFor: [{ titleCa: 'Night Club', titleEs: 'Night Club', year: 2011 }, { titleCa: 'Comfort', titleEs: 'Comfort', year: 2016 }] }
    ],
    title: { ca: 'Gran Torino', es: 'Gran Torino', original: 'Gran Torino' },
    taboo: {
      ca: ['Cotxe', 'Eastwood', 'Veins', 'Vell', 'Jardí'],
      es: ['Coche', 'Eastwood', 'Vecinos', 'Anciano', 'Césped']
    },
    censoredSynopsis: {
      ca: 'Un exsoldat vidu i malcarat de Detroit només estima el seu vehicle clàssic de 1972 fins que un noi veí d’origen hmong intenta robar-l’hi per pressió d’una banda i neix una amistat transformadora.',
      es: 'Un exsoldado viudo y gruñón de Detroit solo quiere a su vehículo clásico de 1972 hasta que un chico vecino intenta robárselo por presión de una banda y nace una amistad.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Fora de la meva gespa!» / Apuntar amb els dits com una pistola abans de posar la mà a la butxaca.',
      es: '«¡Fuera de mi césped!» / Apuntar con los dedos como una pistola antes de meter la mano en la chaqueta.'
    },
    iconicHint: {
      ca: 'Un encenedor Zippo, una perruqueria de barri on s’insulten per afecte i un testament sorpresa.',
      es: 'Un mechero Zippo, una barbería donde se insultan con cariño y un testamento sorpresa.'
    }
  },
  {
    id: 'top-gun-maverick',
    tmdbId: 361743,
    year: 2022,
    decade: '2020s',
    runtimeMin: 130,
    genres: ['action', 'drama'],
    tier: 'blockbuster',
    director: 'Joseph Kosinski',
    cast: [
      { name: 'Tom Cruise', knownFor: [{ titleCa: 'Top Gun', titleEs: 'Top Gun', year: 1986 }, { titleCa: 'Missió: Impossible', titleEs: 'Misión: Imposible', year: 1996 }] },
      { name: 'Miles Teller', knownFor: [{ titleCa: 'Whiplash', titleEs: 'Whiplash', year: 2014 }, { titleCa: 'Els quatre fantàstics', titleEs: 'Cuatro fantásticos', year: 2015 }] },
      { name: 'Jennifer Connelly', knownFor: [{ titleCa: 'Una ment meravellosa', titleEs: 'Una mente maravillosa', year: 2001 }, { titleCa: 'Rèquiem per un somni', titleEs: 'Réquiem por un sueño', year: 2000 }] }
    ],
    title: { ca: 'Top Gun: Maverick', es: 'Top Gun: Maverick', original: 'Top Gun: Maverick' },
    taboo: {
      ca: ['Avions', 'Tom Cruise', 'Mach 10', 'Rooster', 'Pilots'],
      es: ['Aviones', 'Tom Cruise', 'Mach 10', 'Rooster', 'Pilotos']
    },
    censoredSynopsis: {
      ca: 'Més de trenta anys després, un llegendari aviador torna a l’escola de combat com a instructor per preparar un grup de joves graduats —inclòs el fill del seu difunt amic— per a una missió gairebé suïcida.',
      es: 'Más de treinta años después, un legendario aviador regresa como instructor para preparar a jóvenes graduados —incluido el hijo de su difunto amigo— para una misión casi suicida.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«No pensis, només fes-ho!» / «Hold My Hand» de Lady Gaga i el piano de «Great Balls of Fire»!',
      es: '«¡No pienses, hazlo!» / «Hold My Hand» de Lady Gaga y el piano de «Great Balls of Fire»!'
    },
    iconicHint: {
      ca: 'Volar arran d’un canyó en 2 minuts i 15 segons i robar un vell F-14 de la neu per tornar al portaavions.',
      es: 'Volar raso por un cañón en 2 minutos 15 segundos y robar un viejo F-14 para volver al portaaviones.'
    }
  },
  {
    id: 'beautiful-mind',
    tmdbId: 453,
    year: 2001,
    decade: '2000s',
    runtimeMin: 135,
    genres: ['drama'],
    tier: 'blockbuster',
    director: 'Ron Howard',
    cast: [
      { name: 'Russell Crowe', knownFor: [{ titleCa: 'Gladiator', titleEs: 'Gladiator', year: 2000 }, { titleCa: 'L.A. Confidential', titleEs: 'L.A. Confidential', year: 1997 }] },
      { name: 'Jennifer Connelly', knownFor: [{ titleCa: 'Top Gun: Maverick', titleEs: 'Top Gun: Maverick', year: 2022 }, { titleCa: 'Rèquiem per un somni', titleEs: 'Réquiem por un sueño', year: 2000 }] },
      { name: 'Ed Harris', knownFor: [{ titleCa: 'El xou de Truman', titleEs: 'El show de Truman', year: 1998 }, { titleCa: 'Apol·lo 13', titleEs: 'Apolo 13', year: 1995 }] }
    ],
    title: { ca: 'Una ment meravellosa', es: 'Una mente maravillosa', original: 'A Beautiful Mind' },
    taboo: {
      ca: ['Matemàtic', 'Nobel', 'Esquizofrènia', 'John Nash', 'Finestra'],
      es: ['Matemático', 'Nobel', 'Esquizofrenia', 'John Nash', 'Ventana']
    },
    censoredSynopsis: {
      ca: 'Un geni de Princeton desenvolupa una teoria econòmica revolucionària mentre creu treballar desxifrant codis secrets en revistes per al govern, fins que descobreix que les seves visions no són reals.',
      es: 'Un genio de Princeton desarrolla una teoría económica revolucionaria mientras cree descifrar códigos secretos en revistas, hasta descubrir que sus compañeros no son reales.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«La nena mai no es fa gran...» (el moment en què descobreix la veritat)',
      es: '«La niña nunca crece...» (el momento en que descubre la verdad)'
    },
    iconicHint: {
      ca: 'Escriure fórmules sobre el vidre d’una finestra i la cerimònia dels bolígrafs damunt la taula de Princeton.',
      es: 'Escribir fórmulas en el cristal de una ventana y la ceremonia de las plumas sobre la mesa.'
    }
  },
  {
    id: 'catch-me-if-you-can',
    tmdbId: 640,
    year: 2002,
    decade: '2000s',
    runtimeMin: 141,
    genres: ['drama', 'comedy', 'thriller'],
    tier: 'blockbuster',
    director: 'Steven Spielberg',
    cast: [
      { name: 'Leonardo DiCaprio', knownFor: [{ titleCa: 'Titanic', titleEs: 'Titanic', year: 1997 }, { titleCa: 'El llop de Wall Street', titleEs: 'El lobo de Wall Street', year: 2013 }] },
      { name: 'Tom Hanks', knownFor: [{ titleCa: 'Forrest Gump', titleEs: 'Forrest Gump', year: 1994 }, { titleCa: 'Nàufrag', titleEs: 'Náufrago', year: 2000 }] },
      { name: 'Christopher Walken', knownFor: [{ titleCa: 'El caçador', titleEs: 'El cazador', year: 1978 }, { titleCa: 'Pulp Fiction', titleEs: 'Pulp Fiction', year: 1994 }] }
    ],
    title: { ca: 'Catch Me If You Can', es: 'Atrápame si puedes', original: 'Catch Me If You Can', aliases: ['Atrapa’m si pots'] },
    taboo: {
      ca: ['Estafador', 'Xecs', 'Pilot', 'FBI', 'Falsificar'],
      es: ['Estafador', 'Cheques', 'Piloto', 'FBI', 'Falsificar']
    },
    censoredSynopsis: {
      ca: 'Abans de fer els 19 anys, un jove carismàtic es fa passar per aviador de Pan Am, metge i advocat mentre falsifica milions en paper bancari, perseguit arreu del món per un agent tossut.',
      es: 'Antes de cumplir 19 años, un joven carismático se hace pasar por aviador de Pan Am, médico y abogado falsificando millones, perseguido por el mundo por un agente tenaz.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Dos ratolins van caure en una galleda de nata...» / «Toc-toc!» — «Qui hi ha?»',
      es: '«Dos ratones cayeron en un cubo de nata...» / «¡Toc-toc!» — «¿Quién es?»'
    },
    iconicHint: {
      ca: 'Enganxar enganxines de maquetes d’avions en xecs i trucar al policia cada nit de Nadal.',
      es: 'Pegar calcomanías de maquetas de aviones en cheques y llamar al agente cada Nochebuena.'
    }
  },
  {
    id: 'indiana-spider-avengers-deadpool',
    tmdbId: 293660,
    year: 2016,
    decade: '2010s',
    runtimeMin: 108,
    genres: ['action', 'comedy', 'scifi'],
    tier: 'blockbuster',
    director: 'Tim Miller',
    cast: [
      { name: 'Ryan Reynolds', knownFor: [{ titleCa: 'Free Guy', titleEs: 'Free Guy', year: 2021 }, { titleCa: 'La proposició', titleEs: 'La proposición', year: 2009 }] },
      { name: 'Morena Baccarin', knownFor: [{ titleCa: 'Homeland', titleEs: 'Homeland', year: 2011 }, { titleCa: 'Greenland', titleEs: 'Greenland', year: 2020 }] },
      { name: 'Ed Skrein', knownFor: [{ titleCa: 'Alita', titleEs: 'Alita', year: 2019 }, { titleCa: 'Transporter Legacy', titleEs: 'Transporter Legacy', year: 2015 }] }
    ],
    title: { ca: 'Deadpool', es: 'Deadpool', original: 'Deadpool' },
    taboo: {
      ca: ['Vermell', 'Superheroi', 'Ryan Reynolds', 'Xerraire', 'Katanes'],
      es: ['Rojo', 'Superhéroe', 'Ryan Reynolds', 'Bocazas', 'Katanas']
    },
    censoredSynopsis: {
      ca: 'Un mercenari sarcàstic sotmès a un experiment per curar-se adquireix regeneració instantània i persegueix el responsable amb un vestit ajustat mentre parla directament a la càmera.',
      es: 'Un mercenario sarcástico sometido a un experimento adquiere regeneración instantánea y persigue al responsable con un traje ajustado mientras habla directamente a la cámara.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Esforç màxim!» / Crèdits inicials burlescos a càmera lenta dins d’un cotxe bolcant!',
      es: '«¡Esfuerzo máximo!» / ¡Créditos iniciales burlones a cámara lenta dentro de un coche volcando!'
    },
    iconicHint: {
      ca: 'Una mà petita de nadó creixent de nou, un taxista anomenat Dopinder i bafarades trencant la quarta paret.',
      es: 'Una mano pequeña de bebé creciendo de nuevo, un taxista llamado Dopinder y romper la cuarta pared.'
    }
  },
  {
    id: 'forest-dark-matrix-alien-hereditary',
    tmdbId: 493922,
    year: 2018,
    decade: '2010s',
    runtimeMin: 127,
    genres: ['thriller', 'drama'],
    tier: 'blockbuster',
    director: 'Ari Aster',
    cast: [
      { name: 'Toni Collette', knownFor: [{ titleCa: 'El sisè sentit', titleEs: 'El sexto sentido', year: 1999 }, { titleCa: 'Punyalades per l’esquena', titleEs: 'Puñales por la espalda', year: 2019 }] },
      { name: 'Alex Wolff', knownFor: [{ titleCa: 'Oppenheimer', titleEs: 'Oppenheimer', year: 2023 }, { titleCa: 'Pig', titleEs: 'Pig', year: 2021 }] },
      { name: 'Gabriel Byrne', knownFor: [{ titleCa: 'Sospitosos habituals', titleEs: 'Sospechosos habituales', year: 1995 }, { titleCa: 'Mort entre les flors', titleEs: 'Muerte entre las flores', year: 1990 }] }
    ],
    title: { ca: 'Hereditary', es: 'Hereditary', original: 'Hereditary' },
    taboo: {
      ca: ['Terror', 'Àvia', 'Cases de nines', 'Secta', 'Família'],
      es: ['Terror', 'Abuela', 'Casas de muñecas', 'Secta', 'Familia']
    },
    censoredSynopsis: {
      ca: 'Després del funeral de la matriarca secreta de la família, una artista de miniatures i els seus fills descobreixen que han heretat un destí tètric i inexplicable dins la seva pròpia casa.',
      es: 'Tras el funeral de la matriarca reservada de la familia, una artista de miniaturas y sus hijos descubren que han heredado un destino tétrico dentro de su propia casa.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Un clic inquietant amb la llengua contra el paladar («Cloc!»)',
      es: 'Un chasquido inquietante con la lengua contra el paladar («¡Cloc!»)'
    },
    iconicHint: {
      ca: 'Una casa en un arbre, una al·lèrgia a les nous i un quadern de dibuixos que pren foc.',
      es: 'Una casa en un árbol, una alergia a las nueces y un cuaderno de dibujos que arde.'
    }
  },
  {
    id: 'terminator-dark-matrix-inception-interstellar-dune2',
    tmdbId: 693134,
    year: 2024,
    decade: '2020s',
    runtimeMin: 166,
    genres: ['scifi', 'adventure', 'action'],
    tier: 'blockbuster',
    director: 'Denis Villeneuve',
    cast: [
      { name: 'Timothée Chalamet', knownFor: [{ titleCa: 'Wonka', titleEs: 'Wonka', year: 2023 }, { titleCa: 'Dune', titleEs: 'Dune', year: 2021 }] },
      { name: 'Zendaya', knownFor: [{ titleCa: 'El gran showman', titleEs: 'El gran showman', year: 2017 }, { titleCa: 'Rivales', titleEs: 'Rivales', year: 2024 }] },
      { name: 'Austin Butler', knownFor: [{ titleCa: 'Elvis', titleEs: 'Elvis', year: 2022 }, { titleCa: 'Hi havia una vegada a Hollywood', titleEs: 'Érase una vez en Hollywood', year: 2019 }] }
    ],
    title: { ca: 'Dune: Part Dos', es: 'Dune: Parte Dos', original: 'Dune: Part Two', aliases: ['Dune 2'] },
    taboo: {
      ca: ['Arrakis', 'Fremen', 'Cuc', 'Messies', 'Desert'],
      es: ['Arrakis', 'Fremen', 'Gusano', 'Mesías', 'Desierto']
    },
    censoredSynopsis: {
      ca: 'Refugiat amb la tribu del desert, el jove supervivent aprèn a cavalcar criatures gegants de sorra i afronta el dilema entre l’amor i una guerra santa galàctica contra els seus enemics.',
      es: 'Refugiado con la tribu del desierto, el joven superviviente aprende a cabalgar criaturas gigantes de arena y afronta el dilema entre el amor y una guerra santa galáctica.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Lisan al-Gaib!!» (cridat amb devoció per Stilgar / Javier Bardem)',
      es: '«¡Lisan al-Gaib!!» (gritado con devoción por Stilgar / Javier Bardem)'
    },
    iconicHint: {
      ca: 'Una arena de combat rodada en blanc i negre infraroig sota un sol negre i dos ganxos per muntar un monstre.',
      es: 'Una arena de combate rodada en blanco y negro infrarrojo bajo un sol negro y dos garfios.'
    }
  },
  {
    id: 'forrest-dark-gladiator-titanic-avatar-jaws-back-2',
    tmdbId: 165,
    year: 1989,
    decade: '1980s',
    runtimeMin: 108,
    genres: ['scifi', 'adventure', 'comedy'],
    tier: 'blockbuster',
    director: 'Robert Zemeckis',
    cast: [
      { name: 'Michael J. Fox', knownFor: [{ titleCa: 'Retorn al futur', titleEs: 'Regreso al futuro', year: 1985 }, { titleCa: 'Teen Wolf', titleEs: 'De pelo en pecho', year: 1985 }] },
      { name: 'Christopher Lloyd', knownFor: [{ titleCa: 'Els caçafantasmes', titleEs: 'Los cazafantasmas', year: 1984 }, { titleCa: 'La família Addams', titleEs: 'La familia Addams', year: 1991 }] },
      { name: 'Thomas F. Wilson', knownFor: [{ titleCa: 'Bob Esponja', titleEs: 'Bob Esponja', year: 2004 }, { titleCa: 'Retorn al futur III', titleEs: 'Regreso al futuro III', year: 1990 }] }
    ],
    title: { ca: 'Retorn al futur II', es: 'Regreso al futuro II', original: 'Back to the Future Part II', aliases: ['Regreso al futuro 2', 'Retorn al futur 2'] },
    taboo: {
      ca: ['2015', 'Monopatí volador', 'Almanac', 'DeLorean', 'Sabatilles'],
      es: ['2015', 'Aeropatín', 'Almanaque', 'DeLorean', 'Zapatillas']
    },
    censoredSynopsis: {
      ca: 'Els viatgers del temps salten trenta anys endavant per evitar que el fill del protagonista vagi a presó, però un vell enemic roba un llibre d’apostes esportives i altera tota la història de 1985.',
      es: 'Los viajeros del tiempo saltan treinta años adelante para salvar al hijo del protagonista, pero un viejo enemigo roba un libro de apuestas deportivas y altera todo 1985.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Ningú no em diu gallina!!» / Un holograma de Tauró 19 menjant-se un vianant!',
      es: '«¡Nadie me llama gallina!!» / ¡Un holograma de Tiburón 19 intentando morder en la calle!'
    },
    iconicHint: {
      ca: 'Un patinet rosa que no funciona sobre l’aigua, sabatilles que es corden soles i una pizza que creix en segons.',
      es: 'Un patín rosa que no funciona sobre el agua, zapatillas que se atan solas y una pizza diminuta.'
    }
  },
  {
    id: 'rocky-bohemian-indiana-bond-et-sixth-batman-2022',
    tmdbId: 414906,
    year: 2022,
    decade: '2020s',
    runtimeMin: 176,
    genres: ['action', 'thriller', 'drama'],
    tier: 'blockbuster',
    director: 'Matt Reeves',
    cast: [
      { name: 'Robert Pattinson', knownFor: [{ titleCa: 'Crepuscle', titleEs: 'Crepúsculo', year: 2008 }, { titleCa: 'Tenet', titleEs: 'Tenet', year: 2020 }] },
      { name: 'Zoë Kravitz', knownFor: [{ titleCa: 'Mad Max: Fúria a la carretera', titleEs: 'Mad Max: Furia en la carretera', year: 2015 }, { titleCa: 'Big Little Lies', titleEs: 'Big Little Lies', year: 2017 }] },
      { name: 'Paul Dano', knownFor: [{ titleCa: 'Petita Miss Sunshine', titleEs: 'Pequeña Miss Sunshine', year: 2006 }, { titleCa: 'Els Fabelman', titleEs: 'Los Fabelman', year: 2022 }] }
    ],
    title: { ca: 'The Batman', es: 'The Batman', original: 'The Batman' },
    taboo: {
      ca: ['Ratpenat', 'Gotham', 'Enigma', 'Pattinson', 'Pluja'],
      es: ['Murciélago', 'Gotham', 'Enigma', 'Pattinson', 'Lluvia']
    },
    censoredSynopsis: {
      ca: 'En el seu segon any combatent el crim, un jove detectiu emmascarat investiga una sèrie d’assassinats contra polítics corruptes que deixen endevinalles adreçades directament a ell.',
      es: 'En su segundo año combatiendo el crimen, un joven detective enmascarado investiga asesinatos contra políticos corruptos que dejan acertijos dirigidos directamente a él.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Something in the Way» de Nirvana / «Jo soc la venjança!» / Marxa greu de piano de Michael Giacchino.',
      es: '«Something in the Way» de Nirvana / «¡Yo soy la venganza!» / Marcha grave de piano.'
    },
    iconicHint: {
      ca: 'Una bengala vermella guiant gent entre aigua inundada i una endevinalla sobre una «rata amb ales».',
      es: 'Una bengala roja guiando a gente en una inundación y un acertijo sobre una «rata con alas».'
    }
  },
  {
    id: 'matrix-topgun-joker-barbie-rocky-bohemian-inception-bullet-train',
    tmdbId: 718930,
    year: 2022,
    decade: '2020s',
    runtimeMin: 127,
    genres: ['action', 'comedy', 'thriller'],
    tier: 'blockbuster',
    director: 'David Leitch',
    cast: [
      { name: 'Brad Pitt', knownFor: [{ titleCa: 'El club de la lluita', titleEs: 'El club de la lucha', year: 1999 }, { titleCa: 'Ocean’s Eleven', titleEs: 'Ocean’s Eleven', year: 2001 }] },
      { name: 'Aaron Taylor-Johnson', knownFor: [{ titleCa: 'Kick-Ass', titleEs: 'Kick-Ass', year: 2010 }, { titleCa: 'Animals nocturns', titleEs: 'Animales nocturnos', year: 2016 }] },
      { name: 'Joey King', knownFor: [{ titleCa: 'Mi primer beso', titleEs: 'Mi primer beso', year: 2018 }, { titleCa: 'Expedient Warren', titleEs: 'Expediente Warren', year: 2013 }] }
    ],
    title: { ca: 'Bullet Train', es: 'Bullet Train', original: 'Bullet Train' },
    taboo: {
      ca: ['Tren', 'Japó', 'Maletí', 'Assassins', 'Brad Pitt'],
      es: ['Tren', 'Japón', 'Maletín', 'Asesinos', 'Brad Pitt']
    },
    censoredSynopsis: {
      ca: 'Un mercenari amb molt mala sort que només vol agafar una maleta i baixar a la següent estació descobreix que el comboi d’alta velocitat de Tòquio a Kyoto està ple de rivals letals connectats entre si.',
      es: 'Un mercenario con mala suerte que solo quiere coger una maleta descubre que el convoy de alta velocidad de Tokio a Kioto está lleno de rivales letales conectados entre sí.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Comparar tota la gent amb personatges del tren Thomas («Ets un Diesel!») i una versió japonesa de «Stayin’ Alive».',
      es: 'Comparar a todos con personajes de Thomas el tren («¡Eres un Diésel!») y «Stayin’ Alive» en japonés.'
    },
    iconicHint: {
      ca: 'Una ampolla d’aigua amb història pròpia, una serp verinosa solta pel vagó i un barret de pescador.',
      es: 'Una botella de agua con historia propia, una serpiente venenosa suelta y un gorro de pescador.'
    }
  },
  {
    id: 'matrix-dune-titanic-rocky-jaws-psycho',
    tmdbId: 539,
    year: 1960,
    decade: 'pre80s',
    runtimeMin: 109,
    genres: ['thriller'],
    tier: 'blockbuster',
    director: 'Alfred Hitchcock',
    cast: [
      { name: 'Anthony Perkins', knownFor: [{ titleCa: 'Assassinat a l’Orient Express', titleEs: 'Asesinato en el Orient Express', year: 1974 }, { titleCa: 'El procés', titleEs: 'El proceso', year: 1962 }] },
      { name: 'Janet Leigh', knownFor: [{ titleCa: 'Set de mal', titleEs: 'Sed de mal', year: 1958 }, { titleCa: 'La boira', titleEs: 'La niebla', year: 1980 }] },
      { name: 'Vera Miles', knownFor: [{ titleCa: 'Centaures del desert', titleEs: 'Centauros del desierto', year: 1956 }, { titleCa: 'L’home que va matar Liberty Valance', titleEs: 'El hombre que mató a Liberty Valance', year: 1962 }] }
    ],
    title: { ca: 'Psicosi', es: 'Psicosis', original: 'Psycho' },
    taboo: {
      ca: ['Dutxa', 'Motel', 'Norman Bates', 'Mare', 'Ganivet'],
      es: ['Ducha', 'Motel', 'Norman Bates', 'Madre', 'Cuchillo']
    },
    censoredSynopsis: {
      ca: 'Després de fugir amb 40.000 dòlars robats, una secretària s’atura una nit de pluja en un allotjament de carretera regentat per un jove nerviós dominat per una figura a la casa del turó.',
      es: 'Tras huir con 40.000 dólares robados, una secretaria para una noche de lluvia en un alojamiento de carretera regentado por un joven nervioso dominado por la casa de la colina.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Els famosos violins estridents de Bernard Herrmann: «Riii! Riii! Riii! Riii!»',
      es: '¡Los famosos violines estridentes de Bernard Herrmann: «¡Riii! ¡Riii! ¡Riii! ¡Riii!»'
    },
    iconicHint: {
      ca: 'Ocells dissecats, una cadira giratòria al soterrani i un forat ocult darrere d’un quadre.',
      es: 'Pájaros disecados, una silla giratoria en el sótano y un agujero oculto tras un cuadro.'
    }
  },
  {
    id: 'indiana-jones-3',
    tmdbId: 89,
    year: 1989,
    decade: '1980s',
    runtimeMin: 127,
    genres: ['adventure', 'action'],
    tier: 'blockbuster',
    director: 'Steven Spielberg',
    cast: [
      { name: 'Harrison Ford', knownFor: [{ titleCa: 'Star Wars', titleEs: 'Star Wars', year: 1977 }, { titleCa: 'A la recerca de l’arca perduda', titleEs: 'En busca del arca perdida', year: 1981 }] },
      { name: 'Sean Connery', knownFor: [{ titleCa: 'Els intocables d’Eliot Ness', titleEs: 'Los intocables de Eliot Ness', year: 1987 }, { titleCa: 'La Roca', titleEs: 'La Roca', year: 1996 }] },
      { name: 'Denholm Elliott', knownFor: [{ titleCa: 'Una habitació amb vistes', titleEs: 'Una habitación con vistas', year: 1985 }, { titleCa: 'Entre pillos anda el juego', titleEs: 'Entre pillos anda el juego', year: 1983 }] }
    ],
    title: { ca: 'Indiana Jones i l’última croada', es: 'Indiana Jones y la última cruzada', original: 'Indiana Jones and the Last Crusade', aliases: ['Indiana Jones 3'] },
    taboo: {
      ca: ['Greal', 'Pare', 'Sean Connery', 'Fuet', 'Petra'],
      es: ['Grial', 'Padre', 'Sean Connery', 'Látigo', 'Petra']
    },
    censoredSynopsis: {
      ca: 'Un famós arqueòleg segueix les pistes d’un diari per rescatar el seu progenitor segrestat a Venècia i trobar la copa sagrada amagada en un temple del desert custodiat per tres proves mortals.',
      es: 'Un famoso arqueólogo sigue un diario para rescatar a su padre secuestrado en Venecia y hallar la copa sagrada oculta en un templo del desert custodiado por tres pruebas mortales.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Has escollit... sàviament.» / «Al gos li dèiem Indiana!»',
      es: '«Has elegido... sabiamente.» / «¡Al perro le llamábamos Indiana!»'
    },
    iconicHint: {
      ca: 'Espantar gavines amb un paraigua a la platja, un pont invisible sobre un abisme i una copa senzilla de fuster.',
      es: 'Espantar gaviotas con un paraguas en la playa, un puente invisible y una copa sencilla de carpintero.'
    }
  },
  {
    id: 'edward-scissorhands',
    tmdbId: 162,
    year: 1990,
    decade: '1990s',
    runtimeMin: 105,
    genres: ['fantasy', 'romance', 'drama'],
    tier: 'blockbuster',
    director: 'Tim Burton',
    cast: [
      { name: 'Johnny Depp', knownFor: [{ titleCa: 'Pirates del Carib', titleEs: 'Piratas del Caribe', year: 2003 }, { titleCa: 'Charlie i la fàbrica de xocolata', titleEs: 'Charlie y la fábrica de chocolate', year: 2005 }] },
      { name: 'Winona Ryder', knownFor: [{ titleCa: 'Beetlejuice', titleEs: 'Bitelchús', year: 1988 }, { titleCa: 'Dràcula de Bram Stoker', titleEs: 'Drácula de Bram Stoker', year: 1992 }] },
      { name: 'Dianne Wiest', knownFor: [{ titleCa: 'Hannah i les seves germanes', titleEs: 'Hannah y sus hermanas', year: 1986 }, { titleCa: 'Bales sobre Broadway', titleEs: 'Balas sobre Broadway', year: 1994 }] }
    ],
    title: { ca: 'Eduard Manstisores', es: 'Eduardo Manostijeras', original: 'Edward Scissorhands' },
    taboo: {
      ca: ['Tisores', 'Mans', 'Tim Burton', 'Neu', 'Perruqueria'],
      es: ['Tijeras', 'Manos', 'Tim Burton', 'Nieve', 'Peluquería']
    },
    censoredSynopsis: {
      ca: 'Una venedora de cosmètics porta a viure al seu barri de cases pastel un jove artificial i tímid que va quedar inacabat quan va morir el seu creador, però les seves fulles brillants fascinen els veïns.',
      es: 'Una vendedora de cosméticos lleva a su barrio de casas pastel a un joven artificial que quedó inacabado al morir su creador, fascinando a los vecinos con sus habilidades.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Abraça’m» — «No puc» / Melodia etèria de cors i caixa de música de Danny Elfman.',
      es: '«Abrázame» — «No puedo» / Melodía etérea de coros y caja de música de Danny Elfman.'
    },
    iconicHint: {
      ca: 'Esculpir dinosaures en bardisses de jardí i fer nevar sobre el poble tallant escultures de gel.',
      es: 'Esculpir dinosaurios en setos de jardín y hacer nevar sobre el pueblo tallando esculturas de hielo.'
    }
  },
  {
    id: 'lotr-return-king',
    tmdbId: 122,
    year: 2003,
    decade: '2000s',
    runtimeMin: 201,
    genres: ['fantasy', 'adventure', 'action'],
    tier: 'blockbuster',
    director: 'Peter Jackson',
    cast: [
      { name: 'Elijah Wood', knownFor: [{ titleCa: 'El Senyor dels Anells: La Germandat de l’Anell', titleEs: 'El Señor de los Anillos: La Comunidad del Anillo', year: 2001 }, { titleCa: 'Sin City', titleEs: 'Sin City', year: 2005 }] },
      { name: 'Viggo Mortensen', knownFor: [{ titleCa: 'Green Book', titleEs: 'Green Book', year: 2018 }, { titleCa: 'Capità Fantàstic', titleEs: 'Captain Fantastic', year: 2016 }] },
      { name: 'Sean Astin', knownFor: [{ titleCa: 'Els Goonies', titleEs: 'Los Goonies', year: 1985 }, { titleCa: 'Stranger Things', titleEs: 'Stranger Things', year: 2017 }] }
    ],
    title: { ca: 'El Senyor dels Anells: El retorn del rei', es: 'El Señor de los Anillos: El retorno del rey', original: 'The Lord of the Rings: The Return of the King', aliases: ['El retorn del rei', 'El retorno del rey'] },
    taboo: {
      ca: ['Mordor', 'Anell', 'Aragorn', 'Gollum', 'Volcà'],
      es: ['Mordor', 'Anillo', 'Aragorn', 'Gollum', 'Volcán']
    },
    censoredSynopsis: {
      ca: 'Mentre els exèrcits dels homes defensen la ciutat blanca de Minas Tirith davant d’un setge gegantí, dos petits amics guiats per una criatura traïdora pugen fins a la muntanya de foc per acabar la missió.',
      es: 'Mientras los ejércitos de los hombres defienden Minas Tirith ante un asedio gigantesco, dos pequeños amigos suben hasta la montaña de fuego para destruir la joya.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«No puc portar-lo per tu, però et puc portar a tu!» / «Amics meus, vosaltres no us inclineu davant de ningú.»',
      es: '«¡No puedo llevarlo por ti, pero puedo llevarte a ti!» / «Amigos míos, vosotros no os inclináis ante nadie.»'
    },
    iconicHint: {
      ca: 'Guanyadora d’11 premis Oscar, focs d’alarma encesos pels cims i un exèrcit verd de fantasmes.',
      es: 'Ganadora de 11 Óscars, almenaras encendidas por las cumbres y un ejército verde de fantasmas.'
    }
  },
  {
    id: 'avengers-endgame',
    tmdbId: 299534,
    year: 2019,
    decade: '2010s',
    runtimeMin: 181,
    genres: ['action', 'scifi', 'adventure'],
    tier: 'blockbuster',
    director: 'Anthony & Joe Russo',
    cast: [
      { name: 'Robert Downey Jr.', knownFor: [{ titleCa: 'Iron Man', titleEs: 'Iron Man', year: 2008 }, { titleCa: 'Oppenheimer', titleEs: 'Oppenheimer', year: 2023 }] },
      { name: 'Chris Evans', knownFor: [{ titleCa: 'Punyalades per l’esquena', titleEs: 'Puñales por la espalda', year: 2019 }, { titleCa: 'Els Venjadors', titleEs: 'Los Vengadores', year: 2012 }] },
      { name: 'Scarlett Johansson', knownFor: [{ titleCa: 'Història d’un matrimoni', titleEs: 'Historia de un matrimonio', year: 2019 }, { titleCa: 'Jojo Rabbit', titleEs: 'Jojo Rabbit', year: 2019 }] }
    ],
    title: { ca: 'Avengers: Endgame', es: 'Vengadores: Endgame', original: 'Avengers: Endgame', aliases: ['Venjadors Endgame', 'Endgame'] },
    taboo: {
      ca: ['Thanos', 'Guant', 'Gemmes', 'Espetec', 'Marvel'],
      es: ['Thanos', 'Guantelete', 'Gemas', 'Chasquido', 'Marvel']
    },
    censoredSynopsis: {
      ca: 'Cinc anys després que la meitat de l’univers s’esvaís en pols, els herois supervivents descobreixen com viatjar pel regne quàntic al passat per recuperar sis pedres i revertir la tragèdia.',
      es: 'Cinco años después de que la mitad del universo se desvaneciera, los héroes supervivientes viajan al pasado por el reino cuántico para recuperar seis piedras y revertir la tragedia.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«A la teva esquerra...» (s’obren desenes de portals daurats) / «T’estimo 3.000.»',
      es: '«A tu izquierda...» (se abren decenas de portales dorados) / «Te quiero 3.000.»'
    },
    iconicHint: {
      ca: 'Una rata que prem un botó per casualitat, aixecar el martell Mjolnir i un espetec de dits definitiu.',
      es: 'Una rata que pulsa un botón por azar, levantar el martillo Mjolnir y un chasquido definitivo.'
    }
  },
  {
    id: 'ford-v-ferrari',
    tmdbId: 359724,
    year: 2019,
    decade: '2010s',
    runtimeMin: 152,
    genres: ['drama', 'action'],
    tier: 'blockbuster',
    director: 'James Mangold',
    cast: [
      { name: 'Matt Damon', knownFor: [{ titleCa: 'Mart (The Martian)', titleEs: 'Marte (The Martian)', year: 2015 }, { titleCa: 'Ocean’s Eleven', titleEs: 'Ocean’s Eleven', year: 2001 }] },
      { name: 'Christian Bale', knownFor: [{ titleCa: 'El cavaller fosc', titleEs: 'El caballero oscuro', year: 2008 }, { titleCa: 'El truc final', titleEs: 'El truco final', year: 2006 }] },
      { name: 'Jon Bernthal', knownFor: [{ titleCa: 'Baby Driver', titleEs: 'Baby Driver', year: 2017 }, { titleCa: 'El llop de Wall Street', titleEs: 'El lobo de Wall Street', year: 2013 }] }
    ],
    title: { ca: 'Le Mans ’66', es: 'Le Mans ’66', original: 'Ford v Ferrari', aliases: ['Ford v Ferrari', 'Contra lo imposible'] },
    taboo: {
      ca: ['Cotxes', 'Cursa', 'Ferrari', 'Ford', '24 hores'],
      es: ['Coches', 'Carrera', 'Ferrari', 'Ford', '24 horas']
    },
    censoredSynopsis: {
      ca: 'Un dissenyador d’automòbils visionari i un pilot britànic temperamental disposen de només 90 dies per construir un bòlid americà capaç de derrotar la marca italiana dominant a França.',
      es: 'Un diseñador de automóviles visionario y un piloto británico temperamental tienen 90 días para construir un bólido americano capaz de batir a la escudería italiana en Francia.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«A 7.000 revolucions per minut tot desapareix...» / Fer volar el barret d’un directiu a tota velocitat!',
      es: '«A 7.000 revoluciones por minuto todo se desvanece...» / ¡Hacer llorar a un ejecutivo a toda velocidad!'
    },
    iconicHint: {
      ca: 'Tres cotxes creuant la meta junts en foto-finish i tancar un executiu dins el seu propi despatx.',
      es: 'Tres coches cruzando la meta juntos en foto-finish y encerrar a un ejecutivo en su despacho.'
    }
  },
  {
    id: 'green-book',
    tmdbId: 490132,
    year: 2018,
    decade: '2010s',
    runtimeMin: 130,
    genres: ['comedy', 'drama'],
    tier: 'blockbuster',
    director: 'Peter Farrelly',
    cast: [
      { name: 'Viggo Mortensen', knownFor: [{ titleCa: 'El Senyor dels Anells', titleEs: 'El Señor de los Anillos', year: 2001 }, { titleCa: 'Capità Fantàstic', titleEs: 'Captain Fantastic', year: 2016 }] },
      { name: 'Mahershala Ali', knownFor: [{ titleCa: 'Moonlight', titleEs: 'Moonlight', year: 2016 }, { titleCa: 'Spider-Man: Un nou univers', titleEs: 'Spider-Man: Un nuevo universo', year: 2018 }] },
      { name: 'Linda Cardellini', knownFor: [{ titleCa: 'Scooby-Doo', titleEs: 'Scooby-Doo', year: 2002 }, { titleCa: 'Avengers: Endgame', titleEs: 'Vengadores: Endgame', year: 2019 }] }
    ],
    title: { ca: 'Green Book', es: 'Green Book', original: 'Green Book' },
    taboo: {
      ca: ['Piano', 'Xofer', 'Guia', 'Pollastre', 'Sud'],
      es: ['Piano', 'Chófer', 'Guía', 'Pollo', 'Sur']
    },
    censoredSynopsis: {
      ca: 'El 1962, un porter de discoteca italoamericà descarat és contractat per conduir un refinat músic afroamericà en una gira de concerts pel sud profund dels EUA guiant-se per un manual d’hotels segurs.',
      es: 'En 1962, un portero de discoteca italoamericano es contratado para conducir a un refinado músico afroamericano en una gira por el sur profundo usando un manual de hoteles.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«El geni no n’hi ha prou; fa falta coratge per canviar el cor de la gent.»',
      es: '«El genio no basta; hace falta valor para cambiar el corazón de la gente.»'
    },
    iconicHint: {
      ca: 'Menjar pollastre fregit dins d’un Cadillac turquesa i escriure cartes d’amor romàntiques dictades pel copilot.',
      es: 'Comer pollo frito dentro de un Cadillac turquesa y dictar cartas de amor poéticas.'
    }
  },
  {
    id: 'bohemian-matrix-sixth-coco-baby-driver',
    tmdbId: 339403,
    year: 2017,
    decade: '2010s',
    runtimeMin: 113,
    genres: ['action', 'comedy', 'musical'],
    tier: 'blockbuster',
    director: 'Edgar Wright',
    cast: [
      { name: 'Ansel Elgort', knownFor: [{ titleCa: 'Sota la mateixa estrella', titleEs: 'Bajo la misma estrella', year: 2014 }, { titleCa: 'West Side Story', titleEs: 'West Side Story', year: 2021 }] },
      { name: 'Lily James', knownFor: [{ titleCa: 'Mamma Mia! 2', titleEs: 'Mamma Mia! 2', year: 2018 }, { titleCa: 'La Ventafocs', titleEs: 'Cenicienta', year: 2015 }] },
      { name: 'Jamie Foxx', knownFor: [{ titleCa: 'Django desencadenat', titleEs: 'Django desencadenado', year: 2012 }, { titleCa: 'Soul', titleEs: 'Soul', year: 2020 }] }
    ],
    title: { ca: 'Baby Driver', es: 'Baby Driver', original: 'Baby Driver' },
    taboo: {
      ca: ['Cotxe', 'Auriculars', 'Música', 'Conductor', 'Atracamets'],
      es: ['Coche', 'Auriculares', 'Música', 'Conductor', 'Atracos']
    },
    censoredSynopsis: {
      ca: 'Un jove expert en fugides al volant que escolta cançons sense parar per tapar un xiulit a les orelles intenta fer un últim cop per pagar el seu deute i fugir amb una cambrera.',
      es: 'Un joven experto en fugas al volante que escucha canciones sin parar para tapar un zumbido en los oídos intenta dar un último golpe para ser libre junto a una camarera.'
    },
    clueQuoteOrSoundtrack: {
      ca: '«Bellbottoms» (persecució en un Subaru vermell sincronitzada al ritme dels trets i eixugaparabrises!)',
      es: '«Bellbottoms» (persecución en un Subaru rojo sincronizada al ritmo de los disparos y limpiaparabrisas!)'
    },
    iconicHint: {
      ca: 'Caminar a buscar cafè en un pla seqüència coreografiat amb la lletra de la cançó pintada als grafits del carrer.',
      es: 'Ir a buscar café en un plano secuencia con la letra de la canción pintada en los grafitis.'
    }
  },
  {
    id: 'bohemian-titanic-avatar-inception-rocky-dunkirk-1917',
    tmdbId: 530915,
    year: 2019,
    decade: '2010s',
    runtimeMin: 119,
    genres: ['drama', 'action'],
    tier: 'blockbuster',
    director: 'Sam Mendes',
    cast: [
      { name: 'George MacKay', knownFor: [{ titleCa: 'Capità Fantàstic', titleEs: 'Captain Fantastic', year: 2016 }, { titleCa: 'La bèstia', titleEs: 'La bestia', year: 2023 }] },
      { name: 'Dean-Charles Chapman', knownFor: [{ titleCa: 'Joc de trons', titleEs: 'Juego de tronos', year: 2014 }, { titleCa: 'The King', titleEs: 'El rey', year: 2019 }] },
      { name: 'Benedict Cumberbatch', knownFor: [{ titleCa: 'Doctor Strange', titleEs: 'Doctor Strange', year: 2016 }, { titleCa: 'The Imitation Game', titleEs: 'Descifrando Enigma', year: 2014 }] }
    ],
    title: { ca: '1917', es: '1917', original: '1917' },
    taboo: {
      ca: ['Trinxeres', 'Pla seqüència', 'Guerra', 'Carta', 'Soldats'],
      es: ['Trincheras', 'Plano secuencia', 'Guerra', 'Carta', 'Soldados']
    },
    censoredSynopsis: {
      ca: 'Dos joves caporals britànics reben la missió contrarellotge de travessar terra de ningú en un sol recorregut continu per entregar una ordre que aturi un atac trampa i salvi 1.600 homes.',
      es: 'Dos jóvenes cabos británicos reciben la misión contrarreloj de cruzar tierra de nadie en un aparente plano continuo para entregar una orden que detenga una emboscada y salve 1.600 hombres.'
    },
    clueQuoteOrSoundtrack: {
      ca: 'Córrer perpendicularment a tota una línia d’infanteria sortint a l’atac entre explosions!',
      es: '¡Correr perpendicularmente a toda una línea de infantería saliendo al ataque entre explosiones!'
    },
    iconicHint: {
      ca: 'Una ciutat en ruïnes il·luminada de nit per bengales taronges i pètals de cirerer flotant per un riu.',
      es: 'Una ciudad en ruinas iluminada de noche por bengalas naranjas y pétalos flotando por un río.'
    }
  }
];
