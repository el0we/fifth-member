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
  { bible: ['Kings', 'Numbers', 'Judges', 'Acts'], nba: ['Magic', 'Heat', 'Jazz', 'Thunder'], nhl: ['Lightning', 'Wild', 'Flames', 'Stars'] },
  { moons: ['Europa', 'Titan', 'Callisto', 'Io'], shakespeare: ['Titania', 'Oberon', 'Puck', 'Ophelia'], romans: ['Janus', 'Cupid', 'Mars', 'Juno'] },
  { parks: ['Sequoia', 'Redwood', 'Joshua Tree', 'Everglades'], nba: ['Timberwolves', 'Grizzlies', 'Hawks', 'Hornets'], nfl: ['Bears', 'Rams', 'Eagles', 'Falcons'] },
  { nato: ['Romeo', 'Oscar', 'Charlie', 'Mike'], shakespeare: ['Hamlet', 'Othello', 'Viola', 'Portia'], bible: ['Mark', 'Luke', 'Ruth', 'Daniel'] },
  { shakespeare: ['Helena', 'Albany', 'Duncan', 'Orlando'], capitals: ['Juneau', 'Boise', 'Olympia', 'Pierre'], parks: ['Olympic', 'Denali', 'Glacier', 'Acadia'] },
  { nhl: ['Jets', 'Panthers', 'Kings', 'Devils'], nfl: ['Saints', 'Giants', 'Titans', 'Vikings'], moons: ['Titan', 'Pandora', 'Atlas', 'Triton'] },
  { presidents: ['Washington', 'Cleveland', 'Monroe', 'Taft'], states: ['Virginia', 'Georgia', 'Montana', 'Nevada'], parks: ['Theodore Roosevelt', 'Shenandoah', 'Virgin Islands', 'Indiana Dunes'] },
  { greek: ['Pi', 'Rho', 'Chi', 'Tau'], bible: ['Job', 'Amos', 'Joel', 'Ezra'], elements: ['Tin', 'Zinc', 'Iron', 'Neon'] },
  { cars: ['Eagle', 'Triumph', 'Saturn', 'Rambler'], nba: ['Hawks', 'Bulls', 'Bucks', 'Raptors'], nhl: ['Sharks', 'Ducks', 'Penguins', 'Bruins'] },
  { elements: ['Titanium', 'Radium', 'Krypton', 'Helium'], moons: ['Titania', 'Phoebe', 'Calypso', 'Miranda'], constellations: ['Phoenix', 'Hydra', 'Pegasus', 'Draco'] },
  { parks: ['Mammoth Cave', 'Glacier Bay', 'Death Valley', 'Crater Lake'], nhl: ['Mammoth', 'Avalanche', 'Kraken', 'Hurricanes'], constellations: ['Crater', 'Orion', 'Ursa Major', 'Lynx'] },
  { romans: ['Vulcan', 'Victoria', 'Aurora', 'Flora'], moons: ['Pan', 'Rhea', 'Hyperion', 'Prometheus'], cars: ['Saturn', 'Mercury', 'Geo', 'Tucker'] },
  { bible: ['Titus', 'James', 'Esther', 'Timothy'], shakespeare: ['Beatrice', 'Sebastian', 'Jessica', 'Edmund'], presidents: ['Carter', 'Tyler', 'Grant', 'Wilson'] },
  { nba: ['Kings', 'Warriors', 'Wizards', 'Knicks'], nhl: ['Golden Knights', 'Rangers', 'Senators', 'Capitals'], shakespeare: ['King Lear', 'Prospero', 'Duncan', 'Malcolm'] },
];

// Only for the test version at /try.
export const TRIALS = [
  { presidents: ['Lincoln', 'Madison', 'Jackson', 'Reagan'], states: ['Texas', 'Oregon', 'Idaho', 'Vermont'], capitals: ['Denver', 'Boston', 'Columbus', 'Topeka'] },
  { elements: ['Silver', 'Mercury', 'Carbon', 'Krypton'], romans: ['Venus', 'Mars', 'Pluto', 'Diana'], parks: ['Zion', 'Arches', 'Yosemite', 'Badlands'] },
  { nfl: ['Cardinals', 'Browns', 'Packers', 'Chargers'], nba: ['Suns', 'Lakers', 'Nuggets', 'Pistons'], nhl: ['Kings', 'Rangers', 'Blues', 'Oilers'] },
  { shakespeare: ['Miranda', 'Ariel', 'Macbeth', 'Falstaff'], moons: ['Ganymede', 'Phobos', 'Charon', 'Enceladus'], constellations: ['Orion', 'Hydra', 'Leo', 'Cassiopeia'] },
  { bible: ['Genesis', 'John', 'Samuel', 'Peter'], nato: ['Victor', 'Echo', 'Tango', 'Whiskey'], cars: ['Oldsmobile', 'Saab', 'Studebaker', 'Hummer'] },
];
