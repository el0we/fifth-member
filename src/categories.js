// Each category is its full answer list in five tiers, from obvious to rare.
// "=" adds an accepted spelling. lastName lets "James K. Polk" match "Polk".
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
  // The two lists below are open-ended, so a valid answer could be missing. Add any that players report.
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
};
