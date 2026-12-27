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
  // Numbered books count as one: 1 Kings and 2 Kings are both Kings.
  bible: { name: 'Books of the Bible', lastName: true, tiers: [
    'Genesis|Exodus|Matthew|Mark|Luke|John|Revelation=Revelations|Psalms=Psalm',
    'Proverbs|Leviticus|Numbers|Deuteronomy|Acts=Acts of the Apostles|Romans|Job|Corinthians|Isaiah|Daniel|Ruth',
    'Joshua|Judges|Samuel|Kings|Chronicles|Ecclesiastes|Jeremiah|Ezekiel|Jonah|Ephesians|Galatians|Hebrews|James|Peter|Timothy|Esther|Song of Solomon=Song of Songs',
    'Ezra|Nehemiah|Lamentations|Hosea|Joel|Amos|Micah|Malachi|Philippians|Colossians|Thessalonians|Titus|Philemon|Jude',
    'Obadiah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Tobit|Judith|Maccabees|Wisdom=Wisdom of Solomon|Sirach=Ecclesiasticus|Baruch'] },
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
};
