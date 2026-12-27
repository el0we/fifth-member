// One puzzle a day, in order, then back to the first.
// Append new ones to the end: inserting or reordering changes which puzzle today is.
// `npm test` checks that every puzzle has exactly one solution.
export const START = '2026-12-26'; // the date of puzzle 1
export const TIME_ZONE = 'America/Denver'; // a new puzzle starts at midnight here

export const PUZZLES = [
  // Every card is also a first name.
  { presidents: ['Taylor', 'Tyler', 'Carter', 'Grant'], capitals: ['Helena', 'Madison', 'Jackson', 'Austin'], states: ['Virginia', 'Georgia', 'Montana', 'Washington'] },
  { elements: ['Mercury', 'Gold', 'Tin', 'Lead'], romans: ['Saturn', 'Apollo', 'Juno', 'Flora'], constellations: ['Hercules', 'Taurus', 'Aries', 'Gemini'] },
  { cars: ['Austin', 'Hudson', 'Nash', 'Triumph'], capitals: ['Lincoln', 'Dover', 'Concord', 'Columbia'], presidents: ['Ford', 'Harrison', 'Hayes', 'Nixon'] },
  { nfl: ['Rams', 'Lions', 'Dolphins', 'Bears'], constellations: ['Aries', 'Lyra', 'Perseus', 'Columba'], capitals: ['Phoenix', 'Columbia', 'Pierre', 'Boise'] },
  { nato: ['Delta', 'Romeo', 'Lima', 'Quebec'], greek: ['Theta', 'Sigma', 'Kappa', 'Omega'], states: ['Georgia', 'Maine', 'Kansas', 'Delaware'] },
  { cars: ['Saturn', 'Mercury', 'Pontiac', 'Plymouth'], romans: ['Mars', 'Vulcan', 'Neptune', 'Janus'], elements: ['Cobalt', 'Nickel', 'Neon', 'Copper'] },
  { presidents: ['Ford', 'Grant', 'Pierce', 'Cleveland'], capitals: ['Lincoln', 'Jackson', 'Madison', 'Phoenix'], constellations: ['Orion', 'Draco', 'Hercules', 'Pegasus'] },
  { composers: ['Bach', 'Cage', 'Holst', 'Glass'], painters: ['Monet', 'Turner', 'Klimt', 'Hopper'], philosophers: ['Bacon', 'Locke', 'Plato', 'Hume'] },
  { moons: ['Europa', 'Titan', 'Callisto', 'Io'], shakespeare: ['Titania', 'Oberon', 'Puck', 'Ophelia'], romans: ['Janus', 'Cupid', 'Mars', 'Juno'] },
  { parks: ['Sequoia', 'Redwood', 'Joshua Tree', 'Everglades'], nba: ['Timberwolves', 'Grizzlies', 'Hawks', 'Hornets'], constellations: ['Cygnus', 'Lupus', 'Leo', 'Aquila'] },
  { nato: ['Romeo', 'Oscar', 'Charlie', 'Mike'], shakespeare: ['Hamlet', 'Othello', 'Viola', 'Portia'], novelists: ['Austen', 'Dickens', 'Hemingway', 'Tolstoy'] },
  { shakespeare: ['Helena', 'Albany', 'Duncan', 'Orlando'], capitals: ['Juneau', 'Boise', 'Olympia', 'Pierre'], parks: ['Olympic', 'Denali', 'Glacier', 'Acadia'] },
  { scientists: ['Galileo', 'Hubble', 'Kepler', 'Hawking'], moons: ['Titan', 'Pandora', 'Atlas', 'Triton'], elements: ['Uranium', 'Plutonium', 'Helium', 'Hydrogen'] },
  { presidents: ['Washington', 'Cleveland', 'Monroe', 'Taft'], states: ['Virginia', 'Georgia', 'Montana', 'Nevada'], parks: ['Theodore Roosevelt', 'Shenandoah', 'Virgin Islands', 'Indiana Dunes'] },
  { greek: ['Pi', 'Rho', 'Chi', 'Tau'], painters: ['Klee', 'Goya', 'Dalí', 'Miró'], elements: ['Tin', 'Zinc', 'Iron', 'Neon'] },
  { bones: ['Femur', 'Ulna', 'Sternum', 'Patella'], philosophers: ['Socrates', 'Kant', 'Nietzsche', 'Sartre'], composers: ['Mozart', 'Verdi', 'Chopin', 'Vivaldi'] },
  { elements: ['Titanium', 'Radium', 'Krypton', 'Helium'], moons: ['Titania', 'Phoebe', 'Calypso', 'Miranda'], constellations: ['Phoenix', 'Hydra', 'Pegasus', 'Draco'] },
  { parks: ['Mammoth Cave', 'Glacier Bay', 'Death Valley', 'Crater Lake'], nhl: ['Mammoth', 'Avalanche', 'Kraken', 'Hurricanes'], constellations: ['Crater', 'Orion', 'Ursa Major', 'Lynx'] },
  { romans: ['Vulcan', 'Victoria', 'Aurora', 'Flora'], moons: ['Pan', 'Rhea', 'Hyperion', 'Prometheus'], cars: ['Saturn', 'Mercury', 'Geo', 'Tucker'] },
  { composers: ['Haydn', 'Wagner', 'Brahms', 'Ravel'], shakespeare: ['Beatrice', 'Sebastian', 'Jessica', 'Edmund'], presidents: ['Carter', 'Tyler', 'Grant', 'Wilson'] },
  { philosophers: ['Pascal', 'Descartes', 'Confucius', 'Rousseau'], scientists: ['Newton', 'Curie', 'Pasteur', 'Mendel'], shakespeare: ['King Lear', 'Prospero', 'Duncan', 'Malcolm'] },
];

// Only for the test version at /try.
export const TRIALS = [
  { presidents: ['Lincoln', 'Madison', 'Jackson', 'Reagan'], states: ['Texas', 'Oregon', 'Idaho', 'Vermont'], capitals: ['Denver', 'Boston', 'Columbus', 'Topeka'], dogs: ['Collie', 'Boxer', 'Dalmatian', 'Husky'] },
  { elements: ['Silver', 'Mercury', 'Carbon', 'Krypton'], romans: ['Venus', 'Mars', 'Pluto', 'Diana'], parks: ['Zion', 'Arches', 'Yosemite', 'Badlands'], cheeses: ['Brie', 'Swiss', 'Cheddar', 'Feta'] },
  { myth: ['Zeus', 'Athena', 'Achilles', 'Medusa'], constellations: ['Orion', 'Pegasus', 'Leo', 'Gemini'], greek: ['Alpha', 'Omega', 'Delta', 'Sigma'], nato: ['Echo', 'Tango', 'Bravo', 'Zulu'] },
  { typesofnut_2764: ['Almond', 'Cashew', 'Walnut', 'Pecan'], painters: ['Picasso', 'Warhol', 'Monet', 'Van Gogh'], bones: ['Femur', 'Skull', 'Rib', 'Pelvis'], moons: ['Titan', 'Europa', 'Phobos', 'Atlas'] },
  { shakespeare: ['Romeo', 'Hamlet', 'Macbeth', 'Othello'], nato: ['Oscar', 'Victor', 'Whiskey', 'Foxtrot'], scientists: ['Newton', 'Darwin', 'Einstein', 'Tesla'], dogs: ['Pug', 'Corgi', 'Greyhound', 'Chihuahua'] },
];
