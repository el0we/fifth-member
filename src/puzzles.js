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
];
