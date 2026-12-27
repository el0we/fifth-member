// Each category is its full answer list in five tiers, from obvious to rare.
// "=" adds an accepted spelling. lastName lets "James K. Polk" match "Polk".
// drop removes extra words, as in "Zion National Park".
// Any four names from a list can go in a puzzle; the rest become the valid fifths.
export const CATEGORIES = {
  presidents: { name: 'US presidents', lastName: true, tiers: [
    'Washington|Lincoln|Obama|Trump|Biden|Kennedy=JFK',
    'Jefferson|Adams|Clinton|Bush|Reagan|Nixon|Roosevelt=FDR|Jackson|Ford|Grant',
    'Carter|Johnson=LBJ|Truman|Eisenhower|Monroe|Wilson|Hoover|Madison|Cleveland',
    'Taft|Coolidge|Harding|McKinley|Garfield|Harrison|Van Buren|Tyler|Taylor|Buchanan|Pierce',
    'Polk|Fillmore|Hayes|Arthur'] },
  capitals: { name: 'US state capitals', tiers: [
    'Denver|Boston|Atlanta|Sacramento|Honolulu|Austin|Phoenix',
    'Nashville|Salt Lake City|Columbus|Indianapolis|Albany|Santa Fe|Richmond|Baton Rouge|Little Rock|Oklahoma City|Saint Paul=St Paul|Madison|Raleigh|Tallahassee|Lincoln|Jackson',
    'Juneau|Boise|Cheyenne|Helena|Topeka|Des Moines|Springfield|Lansing|Harrisburg|Charleston|Columbia|Montgomery|Olympia|Salem|Providence|Hartford|Annapolis',
    'Trenton|Concord|Carson City|Bismarck|Jefferson City|Augusta|Frankfort|Dover',
    'Pierre|Montpelier'] },
  states: { name: 'US states', tiers: [
    'California|Texas|Florida|New York|Hawaii|Alaska',
    'Colorado|Arizona|Nevada|Washington|Oregon|Illinois|Georgia|Ohio|Michigan|Virginia|Utah|Massachusetts|New Jersey|Pennsylvania',
    'Montana|Tennessee|Louisiana|Alabama|Minnesota|Wisconsin|North Carolina|South Carolina|Maine|New Mexico|Wyoming|Idaho|Indiana|Kansas|Missouri',
    'Kentucky|Maryland|Connecticut|Vermont|New Hampshire|Iowa|Nebraska|Oklahoma|Mississippi|North Dakota|South Dakota',
    'Delaware|Rhode Island|Arkansas|West Virginia'] },
  constellations: { name: 'Constellations', tiers: [
    'Orion|Leo|Ursa Major=Great Bear|Gemini|Scorpius=Scorpio|Taurus|Cassiopeia|Ursa Minor=Little Bear',
    'Aries|Cancer|Virgo|Libra|Sagittarius|Capricornus=Capricorn|Aquarius|Pisces|Andromeda|Cygnus|Perseus|Pegasus',
    'Canis Major|Canis Minor|Aquila|Lyra|Crux=Southern Cross|Centaurus|Hydra|Cepheus|Draco|Hercules|Phoenix',
    'Ophiuchus|Boötes|Auriga|Cetus|Corona Borealis|Delphinus|Eridanus|Serpens|Corvus|Lupus|Lepus|Triangulum|Carina|Vela|Lynx|Monoceros|Columba|Crater|Corona Australis',
    'Antlia|Apus|Ara|Caelum|Camelopardalis|Canes Venatici|Chamaeleon|Circinus|Coma Berenices|Dorado|Equuleus|Fornax|Grus|Horologium|Hydrus|Indus|Lacerta|Leo Minor|Mensa|Microscopium|Musca|Norma|Octans|Pavo|Pictor|Piscis Austrinus|Puppis|Pyxis|Reticulum|Sagitta|Sculptor|Scutum|Sextans|Telescopium|Triangulum Australe|Tucana|Volans|Vulpecula'] },
  elements: { name: 'Chemical elements', tiers: [
    'Gold|Silver|Oxygen|Hydrogen|Iron|Helium|Carbon|Copper',
    'Nitrogen|Tin|Lead|Zinc|Aluminum=Aluminium|Platinum|Titanium|Uranium|Sodium|Calcium|Potassium|Magnesium|Lithium|Chlorine|Sulfur=Sulphur|Nickel|Neon|Mercury',
    'Argon|Krypton|Xenon|Radon|Silicon|Phosphorus|Iodine|Fluorine|Boron|Plutonium|Chromium|Manganese|Tungsten|Arsenic|Radium|Bromine|Beryllium|Palladium|Cobalt',
    'Vanadium|Gallium|Germanium|Selenium|Rubidium|Strontium|Zirconium|Molybdenum|Rhodium|Cadmium|Indium|Antimony|Tellurium|Cesium=Caesium|Barium|Iridium|Osmium|Bismuth|Polonium|Thorium|Neptunium|Americium|Einsteinium|Scandium|Neodymium|Astatine|Francium|Curium|Californium|Oganesson',
    'Yttrium|Niobium|Technetium|Ruthenium|Lanthanum|Cerium|Praseodymium|Promethium|Samarium|Europium|Gadolinium|Terbium|Dysprosium|Holmium|Erbium|Thulium|Ytterbium|Lutetium|Hafnium|Tantalum|Rhenium|Thallium|Actinium|Protactinium|Berkelium|Fermium|Mendelevium|Nobelium|Lawrencium|Rutherfordium|Dubnium|Seaborgium|Bohrium|Hassium|Meitnerium|Darmstadtium|Roentgenium|Copernicium|Nihonium|Flerovium|Moscovium|Livermorium|Tennessine'] },
  nfl: { name: 'NFL team names', lastName: true, tiers: [
    'Cowboys|Patriots|Chiefs|Packers|Broncos|Eagles',
    'Steelers|49ers=Niners=Forty Niners|Bears|Giants|Raiders|Seahawks|Dolphins|Bills|Rams',
    'Saints|Jets|Vikings|Lions|Ravens|Colts|Browns|Falcons',
    'Bengals|Cardinals|Buccaneers=Bucs|Chargers|Panthers',
    'Titans|Texans|Jaguars=Jags|Commanders'] },
  greek: { name: 'Greek letters', tiers: [
    'Alpha|Beta|Omega|Delta|Pi', 'Gamma|Sigma|Theta|Epsilon|Lambda', 'Zeta|Kappa|Phi|Omicron|Mu',
    'Eta|Iota|Psi|Chi|Tau|Rho', 'Nu|Xi|Upsilon'] },
  nato: { name: 'NATO alphabet', tiers: [
    'Alfa=Alpha|Bravo|Charlie|Delta', 'Foxtrot|Tango|Zulu|Echo|Romeo|Whiskey=Whisky|X-ray',
    'Juliett=Juliet|Oscar|Victor|Kilo|Sierra|Hotel|Yankee', 'Golf|Mike|November|Papa|India|Lima', 'Quebec|Uniform'] },
  parks: { name: 'US national parks', drop: / national park$/i, tiers: [
    'Yellowstone|Yosemite|Grand Canyon|Zion|Rocky Mountain|Glacier|Great Smoky Mountains=Smoky Mountains=Great Smokies|Everglades',
    'Arches|Grand Teton=Grand Tetons|Bryce Canyon=Bryce|Acadia|Joshua Tree|Death Valley|Sequoia|Olympic|Denali|Redwood=Redwoods|Badlands|Mount Rainier=Rainier',
    'Canyonlands|Shenandoah|Mesa Verde|Big Bend|Crater Lake|Carlsbad Caverns|Saguaro|Great Sand Dunes=Sand Dunes|Hawaii Volcanoes=Volcanoes|Kings Canyon|Petrified Forest|Capitol Reef|Haleakala|Mammoth Cave|Gateway Arch|Black Canyon of the Gunnison=Black Canyon|White Sands|Hot Springs',
    'Theodore Roosevelt|Wind Cave|Biscayne|Dry Tortugas|Channel Islands|Pinnacles|North Cascades|Lassen Volcanic=Lassen|Great Basin|Kenai Fjords|Glacier Bay|New River Gorge|Indiana Dunes|Cuyahoga Valley|Guadalupe Mountains|Voyageurs',
    'Isle Royale|Congaree|Virgin Islands|American Samoa|Chiricahua|Katmai|Lake Clark|Kobuk Valley|Gates of the Arctic|Wrangell-St. Elias=Wrangell'] },
  nhl: { name: 'NHL team names', lastName: true, tiers: [
    'Rangers|Bruins|Maple Leafs=Leafs|Penguins=Pens|Blackhawks|Red Wings',
    'Canadiens=Habs|Flyers|Avalanche=Avs|Golden Knights=Knights|Oilers|Lightning|Kings|Capitals=Caps|Devils',
    'Islanders|Sharks|Ducks|Blues|Stars|Canucks|Flames|Jets|Panthers|Kraken',
    'Hurricanes=Canes|Predators=Preds|Wild|Senators=Sens|Sabres', 'Blue Jackets|Mammoth'] },
  nba: { name: 'NBA team names', lastName: true, tiers: [
    'Lakers|Celtics|Warriors|Bulls|Knicks|Heat', 'Nuggets|Spurs|Mavericks=Mavs|Cavaliers=Cavs|Suns|Bucks|76ers=Sixers|Rockets',
    'Raptors|Nets|Thunder|Clippers|Timberwolves=Wolves|Pistons|Jazz|Magic|Trail Blazers=Blazers', 'Hawks|Pacers|Kings|Grizzlies|Hornets', 'Pelicans|Wizards'] },
  // The lists below are open-ended, so a valid answer could be missing. Add any that players report.
  romans: { name: 'Roman gods and goddesses', tiers: [
    'Jupiter=Jove|Venus|Mars|Neptune', 'Pluto|Apollo|Minerva|Diana|Cupid|Juno|Mercury|Saturn',
    'Bacchus|Vesta|Ceres|Aurora|Sol=Sol Invictus|Luna|Fortuna|Vulcan',
    'Janus|Faunus|Flora|Somnus|Victoria|Proserpina|Juventas|Bellona|Terra=Tellus|Justitia|Discordia|Hercules|Aesculapius|Quirinus|Pax|Trivia|Pomona|Silvanus|Libertas',
    'Vertumnus|Consus|Robigus|Cloacina|Terminus|Portunus|Caelus|Ops|Laverna|Carna|Cardea|Fornax|Priapus|Mithras|Lupercus|Liber|Libera|Libitina|Orcus|Dis Pater|Summanus|Salacia|Veritas|Virtus|Concordia|Spes|Salus|Mors|Nox|Volturnus|Tiberinus|Egeria|Feronia|Pales|Angerona|Averruncus|Maia|Bona Dea|Cybele=Magna Mater|Invidia|Fides|Pietas|Securitas|Abundantia|Epona|Mater Matuta|Juturna|Lucina|Fauna|Latona'] },
  cars: { name: 'Car brands no longer made', tiers: [
    'Oldsmobile|Saab|Pontiac|Saturn', 'Geo|DeLorean|Studebaker|Hummer|Packard|AMC=American Motors|Scion|DeSoto|Datsun|Plymouth|Mercury',
    'Daewoo|Rover|Triumph|Hudson|Nash|Eagle|Edsel|Rambler|Tucker|Duesenberg|Yugo|Fisker',
    'Pierce-Arrow|Cord|Auburn|Kaiser|Willys=Willys-Overland|Stutz|Merkur|Sunbeam|Hillman|Morris|Austin|Austin-Healey|Talbot|Simca|Trabant|Imperial|Holden|Sterling',
    'Crosley|Franklin|Maxwell|Marmon|LaSalle|Hupmobile|Graham-Paige=Graham|Checker|Stanley=Stanley Steamer|REO|Peerless|Frazer|Winton|Wartburg|Borgward|NSU|Panhard|Humber|Singer|Riley|Wolseley|Jensen|Matra|Hispano-Suiza|Bricklin|DKW|Auto Union|Oakland|Marquette|Locomobile|Stearns-Knight|Autobianchi|Innocenti|Facel Vega|Kissel|Durant|Essex|Moon|Detroit Electric|Thomas Flyer'] },
  moons: { name: 'Moons in the solar system', tiers: [
    'Moon=The Moon=Our Moon|Titan|Europa|Io', 'Ganymede|Callisto|Phobos|Deimos|Triton|Enceladus|Charon',
    'Mimas|Titania|Oberon|Miranda|Ariel|Rhea|Dione|Tethys|Iapetus|Umbriel',
    'Hyperion|Phoebe|Pandora|Prometheus|Atlas|Pan|Janus|Proteus|Nereid|Puck|Amalthea|Calypso|Ophelia|Juliet|Cordelia|Hydra|Nix|Styx|Kerberos=Cerberus|Himalia',
    'Epimetheus|Telesto|Helene|Daphnis|Polydeuces|Methone|Anthe|Pallene|Aegaeon|Ymir|Skadi=Skathi|Siarnaq|Thebe|Metis|Adrastea|Elara|Pasiphae|Sinope|Lysithea|Carme|Ananke|Leda|Themisto|Callirrhoe|Bianca|Cressida|Desdemona|Portia|Rosalind|Belinda|Perdita|Mab|Cupid|Caliban|Sycorax|Prospero|Setebos|Stephano|Trinculo|Francisco|Margaret|Ferdinand|Naiad|Thalassa|Despina|Galatea|Larissa|Hippocamp|Halimede|Sao|Laomedeia|Psamathe|Neso|Dysnomia|Namaka|Hi’iaka|Weywot|Vanth|Dimorphos|Dactyl'] },
  shakespeare: { name: 'Shakespeare characters', lastName: true, tiers: [
    'Romeo|Juliet|Hamlet|Macbeth|Lady Macbeth|Othello|King Lear=Lear',
    'Ophelia|Puck=Robin Goodfellow|Brutus|Mercutio|Iago|Julius Caesar=Caesar|Cleopatra|Mark Antony=Antony=Marc Antony|Falstaff|Desdemona|Banquo|Horatio|Titania|Oberon|Portia|Tybalt',
    'Cordelia|Prospero|Miranda|Shylock|Polonius|Laertes|Claudius|Gertrude|Benedick|Beatrice|Viola|Orsino|Malvolio|Ariel|Caliban|Friar Laurence=Friar Lawrence|Macduff|Duncan|Cassius|Bottom|Yorick|Paris|Regan|Goneril|Katherine=Kate=Katherina|Petruchio|Rosencrantz|Guildenstern|Henry V=Prince Hal=Hal|Richard III|Benvolio|Nurse|Henry VIII|Montague|Capulet',
    'Rosalind|Olivia|Hermia|Helena|Lysander|Demetrius|Edmund|Edgar|Gloucester|Kent|Cassio|Emilia|Hero|Claudio|Sebastian|Orlando|Celia|Touchstone|Feste|Antonio|Bassanio|Jessica|Fleance|Malcolm|Toby Belch|Andrew Aguecheek|Titus Andronicus=Titus|Coriolanus|Fortinbras|Hotspur|Theseus|Hippolyta|Bianca|Calpurnia|Octavius|Cressida|Troilus|Timon|Fool=The Fool|Richard II|Henry IV|Henry VI|King John',
    'Isabella|Angelo|Leontes|Hermione|Perdita|Paulina|Autolycus|Florizel|Imogen|Posthumus|Cymbeline|Pericles|Marina|Aaron|Tamora|Lavinia|Volumnia|Aufidius|Trinculo|Stephano|Gonzalo|Sycorax|Ferdinand|Enobarbus|Charmian|Dogberry|Don Pedro|Don John|Borachio|Quince=Peter Quince|Snug|Flute|Snout|Starveling|Peaseblossom|Mustardseed|Cobweb|Moth|Egeus|Philostrate|Jaques|Audrey|Silvius|Phebe=Phoebe|Lucentio|Tranio|Grumio|Hortensio|Gremio|Baptista|Gratiano|Nerissa|Lorenzo|Launcelot Gobbo|Rosaline|Hecate|Ross|Lennox|Donalbain|Siward|Casca|Cinna|Roderigo|Brabantio|Lodovico|Osric|Marcellus|Bernardo|Reynaldo|Cornwall|Albany|Oswald|Pistol|Bardolph|Mistress Quickly|Doll Tearsheet|Poins|Shallow|Silence|Berowne|Holofernes|Costard|Armado|Proteus|Valentine|Launce|Silvia|Julia|Thersites|Pandarus|Achilles|Ajax|Hector|Ulysses|Agamemnon|Bertram|Parolles|Lafew|Lucio|Mariana|Pompey|Maria|Fabian|Balthasar|Escalus|Lady Macduff|Lady Capulet|Lady Montague'] },
  bones: { name: 'Bones in the human body', drop: / bones?$/i, tiers: [
    'Femur=Thighbone=Thigh|Skull=Cranium|Rib=Ribs|Tibia=Shinbone=Shin|Fibula|Humerus',
    'Patella=Kneecap|Radius|Ulna|Clavicle=Collarbone=Collar|Scapula=Shoulder Blade|Pelvis|Sternum=Breastbone=Breast|Mandible=Jawbone=Jaw|Coccyx=Tailbone=Tail|Vertebra=Vertebrae',
    'Sacrum|Stapes=Stirrup|Incus=Anvil|Malleus=Hammer|Metatarsal=Metatarsals|Metacarpal=Metacarpals|Phalanx=Phalanges|Carpal=Carpals|Tarsal=Tarsals|Calcaneus=Heel|Maxilla|Ilium',
    'Talus=Ankle|Atlas|Axis|Hyoid|Ischium|Pubis|Zygomatic=Cheekbone=Cheek|Frontal|Parietal|Occipital|Temporal|Scaphoid|Nasal',
    'Ethmoid|Sphenoid|Vomer|Lacrimal|Palatine|Lunate|Triquetral=Triquetrum|Pisiform|Trapezium|Trapezoid|Capitate|Hamate|Navicular|Cuboid|Cuneiform|Manubrium|Xiphoid=Xiphoid Process|Sesamoid|Inferior Nasal Concha'] },
  composers: { name: 'Classical composers', lastName: true, tiers: [
    'Mozart|Beethoven|Bach|Tchaikovsky|Chopin',
    'Vivaldi|Handel|Brahms|Wagner|Verdi|Debussy|Schubert|Haydn|Strauss|Liszt|Puccini|Mendelssohn',
    'Schumann|Stravinsky|Rachmaninoff=Rachmaninov|Mahler|Ravel|Dvořák|Grieg|Copland|Gershwin|Rossini|Holst|Prokofiev|Shostakovich|Bizet|Bernstein|Elgar|Pachelbel|Satie',
    'Berlioz|Sibelius|Rimsky-Korsakov|Mussorgsky|Saint-Saëns|Barber|Bartók|Cage|Glass|Schoenberg|Britten|Vaughan Williams|Purcell|Monteverdi|Telemann|Scarlatti|Fauré|Ives|Bruckner|Paganini|Smetana|Donizetti|Offenbach|Reich|Pärt|Corelli|Gluck|Orff|Borodin|Sousa|Joplin',
    'Janáček|Messiaen|Berg|Webern|Ligeti|Boulez|Stockhausen|Hildegard=Hildegard of Bingen=Hildegard von Bingen|Palestrina|Byrd|Tallis|Couperin|Rameau|Lully|Albinoni|Boccherini|Buxtehude|Bellini|Massenet|Gounod|Delibes|Franck|Dukas|Poulenc|Milhaud|Honegger|Varèse|Hindemith|Weill|Kodály|Khachaturian|Scriabin|Glazunov|Balakirev|Glinka|Nielsen|Delius|Walton|Tippett|Hummel|Czerny|Clementi|Salieri|Weber|Bruch|Humperdinck|Wolf|Albéniz|Granados|Falla=de Falla|Rodrigo|Villa-Lobos|Ginastera|Piazzolla|Górecki|Penderecki|Lutosławski|Adams|Price|Still|Beach|Chaminade|Boulanger|Tailleferre|Saariaho|Gubaidulina|Takemitsu|Dowland|Josquin=Josquin des Prez|Machaut|Dufay|Gesualdo|Schütz|Respighi|Leoncavallo|Mascagni|Chausson|Crumb|Carter|Feldman|Riley'] },
  painters: { name: 'Painters', lastName: true, tiers: [
    'Picasso|Van Gogh|Da Vinci=Leonardo|Monet|Michelangelo|Rembrandt',
    'Dalí|Warhol|Matisse|Renoir|Pollock|Kahlo|Raphael|Vermeer|Cézanne|Manet|Degas|O’Keeffe=O’Keefe',
    'Klimt|Munch|Gauguin|Botticelli|Caravaggio|Goya|Hopper|Rothko|Kandinsky|Seurat|Chagall|Magritte|Mondrian|Basquiat|Lichtenstein|Rockwell|Turner|Titian|El Greco=Greco|Rivera|Klee|Miró|Wyeth',
    'Hockney|Banksy|Bacon|Freud|Velázquez|Rubens|Dürer|Bosch|Bruegel=Brueghel|Van Eyck|Donatello|Giotto|Toulouse-Lautrec|Pissarro|Cassatt|Whistler|Sargent|Homer|Haring|Johns|Rauschenberg|De Kooning|Constable|Blake|Gainsborough|Hals|Holbein|Tintoretto|Modigliani|Rousseau|Braque|Escher|Kinkade|Audubon|Bierstadt|Remington',
    'Morisot|Sisley|Delacroix|Ingres|David|Courbet|Millet|Géricault|Watteau|Fragonard|Boucher|Chardin|Poussin|Corot|Bonnard|Vuillard|Redon|Moreau|Signac|Derain|Vlaminck|Dufy|Léger|Gris|Delaunay|Duchamp|Ernst|Tanguy|De Chirico|Morandi|Boccioni|Schiele|Kokoschka|Kirchner|Marc|Nolde|Beckmann|Dix|Richter|Kiefer|Malevich|Popova|Repin|Friedrich|Cranach|Grünewald|Bellini|Giorgione|Veronese|Canaletto|Tiepolo|Gentileschi|Carracci|Parmigianino|Bronzino|Pontormo|Mantegna|Masaccio|Uccello|Fra Angelico|Piero della Francesca|Zurbarán|Murillo|Ribera|Steen|Ruisdael|Leyster|Reynolds|Stubbs|Hogarth|Millais|Rossetti|Waterhouse|Spencer|Riley|Copley|Stuart|West|Cole|Church|Eakins|Bellows|Benton|Wood|Hartley|Dove|Lawrence|Bearden|Motherwell|Kline|Krasner|Frankenthaler|Mitchell|Martin|Stella|Twombly|Ruscha|Thiebaud|Close|Wiley|Marshall|Orozco|Siqueiros|Tamayo|Carrington|Varo|Botero|Hokusai|Hiroshige|Kusama|Kauffman|Vigée Le Brun|Carr'] },
  philosophers: { name: 'Philosophers', lastName: true, tiers: [
    'Plato|Socrates|Aristotle|Nietzsche|Descartes|Confucius',
    'Kant|Marx|Locke|Hume|Sartre|Rousseau|Voltaire|Hobbes|Machiavelli',
    'Kierkegaard|Camus|Hegel|Spinoza|Pascal|Mill|Bacon|Aquinas|Seneca|Marcus Aurelius=Aurelius|Epicurus|Schopenhauer|Wittgenstein|Heidegger|Foucault|Bentham|Russell|De Beauvoir=Beauvoir|Augustine|Lao Tzu=Laozi|Thoreau|Emerson|Montesquieu|Epictetus|Diogenes|Pythagoras|Zeno',
    'Leibniz|Berkeley|Arendt|Popper|Rawls|Derrida|Heraclitus|Parmenides|Democritus|Cicero|Dewey|James|Paine|Wollstonecraft|Chomsky|Rand|Avicenna|Averroes|Maimonides|Sun Tzu|Mencius|Erasmus|More|Singer|Smith|Burke|Husserl|Thales|Boethius',
    'Anaximander|Anaximenes|Empedocles|Anaxagoras|Protagoras|Gorgias|Plotinus|Lucretius|Hypatia|Abelard|Anselm|Ockham=Occam|Duns Scotus|Al-Ghazali|Al-Farabi|Ibn Khaldun|Zhuangzi=Chuang Tzu|Xunzi|Nagarjuna|Shankara|Montaigne|Malebranche|Vico|Diderot|Fichte|Schelling|Feuerbach|Engels|Comte|Spencer|Peirce|Frege|Moore|Bergson|Santayana|Whitehead|Carnap|Ayer|Ryle|Austin|Quine|Kripke|Putnam|Davidson|Searle|Dennett|Nagel|Nozick|Kuhn|Feyerabend|Lakatos|Adorno|Horkheimer|Marcuse|Benjamin|Habermas|Gadamer|Ricoeur|Merleau-Ponty|Levinas|Deleuze|Lyotard|Baudrillard|Althusser|Gramsci|Lukács|Weil|Anscombe|Foot|Murdoch|Midgley|Nussbaum|MacIntyre|Parfit|Williams|Rorty|Butler|Žižek|Appiah|West|Fanon|Unamuno|Ortega y Gasset|Buber|Jaspers|Cavendish|Astell|Reid|Shaftesbury|Pyrrho|Chrysippus|Theophrastus|Antisthenes|Sextus Empiricus|Proclus|Porphyry|Bruno|Campanella|Grotius|Pufendorf|Godwin|Bakunin|Kropotkin|Nishida|Sen'] },
  novelists: { name: 'Novelists', lastName: true, tiers: [
    'Dickens|Austen|Hemingway|Twain|King|Rowling|Tolstoy|Orwell',
    'Fitzgerald|Steinbeck|Dostoevsky=Dostoyevsky|Faulkner|Brontë|Woolf|Melville|Hawthorne|Tolkien|Christie|Verne|Wells|Hugo|Joyce|Kafka|Shelley|Stoker|Wilde',
    'Lee|Salinger|Morrison|Atwood|Vonnegut|Bradbury|Huxley|Nabokov|García Márquez=Márquez|Hardy|Eliot|Conrad|Kipling|Stevenson|Defoe|Swift|Cervantes|Dumas|Flaubert|Camus|Kerouac|Heller|Asimov|Le Guin|Herbert|Grisham|McCarthy|Alcott|Lewis|Golding|Brown|Patterson|Crichton|London|Clancy|Poe|Walker',
    'Angelou|Baldwin|Ellison|Wright|Hurston|Wharton|Cather|James|Dreiser|Sinclair|Capote|Plath|Mailer|Roth|Updike|Bellow|Pynchon|DeLillo|Irving|Murakami|Ishiguro|Rushdie|Achebe|Adichie|Allende|Borges|Balzac|Zola|Stendhal|Proust|Sartre|Voltaire|Goethe|Mann|Hesse|Grass|Turgenev|Gogol|Pasternak|Solzhenitsyn|Bulgakov|Eco|Calvino|Greene|Waugh|Forster|Lawrence|Thackeray|Trollope|Gaskell|Scott|Fielding|Richardson|Fleming|le Carré|du Maurier|McEwan|Amis|Zadie Smith=Smith|Mantel|Pratchett|Gaiman|Adams|Clarke|Heinlein|Dick|Gibson|Stephenson|Martin|Sanderson|Butler|Whitehead|Franzen|Wallace|Tan|Kingsolver|Proulx|Robinson|Erdrich|Tartt|Patchett|Strout|Hosseini|Roy|Collins|Meyer|Chandler|Hammett|Doyle=Conan Doyle|Stowe|Crane|Cooper|Bellamy|Porter|O’Connor|McCullers|Welty|Doctorow|Kesey|Stegner|Haruf|Abbey|L’Amour|Grey|Steel|Roberts|Rand|Puzo|Michener|Uris|Follett|Child|Connelly|Larsson|Cussler|Ludlum|Koontz',
    'Spark|Murdoch|Lessing|Drabble|Byatt|Rhys|Bowen|Pym|Barnes|Coetzee|Gordimer|Paton|Soyinka|Okri|Ngũgĩ|Mahfouz|Pamuk|Oz|Grossman|Kundera|Hašek|Čapek|Lem|Sienkiewicz|Tokarczuk|Kertész|Krasznahorkai|Saramago|Pessoa|Eça de Queirós|Machado de Assis|Lispector|Amado|Coelho|Bolaño|Cortázar|Fuentes|Rulfo|Vargas Llosa|Carpentier|Cela|Marías|Ferrante|Moravia|Svevo|Levi|Lampedusa|Manzoni|Ginzburg|Colette|Gide|Malraux|Céline|Duras|Sand|Perec|Houellebecq|Modiano|Ernaux|Yourcenar|Beckett|Böll|Döblin|Musil|Broch|Bernhard|Sebald|Fontane|Hamsun|Undset|Knausgård|Lagerlöf|Laxness|Goncharov|Lermontov|Zamyatin|Platonov|Sōseki|Mishima|Kawabata|Tanizaki|Oe|Ogawa|Mo Yan|Cao Xueqin|Lahiri|Desai|Seth|Narayan|Mistry|Ondaatje|Munro|Davies|Richler|White|Carey|Malouf|Stead|Frame|Burney|Radcliffe|Edgeworth|Sterne|Smollett|Bunyan|Behn|Meredith|Gissing|Ford|Bennett|Galsworthy|Maugham|Isherwood|Burgess|Fowles|Ballard|Carter|Winterson|Hollinghurst|Mitchell|Tóibín|Banville|Enright|O’Brien|Rooney|Chopin|Howells|Norris|Anderson|Dos Passos|Wolfe|West|Wilder|Agee|Warren|Malamud|Singer|Gaddis|Gass|Barth|Barthelme|Hawkes|Coover|Reed|Oates|Tyler|Didion|Naylor|Silko|Momaday|Welch|Alexie|Cisneros|Díaz|Egan|Moore|Saunders|Ward|Jones|Vuong|Lerner'] },
  scientists: { name: 'Scientists', lastName: true, tiers: [
    'Einstein|Newton|Darwin|Curie|Galileo=Galilei|Hawking|Tesla',
    'Edison|Pasteur|Copernicus|Franklin|Sagan|Oppenheimer|Bell|Kepler|Mendel|Nobel|Goodall|Fleming|Turing|Freud|Da Vinci=Leonardo',
    'Bohr|Schrödinger|Heisenberg|Faraday|Fermi|Feynman|Hubble|Watson|Crick|Planck|Carver|Salk|Pavlov|Archimedes|Hooke|Halley|Volta|Ampère|Ohm|Celsius|Fahrenheit|Kelvin|Mendeleev|Tyson|Descartes|Pascal|Aristotle|Lovelace|Carson',
    'Maxwell|Rutherford|Dirac|Pauli|Boyle|Lavoisier|Dalton|Avogadro|Hertz|Joule|Watt|Linnaeus|Wallace|Leeuwenhoek=van Leeuwenhoek|Jenner|Lister|Koch|Röntgen|Becquerel|Brahe|Cavendish|Priestley|Gauss|Euler|Leibniz|Coulomb|Doppler|Jung|Skinner|Pauling|McClintock|Meitner|Hopper|Fossey|Leakey|Hippocrates|Ptolemy|Euclid|Pythagoras|Huygens|Von Neumann=Neumann|Teller|Higgs|Penrose|Nye|Geiger|Humboldt|Audubon|Cousteau|Jemison|Doudna',
    'Boltzmann|Born|Bose|Chandrasekhar|Noether|Wu|Gell-Mann|Hahn|Haber|Bosch|Kekulé|Berzelius|Davy|Arrhenius|Gibbs|Carnot|Clausius|Helmholtz|Fourier|Laplace|Lagrange|Poincaré|Riemann|Ramanujan|Fibonacci|Fermat|Cassini|Herschel|Messier|Leavitt|Cannon|Payne-Gaposchkin=Payne|Burnell=Bell Burnell|Rubin|Hoyle|Lemaître|Eddington|Oort|Kuiper|Tombaugh|Lowell|Goddard|von Braun|Hutton|Lyell|Wegener|Richter|Tharp|Anning|Agassiz|Cuvier|Lamarck|Haeckel|Huxley|Mayr|Gould|Dawkins|Wilson|Margulis|Morgan|Avery|Chargaff|Wilkins|Sanger|Venter|Hodgkin|Perutz|Krebs|Harvey|Vesalius|Galen|Avicenna|Alhazen|Al-Khwarizmi|Hypatia|Eratosthenes|Aristarchus|Hipparchus|Democritus|Torricelli|Bernoulli|Galvani|Oersted=Ørsted|Henry|Gilbert|Michelson|Morley|Mach|Millikan|Thomson|Chadwick|Lawrence|Seaborg|Szilard|Bethe|Wheeler|Schwinger|Dyson|Weinberg|Salam|Thorne|Compton|De Broglie|Bragg|Raman|Mandelbrot|Shannon|Piaget|Milgram|Lorenz|Tinbergen|Von Frisch|Sabin|Banting|Domagk|Ehrlich|Semmelweis|Snow|Ross|Charpentier|Karikó|Tu|Mullis|Yalow|Johnson|Mitchell|Merian|Bunsen|Kirchhoff|Fraunhofer|Foucault|Fresnel|Young|Stokes|Tyndall|Brown|Schwann|Schleiden|Virchow|Golgi|Ramón y Cajal=Cajal'] },
  dogs: { name: 'Dog breeds', tiers: [
    'Labrador=Labrador Retriever=Lab|Golden Retriever|German Shepherd|Poodle|Bulldog|Chihuahua|Beagle',
    'Pug|Husky=Siberian Husky|Boxer|Rottweiler|Dalmatian|Great Dane|Corgi=Welsh Corgi=Pembroke Welsh Corgi|Dachshund=Wiener Dog|Doberman=Doberman Pinscher|Shih Tzu|Yorkie=Yorkshire Terrier|Border Collie|Collie=Rough Collie|Pit Bull=American Pit Bull Terrier|Pomeranian',
    'Greyhound|Cocker Spaniel|French Bulldog=Frenchie|Saint Bernard|Boston Terrier|Jack Russell=Jack Russell Terrier|Maltese|Basset Hound|Bloodhound|Mastiff|Australian Shepherd=Aussie|Schnauzer|Chow Chow=Chow|Akita|Shiba Inu|Malamute=Alaskan Malamute|Newfoundland|Bernese Mountain Dog=Bernese|Irish Setter|Scottish Terrier=Scottie|Westie=West Highland White Terrier|Cavalier King Charles Spaniel=King Charles Spaniel|Pointer|Whippet',
    'Weimaraner|Vizsla|Havanese|Bichon Frise|Pekingese|Papillon|Afghan Hound|Airedale=Airedale Terrier|Cairn Terrier|Rhodesian Ridgeback|Great Pyrenees|Samoyed|Shar-Pei|Shetland Sheepdog=Sheltie|Old English Sheepdog|Springer Spaniel|Australian Cattle Dog=Blue Heeler=Cattle Dog|Irish Wolfhound|Foxhound|Coonhound|Fox Terrier|Bull Terrier|Cane Corso|Lhasa Apso|Portuguese Water Dog|Brittany=Brittany Spaniel|Miniature Pinscher|Standard Schnauzer|Belgian Malinois=Malinois|Rat Terrier|English Setter|Gordon Setter|Setter|Keeshond',
    'Basenji|Borzoi|Saluki|Puli|Komondor|Kuvasz|Leonberger|Affenpinscher|Bouvier des Flandres=Bouvier|Briard|Beauceron|Bedlington Terrier|Border Terrier|Brussels Griffon|Catahoula=Catahoula Leopard Dog|Chinese Crested|Curly-Coated Retriever|Flat-Coated Retriever|Chesapeake Bay Retriever|Nova Scotia Duck Tolling Retriever=Toller|Dandie Dinmont Terrier=Dandie Dinmont|English Toy Spaniel|Field Spaniel|Clumber Spaniel|Sussex Spaniel|Finnish Spitz|Norwegian Elkhound|Ibizan Hound|Pharaoh Hound|Scottish Deerhound=Deerhound|Harrier|Otterhound|Plott Hound=Plott|Italian Greyhound|Japanese Chin|Kerry Blue Terrier|Lakeland Terrier|Lowchen|Norfolk Terrier|Norwich Terrier|Sealyham Terrier|Skye Terrier|Welsh Terrier|Staffordshire Bull Terrier=Staffie|Neapolitan Mastiff|Bullmastiff|Dogue de Bordeaux|Dogo Argentino|Tibetan Mastiff|Tibetan Terrier|Tibetan Spaniel|Schipperke|Silky Terrier|Spinone Italiano=Spinone|Lagotto Romagnolo=Lagotto|Coton de Tulear|Xoloitzcuintli=Xolo|Azawakh|Sloughi|Pumi|Canaan Dog|Anatolian Shepherd|Entlebucher|Boerboel'] },
  myth: { name: 'Gods and characters in Greek myths', tiers: [
    'Zeus|Poseidon|Hades|Athena|Aphrodite|Hercules=Heracles|Medusa',
    'Apollo|Ares|Hermes|Hera|Artemis|Achilles|Odysseus|Pandora|Cyclops|Minotaur|Persephone|Eros|Icarus|Perseus',
    'Demeter|Dionysus|Hephaestus|Pegasus|Prometheus|Atlas|Narcissus|Midas|Orpheus|Theseus|Helen=Helen of Troy|Cerberus|Oedipus|Cronus=Kronos|Hector|Paris|Agamemnon|Sisyphus|Hydra|Jason|Medea|Chimera|Orion|Gaia|Nike',
    'Hestia|Daedalus|Eurydice|Ariadne|Echo|Tantalus|Andromeda|Cassandra|Penelope|Circe|Calypso|Ajax|Patroclus|Menelaus|Priam|Polyphemus|Pan|Hypnos|Morpheus|Helios|Selene|Eos|Uranus|Rhea|Adonis|Psyche|Antigone|Electra|Orestes|Clytemnestra|Atalanta|Bellerophon|Charon|Triton|Hecate|Nemesis|Iris|Hebe|Asclepius|Leda|Europa|Io|Daphne|Castor|Pollux|Chiron|Sphinx|Scylla|Charybdis|Cassiopeia|Galatea|Pygmalion|Phoebe|Ganymede|Clio|Calliope',
    'Thanatos|Nyx|Erebus|Chaos|Tartarus|Hyperion|Oceanus|Tethys|Themis|Mnemosyne|Coeus|Crius|Iapetus|Theia|Metis|Leto|Maia|Semele|Danaë|Alcmene|Callisto|Arachne|Actaeon|Phaethon|Hyacinthus|Endymion|Tithonus|Tiresias|Creon|Jocasta|Laius|Iphigenia|Aegisthus|Atreus|Thyestes|Pelops|Niobe|Cadmus|Pentheus|Philoctetes|Diomedes|Nestor|Telemachus|Nausicaa|Laertes|Aeneas|Hecuba|Andromache|Polyxena|Sarpedon|Meleager|Peleus|Thetis|Deucalion|Pyrrha|Epimetheus|Erato|Euterpe|Melpomene|Polyhymnia|Terpsichore|Thalia|Urania|Clotho|Lachesis|Atropos|Tyche|Eris|Enyo|Phobos|Deimos|Boreas|Zephyrus=Zephyr|Notus|Eurus|Aeolus|Proteus|Nereus|Amphitrite|Glaucus|Silenus|Priapus|Hymen|Typhon|Echidna|Ladon|Argus|Stheno|Euryale|Geryon|Antaeus|Procrustes|Hippolyta|Hippolytus|Phaedra|Pasiphaë|Minos|Rhadamanthus|Talos|Nessus|Deianira|Arion|Marsyas|Baucis|Philemon|Hero|Leander|Pyramus|Thisbe|Erichthonius|Styx|Ixion|Salmacis|Hermaphroditus|Alcestis|Admetus|Caeneus|Neoptolemus'] },
  cheeses: { name: 'Cheeses', drop: / cheese$/i, tiers: [
    'Cheddar|Mozzarella|Swiss|Parmesan=Parmigiano-Reggiano=Parmigiano|American',
    'Brie|Provolone|Feta|Gouda|Blue=Bleu|Cream|Cottage|Pepper Jack|Monterey Jack=Jack=Monterey|Colby|Goat=Chèvre|Ricotta|String',
    'Gruyère|Camembert|Gorgonzola|Havarti|Muenster=Munster|Asiago|Romano=Pecorino Romano=Pecorino|Colby-Jack|Roquefort|Stilton|Manchego|Mascarpone|Queso Fresco|Cotija|Halloumi|Velveeta',
    'Limburger|Edam|Fontina|Boursin|Burrata|Emmental=Emmentaler|Paneer|Grana Padano|Jarlsberg|Queso Oaxaca=Oaxaca|Neufchâtel|Comté|Farmer|Brick|Wensleydale|Raclette|Red Leicester|Double Gloucester=Gloucester|Panela|Curds=Cheese Curds',
    'Taleggio|Reblochon|Époisses|Port Salut|Morbier|Mimolette|Pont-l’Évêque|Livarot|Cantal|Beaufort|Ossau-Iraty|Tomme de Savoie=Tomme|Saint-Nectaire|Vacherin|Fourme d’Ambert|Humboldt Fog|Caerphilly|Cheshire|Lancashire|Shropshire Blue|Stinking Bishop|Cornish Yarg=Yarg|Dubliner|Cashel Blue|Cabrales|Idiazabal|Mahón|Tetilla|Bel Paese|Scamorza|Caciocavallo|Stracchino|Crescenza|Robiola|Ricotta Salata|Appenzeller|Tête de Moine|Tilsit|Cambozola|Gjetost=Brunost|Danbo|Leerdammer|Maasdam|Limburg|Quark|Labneh|Kasseri|Kefalotyri|Graviera|Mizithra|Queso Blanco|Chihuahua|Oka|Teleme|Dry Jack|Liederkranz|Cougar Gold|Cooper'] },
  // Written in the puzzle maker, which knows it by this id.
  typesofnut_2764: { name: 'Types of nut', drop: / nuts?$/i, tiers: [
    'Peanut=Groundnut=Goober|Almond|Walnut|Cashew|Pecan|Pistachio|Hazelnut=Filbert=Cobnut',
    'Macadamia|Brazil nut=Brazil=Para|Chestnut|Coconut|Pine nut=Pine=Pignoli=Pinon=Pinyon',
    'Acorn|Hickory nut=Hickory|Beechnut|Butternut|Black walnut|Kola nut=Kola=Cola|Horse chestnut=Conker|Betel nut=Betel=Areca',
    'Pili nut=Pili|Candlenut=Kukui|Shea nut=Shea|Ginkgo nut=Ginkgo|Heartnut|Chinquapin=Chinkapin|Tiger nut=Tiger=Chufa|Hican|Tagua nut=Tagua=Ivory',
    'Bunya nut=Bunya|Mongongo nut=Mongongo|Baru nut=Baru|Marula nut=Marula|Sapucaia nut=Sapucaia=Paradise|Gevuina=Chilean hazelnut|Yellowhorn|Bambara groundnut=Bambara|Breadnut|Malabar chestnut|Ogbono nut=Ogbono|Karuka nut=Karuka'] },
};
