// One puzzle a day, in order, then back to the first one with four groups.
// Append new ones to the end: inserting or reordering changes which puzzle today is.
// `npm test` checks that every puzzle has exactly one solution.
export const START = '2026-12-26'; // the date of puzzle 1
export const TIME_ZONE = 'America/Denver'; // a new puzzle starts at midnight here

export const THREES = 2; // the first two days had three groups. They stay in the archive but never repeat.
export const PUZZLES = [
  { presidents: ['Taylor', 'Tyler', 'Carter', 'Grant'], capitals: ['Helena', 'Madison', 'Jackson', 'Austin'], states: ['Virginia', 'Georgia', 'Montana', 'Washington'] },
  { elements: ['Mercury', 'Gold', 'Tin', 'Lead'], romans: ['Saturn', 'Apollo', 'Juno', 'Flora'], constellations: ['Hercules', 'Taurus', 'Aries', 'Gemini'] },
  // Four groups from here. Monday, December 28 is the first.
  { states: ['Texas', 'Florida', 'Maine', 'Ohio'], dogs: ['Bulldog', 'Corgi', 'Dachshund', 'Rottweiler'], cheeses: ['Cheddar', 'Mozzarella', 'Parmesan', 'Gouda'], instruments: ['Guitar', 'Piano', 'Trumpet', 'Violin'] },
  { countries: ['Turkey', 'Brazil', 'Egypt', 'Canada'], birds: ['Eagle', 'Robin', 'Penguin', 'Owl'], typesofnut_2764: ['Almond', 'Pecan', 'Walnut', 'Pistachio'], gems: ['Ruby', 'Emerald', 'Diamond', 'Pearl'] },
  { elements: ['Gold', 'Silver', 'Oxygen', 'Mercury'], romans: ['Jupiter', 'Venus', 'Neptune', 'Cupid'], trees: ['Oak', 'Maple', 'Pine', 'Willow'], bones: ['Femur', 'Pelvis', 'Fibula', 'Humerus'] },
  { presidents: ['Washington', 'Lincoln', 'Kennedy', 'Obama'], capitals: ['Phoenix', 'Austin', 'Denver', 'Boston'], constellations: ['Orion', 'Leo', 'Gemini', 'Pegasus'], countries: ['Japan', 'Kenya', 'Peru', 'Norway'] },
  { myth: ['Zeus', 'Hercules', 'Medusa', 'Achilles'], moons: ['Titan', 'Europa', 'Phobos', 'Triton'], parks: ['Yellowstone', 'Zion', 'Glacier', 'Everglades'], composers: ['Mozart', 'Beethoven', 'Bach', 'Chopin'] },
  { shakespeare: ['Romeo', 'Juliet', 'Hamlet', 'Othello'], nato: ['Oscar', 'Victor', 'Charlie', 'Golf'], painters: ['Picasso', 'Monet', 'Michelangelo', 'Rembrandt'], novelists: ['Dickens', 'Twain', 'Austen', 'Orwell'] },
  { scientists: ['Einstein', 'Darwin', 'Pascal', 'Descartes'], philosophers: ['Plato', 'Socrates', 'Nietzsche', 'Confucius'], greek: ['Alpha', 'Beta', 'Omega', 'Pi'], nfl: ['Cowboys', 'Eagles', 'Saints', 'Lions'] },
  { pasta: ['Spaghetti', 'Macaroni', 'Lasagna', 'Ravioli'], states: ['California', 'Alaska', 'Colorado', 'Hawaii'], birds: ['Flamingo', 'Parrot', 'Crow', 'Duck'], instruments: ['Flute', 'Harp', 'Banjo', 'Saxophone'] },
  { countries: ['China', 'Italy', 'Greece', 'Mexico'], gems: ['Sapphire', 'Amber', 'Opal', 'Jade'], dogs: ['Chihuahua', 'Labrador', 'Dalmatian', 'Greyhound'], cheeses: ['Brie', 'Feta', 'Swiss', 'Provolone'] },
  { trees: ['Redwood', 'Sequoia', 'Spruce', 'Magnolia'], parks: ['Yosemite', 'Arches', 'Olympic', 'Denali'], bones: ['Skull', 'Rib', 'Tibia', 'Patella'], myth: ['Poseidon', 'Athena', 'Narcissus', 'Pandora'] },
  { elements: ['Helium', 'Iron', 'Carbon', 'Copper'], romans: ['Mars', 'Apollo', 'Saturn', 'Mercury'], constellations: ['Taurus', 'Aries', 'Pisces', 'Cassiopeia'], nba: ['Rockets', 'Suns', 'Magic', 'Heat'] },
  { composers: ['Vivaldi', 'Handel', 'Tchaikovsky', 'Brahms'], painters: ['Van Gogh', 'Warhol', 'Da Vinci', 'Dalí'], instruments: ['Cello', 'Clarinet', 'Tuba', 'Harmonica'], scientists: ['Newton', 'Tesla', 'Galileo', 'Curie'] },
  { novelists: ['Hemingway', 'Tolkien', 'Rowling', 'Wilde'], shakespeare: ['Macbeth', 'Falstaff', 'Iago', 'Brutus'], moons: ['Miranda', 'Ariel', 'Titania', 'Callisto'], capitals: ['Helena', 'Santa Fe', 'Nashville', 'Honolulu'] },
  { philosophers: ['Kant', 'Marx', 'Locke', 'Bacon'], greek: ['Gamma', 'Sigma', 'Theta', 'Delta'], nato: ['Foxtrot', 'Echo', 'Kilo', 'Whiskey'], countries: ['Cuba', 'Jordan', 'India', 'Ireland'] },
];

// Only for the test version at /try: a week that gets harder, Monday to Sunday. Not live until approved.
export const TRIALS = [
  { withkeys: ['Piano', 'Map', 'Computer', 'Florida'], states: ['Georgia', 'Texas', 'Hawaii', 'Ohio'], countries: ['Japan', 'Egypt', 'Mexico', 'Canada'], instruments: ['Guitar', 'Violin', 'Trumpet', 'Harp'] },
  { melts: ['Ice', 'Chocolate', 'Candle', 'Snowman'], elements: ['Gold', 'Iron', 'Helium', 'Carbon'], cheeses: ['Cheddar', 'Swiss', 'Brie', 'Gouda'], parks: ['Glacier', 'Zion', 'Arches', 'Yosemite'] },
  { withteeth: ['Comb', 'Rake', 'Shark', 'Gear'], withstrings: ['Violin', 'Kite', 'Puppet', 'Banjo'], instruments: ['Trumpet', 'Tuba', 'Flute', 'Harmonica'], birds: ['Eagle', 'Owl', 'Crane', 'Swan'] },
  { shells: ['Turtle', 'Egg', 'Taco', 'Snail'], catching: ['Cold', 'Bus', 'Wave', 'Fish'], typesofnut_2764: ['Almond', 'Pistachio', 'Pecan', 'Walnut'], countries: ['Brazil', 'Turkey', 'Peru', 'Norway'] },
  { ball: ['Snow', 'Base', 'Foot', 'Cannon'], board: ['Key', 'Skate', 'Score', 'Dash'], withteeth: ['Saw', 'Zipper', 'Vampire', 'Crocodile'], bones: ['Skull', 'Rib', 'Femur', 'Pelvis'] },
  { withrings: ['Saturn', 'Tree', 'Circus', 'Telephone'], withwings: ['Airplane', 'Angel', 'Hospital', 'Butterfly'], catching: ['Train', 'Thief', 'Flu', 'Ball'], romans: ['Venus', 'Mars', 'Cupid', 'Diana'] },
  { untouched: ['Promise', 'Record', 'Heart', 'Ice'], melts: ['Butter', 'Popsicle', 'Crayon', 'Wax'], pairs: ['Dice', 'Scissors', 'Skis', 'Socks'], elements: ['Gold', 'Iron', 'Mercury', 'Helium'] },
];
