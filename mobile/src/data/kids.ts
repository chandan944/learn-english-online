export type KidsLessonId =
  | 'abc'
  | 'phonics'
  | 'numbers'
  | 'colors_shapes'
  | 'animals'
  | 'food'
  | 'opposites'
  | 'body_clothes'
  | 'weather_nature'
  | 'vehicles'
  | 'sight_words'
  | 'stories'
  | 'emotions'
  | 'days_seasons'
  | 'jobs_helpers';

export type KidsGameId =
  | 'odd_one_out'
  | 'peekaboo'
  | 'feed_monster'
  | 'paint_trace'
  | 'rocket_launch'
  | 'magic_garden'
  | 'musical_xylophone'
  | 'pop_letter'
  | 'spell_word'
  | 'count_stars'
  | 'color_shape'
  | 'animal_sound'
  | 'opposite_match'
  | 'vehicle_ride'
  | 'weather_pick'
  | 'memory_flip'
  | 'kid_scramble'
  | 'balloon_pop'
  | 'picture_hunt';

export interface KidsAbcEntry {
  letter: string;
  word: string;
  soundCue: string;
  sentence: string;
  isVowel?: boolean;
  color: string;
  bg: string;
}

export interface KidsPhonicsGroup {
  pattern: string;
  sound: string;
  color: string;
  bg: string;
  words: Array<{ word: string; clue: string; iconKey: string }>;
}

export interface KidsNumberEntry {
  value: number;
  word: string;
  objectLabel: string;
  color: string;
}

export interface KidsColorShapeEntry {
  id: string;
  kind: 'color' | 'shape';
  name: string;
  hex: string;
  soft: string;
  sentence: string;
}

export interface KidsAnimalEntry {
  id: string;
  name: string;
  sound: string;
  fact: string;
  color: string;
  bg: string;
}

export interface KidsFoodEntry {
  id: string;
  name: string;
  taste: string;
  sentence: string;
  color: string;
  bg: string;
}

export interface KidsOppositeEntry {
  id: string;
  leftWord: string;
  rightWord: string;
  leftHint: string;
  rightHint: string;
  color: string;
}

export interface KidsThemedCard {
  id: string;
  name: string;
  tag: string;
  sentence: string;
  color: string;
  bg: string;
}

export interface KidsSightWordEntry {
  word: string;
  category: string;
  sentence: string;
  iconId: string;
  color: string;
  bg: string;
}

export interface KidsSpellPuzzle {
  word: string;
  prefix: string;
  suffix: string;
  missing: string;
  options: [string, string, string, string];
  abcLetter: string;
}

export interface KidsWeatherScenario {
  prompt: string;
  correctId: string;
  choices: Array<{ id: string; label: string; kind: 'weather' | 'body' }>;
}

export interface KidsStoryEntry {
  id: string;
  title: string;
  themeColor: string;
  themeSoft: string;
  lines: string[];
  question: string;
  options: string[];
  answer: string;
}

export interface KidsStepSpec {
  id: KidsLessonId;
  num: string;
  title: string;
  shortDesc: string;
  color: string;
  soft: string;
  gameId: KidsGameId;
}

export interface KidsGameSpec {
  id: KidsGameId;
  title: string;
  shortDesc: string;
  color: string;
  soft: string;
}

export const KIDS_STEPS: KidsStepSpec[] = [
  { id: 'abc', num: '01', title: 'ABC Alphabet', shortDesc: '26 letters with big pictures & phonics', color: '#E11D48', soft: '#FFF1F2', gameId: 'pop_letter' },
  { id: 'phonics', num: '02', title: 'Phonics & Sounds', shortDesc: '14 word families and 56 sound words', color: '#7C3AED', soft: '#F5F3FF', gameId: 'musical_xylophone' },
  { id: 'numbers', num: '03', title: 'Numbers 1 to 100', shortDesc: 'Visual stars and tens counting blocks', color: '#0284C7', soft: '#E0F2FE', gameId: 'count_stars' },
  { id: 'colors_shapes', num: '04', title: 'Colors & Shapes', shortDesc: '12 bright colors and 10 cute shapes', color: '#D97706', soft: '#FEF3C7', gameId: 'paint_trace' },
  { id: 'animals', num: '05', title: 'Animal Friends', shortDesc: '18 wild, farm & ocean creatures', color: '#16A34A', soft: '#DCFCE7', gameId: 'peekaboo' },
  { id: 'food', num: '06', title: 'Yummy Food', shortDesc: '16 healthy fruits, meals and snacks', color: '#EA580C', soft: '#FFEDD5', gameId: 'feed_monster' },
  { id: 'opposites', num: '07', title: 'Opposites Match', shortDesc: '12 clear visual contrast word pairs', color: '#0F766E', soft: '#CCFBF1', gameId: 'odd_one_out' },
  { id: 'body_clothes', num: '08', title: 'My Body & Clothes', shortDesc: '12 body parts & cozy outfits', color: '#DB2777', soft: '#FCE7F3', gameId: 'picture_hunt' },
  { id: 'weather_nature', num: '09', title: 'Weather & Nature', shortDesc: '12 sky, seasons and garden cards', color: '#0EA5E9', soft: '#E0F2FE', gameId: 'magic_garden' },
  { id: 'vehicles', num: '10', title: 'Rides & Space', shortDesc: '10 fast cars, trains, boats & rockets', color: '#DC2626', soft: '#FEE2E2', gameId: 'rocket_launch' },
  { id: 'sight_words', num: '11', title: 'First Sight Words', shortDesc: '16 high-frequency words & easy actions', color: '#9333EA', soft: '#F3E8FF', gameId: 'spell_word' },
  { id: 'stories', num: '12', title: 'Picture Stories', shortDesc: '12 read-along short visual storybooks', color: '#4F46E5', soft: '#EEF2FF', gameId: 'balloon_pop' },
  { id: 'emotions', num: '13', title: 'Feelings & Kindness', shortDesc: '10 friendly feelings & magic polite words', color: '#DB2777', soft: '#FCE7F3', gameId: 'peekaboo' },
  { id: 'days_seasons', num: '14', title: 'Days & Seasons', shortDesc: 'All 7 weekdays and 4 seasonal scenes', color: '#0284C7', soft: '#E0F2FE', gameId: 'weather_pick' },
  { id: 'jobs_helpers', num: '15', title: 'Community Helpers', shortDesc: '8 everyday heroes helping everyone', color: '#16A34A', soft: '#DCFCE7', gameId: 'odd_one_out' },
];

export const KIDS_GAMES: KidsGameSpec[] = [
  { id: 'odd_one_out', title: 'Odd One Out', shortDesc: '1-tap fun: spot which card looks silly', color: '#0284C7', soft: '#E0F2FE' },
  { id: 'peekaboo', title: 'Peekaboo Box', shortDesc: 'Guess who is hiding from the clue', color: '#EA580C', soft: '#FFEDD5' },
  { id: 'paint_trace', title: 'Color Splash', shortDesc: 'Tap bright paint pots to color scenes', color: '#DB2777', soft: '#FCE7F3' },
  { id: 'feed_monster', title: 'Feed Monster', shortDesc: 'Feed yummy food & count to the monster', color: '#9333EA', soft: '#F3E8FF' },
  { id: 'rocket_launch', title: 'Build & Blastoff', shortDesc: 'Build a rocket & count 1-2-3 launch', color: '#4F46E5', soft: '#EEF2FF' },
  { id: 'magic_garden', title: 'Magic Garden', shortDesc: 'Water seeds & grow blooming flowers', color: '#16A34A', soft: '#DCFCE7' },
  { id: 'musical_xylophone', title: 'Music Xylophone', shortDesc: 'Tap rainbow keys to play & hear words', color: '#D97706', soft: '#FEF3C7' },
  { id: 'pop_letter', title: 'Letter Pop', shortDesc: 'Find the right ABC picture card', color: '#E11D48', soft: '#FFF1F2' },
  { id: 'spell_word', title: 'Spell Word', shortDesc: 'Pick the missing phonics letter', color: '#9333EA', soft: '#F3E8FF' },
  { id: 'count_stars', title: 'Count & Match', shortDesc: 'Count bright visual dots shown', color: '#0284C7', soft: '#E0F2FE' },
  { id: 'color_shape', title: 'Color & Shape', shortDesc: 'Tap matching painted shape', color: '#D97706', soft: '#FEF3C7' },
  { id: 'animal_sound', title: 'Animal Safari', shortDesc: 'Match cute animals to sounds', color: '#16A34A', soft: '#DCFCE7' },
  { id: 'opposite_match', title: 'Opposites Snap', shortDesc: 'Pick the opposite picture pair', color: '#0F766E', soft: '#CCFBF1' },
  { id: 'vehicle_ride', title: 'Ride & Sound', shortDesc: 'Match vehicles to sounds & clues', color: '#DC2626', soft: '#FEE2E2' },
  { id: 'weather_pick', title: 'Weather Helper', shortDesc: 'Pick what fits sunny or rainy sky', color: '#0EA5E9', soft: '#E0F2FE' },
  { id: 'memory_flip', title: 'Animal Flip Pairs', shortDesc: 'Flip cute cards to find animal pairs', color: '#6D28D9', soft: '#F2EDFD' },
  { id: 'kid_scramble', title: 'Letter Scramble', shortDesc: 'Tap ABC letter blocks in order', color: '#DB2777', soft: '#FCE7F3' },
  { id: 'balloon_pop', title: 'Balloon Sound Pop', shortDesc: 'Tap floating balloons matching voice', color: '#0EA5E9', soft: '#E0F2FE' },
  { id: 'picture_hunt', title: 'Scene Picture Hunt', shortDesc: 'Find hidden objects inside big scenes', color: '#16A34A', soft: '#DCFCE7' },
];

export const KIDS_ABC: KidsAbcEntry[] = [
  { letter: 'A', word: 'Apple', soundCue: 'A says ah like Apple', sentence: 'Anna bites a sweet red apple.', isVowel: true, color: '#DC2626', bg: '#FEE2E2' },
  { letter: 'B', word: 'Bear', soundCue: 'B says buh like Bear', sentence: 'Barnaby bear waves hello.', color: '#B45309', bg: '#FEF3C7' },
  { letter: 'C', word: 'Cat', soundCue: 'C says kuh like Cat', sentence: 'The cute cat sleeps softly.', color: '#7C3AED', bg: '#EDE9FE' },
  { letter: 'D', word: 'Duck', soundCue: 'D says duh like Duck', sentence: 'Duck swims in blue pond.', color: '#0284C7', bg: '#E0F2FE' },
  { letter: 'E', word: 'Elephant', soundCue: 'E says eh like Elephant', sentence: 'Elephant lifts a long trunk.', isVowel: true, color: '#475569', bg: '#F1F5F9' },
  { letter: 'F', word: 'Frog', soundCue: 'F says fuh like Frog', sentence: 'Funny green frog jumps high.', color: '#16A34A', bg: '#DCFCE7' },
  { letter: 'G', word: 'Giraffe', soundCue: 'G says guh like Giraffe', sentence: 'Giraffe eats tall tree leaves.', color: '#D97706', bg: '#FEF3C7' },
  { letter: 'H', word: 'Hat', soundCue: 'H says huh like Hat', sentence: 'Sam wears a sunny yellow hat.', color: '#EA580C', bg: '#FFEDD5' },
  { letter: 'I', word: 'Igloo', soundCue: 'I says ih like Igloo', sentence: 'Ice blocks form a cozy igloo.', isVowel: true, color: '#0EA5E9', bg: '#E0F2FE' },
  { letter: 'J', word: 'Juice', soundCue: 'J says juh like Juice', sentence: 'Fresh orange juice tastes great.', color: '#F97316', bg: '#FFEDD5' },
  { letter: 'K', word: 'Kite', soundCue: 'K says kuh like Kite', sentence: 'Rainbow kite dances in wind.', color: '#DB2777', bg: '#FCE7F3' },
  { letter: 'L', word: 'Lion', soundCue: 'L says luh like Lion', sentence: 'Brave golden lion gives a roar.', color: '#CA8A04', bg: '#FEF9C3' },
  { letter: 'M', word: 'Moon', soundCue: 'M says muh like Moon', sentence: 'Bright moon glows at night.', color: '#4F46E5', bg: '#EEF2FF' },
  { letter: 'N', word: 'Nest', soundCue: 'N says nuh like Nest', sentence: 'Three little eggs rest in nest.', color: '#92400E', bg: '#FEF3C7' },
  { letter: 'O', word: 'Owl', soundCue: 'O says ah like Owl', sentence: 'Big-eyed owl hoots in oak tree.', isVowel: true, color: '#78350F', bg: '#FEF3C7' },
  { letter: 'P', word: 'Penguin', soundCue: 'P says puh like Penguin', sentence: 'Happy penguin slides on snow.', color: '#1E293B', bg: '#F1F5F9' },
  { letter: 'Q', word: 'Queen', soundCue: 'Q says kwuh like Queen', sentence: 'Kind queen wears a golden crown.', color: '#9333EA', bg: '#F3E8FF' },
  { letter: 'R', word: 'Rocket', soundCue: 'R says ruh like Rocket', sentence: 'Red rocket blasts past stars.', color: '#EF4444', bg: '#FEE2E2' },
  { letter: 'S', word: 'Sun', soundCue: 'S says suh like Sun', sentence: 'Warm sun smiles down on earth.', color: '#EAB308', bg: '#FEF9C3' },
  { letter: 'T', word: 'Train', soundCue: 'T says tuh like Train', sentence: 'Blue train puffs down track.', color: '#0369A1', bg: '#E0F2FE' },
  { letter: 'U', word: 'Umbrella', soundCue: 'U says uh like Umbrella', sentence: 'Bright umbrella stops raindrops.', isVowel: true, color: '#0D9488', bg: '#CCFBF1' },
  { letter: 'V', word: 'Van', soundCue: 'V says vuh like Van', sentence: 'Green school van rolls smoothly.', color: '#15803D', bg: '#DCFCE7' },
  { letter: 'W', word: 'Whale', soundCue: 'W says wuh like Whale', sentence: 'Blue whale splashes ocean waves.', color: '#0284C7', bg: '#E0F2FE' },
  { letter: 'X', word: 'Xylophone', soundCue: 'X like in Xylophone', sentence: 'Colorful bars play happy notes.', color: '#EC4899', bg: '#FCE7F3' },
  { letter: 'Y', word: 'Yo-yo', soundCue: 'Y says yuh like Yo-yo', sentence: 'Yellow yo-yo spins up and down.', color: '#D97706', bg: '#FEF3C7' },
  { letter: 'Z', word: 'Zebra', soundCue: 'Z says zuh like Zebra', sentence: 'Striped zebra runs in grass.', color: '#334155', bg: '#F1F5F9' },
];

export const KIDS_PHONICS: KidsPhonicsGroup[] = [
  {
    pattern: '-AT',
    sound: 'at word family',
    color: '#DC2626',
    bg: '#FEE2E2',
    words: [
      { word: 'Cat', clue: 'c + at = Cat', iconKey: 'C' },
      { word: 'Hat', clue: 'h + at = Hat', iconKey: 'H' },
      { word: 'Bat', clue: 'b + at = Bat', iconKey: 'B' },
      { word: 'Mat', clue: 'm + at = Mat', iconKey: 'M' },
    ],
  },
  {
    pattern: '-UN',
    sound: 'un word family',
    color: '#D97706',
    bg: '#FEF3C7',
    words: [
      { word: 'Sun', clue: 's + un = Sun', iconKey: 'S' },
      { word: 'Run', clue: 'r + un = Run', iconKey: 'R' },
      { word: 'Fun', clue: 'f + un = Fun', iconKey: 'F' },
      { word: 'Bun', clue: 'b + un = Bun', iconKey: 'B' },
    ],
  },
  {
    pattern: '-OG',
    sound: 'og word family',
    color: '#16A34A',
    bg: '#DCFCE7',
    words: [
      { word: 'Dog', clue: 'd + og = Dog', iconKey: 'D' },
      { word: 'Frog', clue: 'fr + og = Frog', iconKey: 'F' },
      { word: 'Log', clue: 'l + og = Log', iconKey: 'L' },
      { word: 'Fog', clue: 'f + og = Fog', iconKey: 'F' },
    ],
  },
  {
    pattern: '-AN',
    sound: 'an word family',
    color: '#0284C7',
    bg: '#E0F2FE',
    words: [
      { word: 'Van', clue: 'v + an = Van', iconKey: 'V' },
      { word: 'Pan', clue: 'p + an = Pan', iconKey: 'P' },
      { word: 'Fan', clue: 'f + an = Fan', iconKey: 'F' },
      { word: 'Man', clue: 'm + an = Man', iconKey: 'M' },
    ],
  },
  {
    pattern: '-IG',
    sound: 'ig word family',
    color: '#DB2777',
    bg: '#FCE7F3',
    words: [
      { word: 'Pig', clue: 'p + ig = Pig', iconKey: 'P' },
      { word: 'Big', clue: 'b + ig = Big', iconKey: 'B' },
      { word: 'Dig', clue: 'd + ig = Dig', iconKey: 'D' },
      { word: 'Wig', clue: 'w + ig = Wig', iconKey: 'W' },
    ],
  },
  {
    pattern: '-OP',
    sound: 'op word family',
    color: '#EA580C',
    bg: '#FFEDD5',
    words: [
      { word: 'Hop', clue: 'h + op = Hop', iconKey: 'H' },
      { word: 'Top', clue: 't + op = Top', iconKey: 'T' },
      { word: 'Mop', clue: 'm + op = Mop', iconKey: 'M' },
      { word: 'Stop', clue: 'st + op = Stop', iconKey: 'S' },
    ],
  },
  {
    pattern: '-ED',
    sound: 'ed word family',
    color: '#E11D48',
    bg: '#FFF1F2',
    words: [
      { word: 'Red', clue: 'r + ed = Red', iconKey: 'R' },
      { word: 'Bed', clue: 'b + ed = Bed', iconKey: 'B' },
      { word: 'Sled', clue: 'sl + ed = Sled', iconKey: 'S' },
      { word: 'Fed', clue: 'f + ed = Fed', iconKey: 'F' },
    ],
  },
  {
    pattern: 'SH-',
    sound: 'shush sound sh',
    color: '#7C3AED',
    bg: '#EDE9FE',
    words: [
      { word: 'Ship', clue: 'sh + ip = Ship', iconKey: 'S' },
      { word: 'Sheep', clue: 'sh + eep = Sheep', iconKey: 'S' },
      { word: 'Shoe', clue: 'sh + oe = Shoe', iconKey: 'S' },
      { word: 'Shell', clue: 'sh + ell = Shell', iconKey: 'S' },
    ],
  },
  {
    pattern: 'CH-',
    sound: 'choo train sound ch',
    color: '#D97706',
    bg: '#FEF3C7',
    words: [
      { word: 'Chair', clue: 'ch + air = Chair', iconKey: 'C' },
      { word: 'Cheese', clue: 'ch + eese = Cheese', iconKey: 'C' },
      { word: 'Cherry', clue: 'ch + erry = Cherry', iconKey: 'C' },
      { word: 'Chick', clue: 'ch + ick = Chick', iconKey: 'C' },
    ],
  },
  {
    pattern: 'TH-',
    sound: 'soft tongue sound th',
    color: '#0D9488',
    bg: '#CCFBF1',
    words: [
      { word: 'Three', clue: 'th + ree = Three', iconKey: 'T' },
      { word: 'Thumb', clue: 'th + umb = Thumb', iconKey: 'T' },
      { word: 'Think', clue: 'th + ink = Think', iconKey: 'T' },
      { word: 'Thank', clue: 'th + ank = Thank', iconKey: 'T' },
    ],
  },
  {
    pattern: 'ST-',
    sound: 'blend st',
    color: '#0F766E',
    bg: '#CCFBF1',
    words: [
      { word: 'Star', clue: 'st + ar = Star', iconKey: 'S' },
      { word: 'Step', clue: 'st + ep = Step', iconKey: 'S' },
      { word: 'Stick', clue: 'st + ick = Stick', iconKey: 'S' },
      { word: 'Stone', clue: 'st + one = Stone', iconKey: 'S' },
    ],
  },
  {
    pattern: 'BR-',
    sound: 'blend br',
    color: '#92400E',
    bg: '#FEF3C7',
    words: [
      { word: 'Bread', clue: 'br + ead = Bread', iconKey: 'B' },
      { word: 'Brown', clue: 'br + own = Brown', iconKey: 'B' },
      { word: 'Brush', clue: 'br + ush = Brush', iconKey: 'B' },
      { word: 'Brave', clue: 'br + ave = Brave', iconKey: 'B' },
    ],
  },
  {
    pattern: 'FL-',
    sound: 'blend fl',
    color: '#EC4899',
    bg: '#FCE7F3',
    words: [
      { word: 'Flower', clue: 'fl + ower = Flower', iconKey: 'F' },
      { word: 'Fly', clue: 'fl + y = Fly', iconKey: 'F' },
      { word: 'Flag', clue: 'fl + ag = Flag', iconKey: 'F' },
      { word: 'Float', clue: 'fl + oat = Float', iconKey: 'F' },
    ],
  },
  {
    pattern: '-OO-',
    sound: 'long oo sound',
    color: '#4F46E5',
    bg: '#EEF2FF',
    words: [
      { word: 'Moon', clue: 'm + oo + n = Moon', iconKey: 'M' },
      { word: 'Book', clue: 'b + oo + k = Book', iconKey: 'B' },
      { word: 'Spoon', clue: 'sp + oo + n = Spoon', iconKey: 'S' },
      { word: 'Zoo', clue: 'z + oo = Zoo', iconKey: 'Z' },
    ],
  },
];

export const KIDS_NUMBERS: KidsNumberEntry[] = [
  { value: 1, word: 'One', objectLabel: '1 Star', color: '#DC2626' },
  { value: 2, word: 'Two', objectLabel: '2 Stars', color: '#EA580C' },
  { value: 3, word: 'Three', objectLabel: '3 Stars', color: '#D97706' },
  { value: 4, word: 'Four', objectLabel: '4 Stars', color: '#16A34A' },
  { value: 5, word: 'Five', objectLabel: '5 Stars', color: '#0284C7' },
  { value: 6, word: 'Six', objectLabel: '6 Stars', color: '#4F46E5' },
  { value: 7, word: 'Seven', objectLabel: '7 Stars', color: '#7C3AED' },
  { value: 8, word: 'Eight', objectLabel: '8 Stars', color: '#DB2777' },
  { value: 9, word: 'Nine', objectLabel: '9 Stars', color: '#0F766E' },
  { value: 10, word: 'Ten', objectLabel: '10 Stars', color: '#B45309' },
  { value: 11, word: 'Eleven', objectLabel: '11 Stars', color: '#DC2626' },
  { value: 12, word: 'Twelve', objectLabel: '12 Stars', color: '#0284C7' },
  { value: 13, word: 'Thirteen', objectLabel: '13 Stars', color: '#16A34A' },
  { value: 14, word: 'Fourteen', objectLabel: '14 Stars', color: '#7C3AED' },
  { value: 15, word: 'Fifteen', objectLabel: '15 Stars', color: '#D97706' },
  { value: 16, word: 'Sixteen', objectLabel: '16 Stars', color: '#DB2777' },
  { value: 17, word: 'Seventeen', objectLabel: '17 Stars', color: '#0F766E' },
  { value: 18, word: 'Eighteen', objectLabel: '18 Stars', color: '#4F46E5' },
  { value: 19, word: 'Nineteen', objectLabel: '19 Stars', color: '#EA580C' },
  { value: 20, word: 'Twenty', objectLabel: '20 Stars', color: '#16A34A' },
  { value: 30, word: 'Thirty', objectLabel: '3 tens = 30', color: '#0284C7' },
  { value: 40, word: 'Forty', objectLabel: '4 tens = 40', color: '#7C3AED' },
  { value: 50, word: 'Fifty', objectLabel: '5 tens = 50', color: '#EA580C' },
  { value: 100, word: 'One Hundred', objectLabel: '10 tens = 100', color: '#DC2626' },
];

export const KIDS_COLORS_SHAPES: KidsColorShapeEntry[] = [
  { id: 'red', kind: 'color', name: 'Red', hex: '#EF4444', soft: '#FEE2E2', sentence: 'Red like a shiny strawberry!' },
  { id: 'blue', kind: 'color', name: 'Blue', hex: '#3B82F6', soft: '#DBEAFE', sentence: 'Blue like the wide ocean!' },
  { id: 'yellow', kind: 'color', name: 'Yellow', hex: '#FACC15', soft: '#FEF9C3', sentence: 'Yellow like the bright sun!' },
  { id: 'green', kind: 'color', name: 'Green', hex: '#22C55E', soft: '#DCFCE7', sentence: 'Green like fresh leaves!' },
  { id: 'orange', kind: 'color', name: 'Orange', hex: '#F97316', soft: '#FFEDD5', sentence: 'Orange like a sweet orange!' },
  { id: 'purple', kind: 'color', name: 'Purple', hex: '#A855F7', soft: '#F3E8FF', sentence: 'Purple like juicy grapes!' },
  { id: 'pink', kind: 'color', name: 'Pink', hex: '#EC4899', soft: '#FCE7F3', sentence: 'Pink like blooming roses!' },
  { id: 'brown', kind: 'color', name: 'Brown', hex: '#92400E', soft: '#FEF3C7', sentence: 'Brown like a fluffy bear!' },
  { id: 'teal', kind: 'color', name: 'Teal', hex: '#0D9488', soft: '#CCFBF1', sentence: 'Teal like clear island water!' },
  { id: 'gold', kind: 'color', name: 'Gold', hex: '#CA8A04', soft: '#FEF9C3', sentence: 'Gold like a sparkling crown!' },
  { id: 'silver', kind: 'color', name: 'Silver', hex: '#64748B', soft: '#F1F5F9', sentence: 'Silver like a shining moon!' },
  { id: 'black', kind: 'color', name: 'Black', hex: '#1E293B', soft: '#E2E8F0', sentence: 'Black like the night sky!' },
  { id: 'circle', kind: 'shape', name: 'Circle', hex: '#0284C7', soft: '#E0F2FE', sentence: 'Round Circle rolls everywhere!' },
  { id: 'square', kind: 'shape', name: 'Square', hex: '#16A34A', soft: '#DCFCE7', sentence: 'Four equal sides make a Square!' },
  { id: 'triangle', kind: 'shape', name: 'Triangle', hex: '#F59E0B', soft: '#FEF3C7', sentence: 'Three sharp corners make Triangle!' },
  { id: 'star', kind: 'shape', name: 'Star', hex: '#EAB308', soft: '#FEF9C3', sentence: 'Five points shine like a Star!' },
  { id: 'heart', kind: 'shape', name: 'Heart', hex: '#E11D48', soft: '#FFE4E6', sentence: 'Sweet Heart shows kindness and love!' },
  { id: 'diamond', kind: 'shape', name: 'Diamond', hex: '#7C3AED', soft: '#EDE9FE', sentence: 'Sparkling four-point Diamond kite!' },
  { id: 'oval', kind: 'shape', name: 'Oval', hex: '#0F766E', soft: '#CCFBF1', sentence: 'Stretched egg-shaped Oval!' },
  { id: 'rectangle', kind: 'shape', name: 'Rectangle', hex: '#EA580C', soft: '#FFEDD5', sentence: 'Long sides like a door Rectangle!' },
  { id: 'crescent', kind: 'shape', name: 'Crescent', hex: '#4F46E5', soft: '#EEF2FF', sentence: 'Curved moon Crescent in the dark sky!' },
  { id: 'hexagon', kind: 'shape', name: 'Hexagon', hex: '#DB2777', soft: '#FCE7F3', sentence: 'Six sides like a honey bee cell!' },
];

export const KIDS_ANIMALS: KidsAnimalEntry[] = [
  { id: 'lion', name: 'Lion', sound: 'Roar! Roar!', fact: 'The golden king of the grassy savanna.', color: '#D97706', bg: '#FEF3C7' },
  { id: 'duck', name: 'Duck', sound: 'Quack! Quack!', fact: 'Splashes happily in sunny blue ponds.', color: '#0284C7', bg: '#E0F2FE' },
  { id: 'frog', name: 'Frog', sound: 'Ribbit! Hop!', fact: 'Jumps onto green lily pads.', color: '#16A34A', bg: '#DCFCE7' },
  { id: 'cow', name: 'Cow', sound: 'Moo! Moo!', fact: 'Munching green grass on the farm.', color: '#334155', bg: '#F1F5F9' },
  { id: 'bee', name: 'Bee', sound: 'Buzz! Buzz!', fact: 'Flies flower to flower making honey.', color: '#CA8A04', bg: '#FEF9C3' },
  { id: 'owl', name: 'Owl', sound: 'Hoot! Hoot!', fact: 'Stays awake watching starry nights.', color: '#92400E', bg: '#FEF3C7' },
  { id: 'elephant', name: 'Elephant', sound: 'Trumpet!', fact: 'Biggest friendly land animal with trunk.', color: '#64748B', bg: '#F1F5F9' },
  { id: 'monkey', name: 'Monkey', sound: 'Ooh-ooh aah!', fact: 'Swings high on tree vines.', color: '#B45309', bg: '#FFEDD5' },
  { id: 'penguin', name: 'Penguin', sound: 'Chirp! Waddle!', fact: 'Loves diving in chilly icy waters.', color: '#1E293B', bg: '#E0F2FE' },
  { id: 'whale', name: 'Whale', sound: 'Splash!', fact: 'Sings gentle songs under deep sea.', color: '#0369A1', bg: '#E0F2FE' },
  { id: 'rabbit', name: 'Rabbit', sound: 'Thump! Hop!', fact: 'Wiggles pink nose for fresh carrots.', color: '#EC4899', bg: '#FCE7F3' },
  { id: 'puppy', name: 'Puppy', sound: 'Woof! Woof!', fact: 'Wags fluffy tail when playing ball.', color: '#EA580C', bg: '#FFEDD5' },
  { id: 'tiger', name: 'Tiger', sound: 'Growl! Roar!', fact: 'Orange jungle cat wearing bold dark stripes.', color: '#EA580C', bg: '#FFEDD5' },
  { id: 'giraffe', name: 'Giraffe', sound: 'Hum softly!', fact: 'Tall spotted friend reaching high branches.', color: '#CA8A04', bg: '#FEF9C3' },
  { id: 'panda', name: 'Panda', sound: 'Munch!', fact: 'Fluffy bear eating crunchy green bamboo.', color: '#1E293B', bg: '#F1F5F9' },
  { id: 'turtle', name: 'Turtle', sound: 'Snap slowly!', fact: 'Carries its cozy round shell everywhere.', color: '#15803D', bg: '#DCFCE7' },
  { id: 'butterfly', name: 'Butterfly', sound: 'Flutter!', fact: 'Flies quietly on bright rainbow wings.', color: '#DB2777', bg: '#FCE7F3' },
  { id: 'octopus', name: 'Octopus', sound: 'Squish! Swim!', fact: 'Smart pink sea friend with eight curling arms.', color: '#E11D48', bg: '#FFE4E6' },
  { id: 'cat', name: 'Cat', sound: 'Meow! Purr!', fact: 'Soft whiskers help kitty walk quietly at night.', color: '#7C3AED', bg: '#EDE9FE' },
  { id: 'bear', name: 'Bear', sound: 'Growl! Hug!', fact: 'Strong brown forest bear who loves sweet honey.', color: '#92400E', bg: '#FEF3C7' },
  { id: 'horse', name: 'Horse', sound: 'Neigh! Gallop!', fact: 'Runs fast across sunny green meadows.', color: '#B45309', bg: '#FFEDD5' },
  { id: 'sheep', name: 'Sheep', sound: 'Baa! Baa!', fact: 'Wears a warm fluffy white coat of wool.', color: '#475569', bg: '#F1F5F9' },
  { id: 'fox', name: 'Fox', sound: 'Yip! Tip-toe!', fact: 'Clever orange forest friend with bushy tail.', color: '#EA580C', bg: '#FFEDD5' },
  { id: 'dolphin', name: 'Dolphin', sound: 'Click! Splash!', fact: 'Leaps joyfully above bright blue ocean waves.', color: '#0284C7', bg: '#E0F2FE' },
];

export const KIDS_FOOD: KidsFoodEntry[] = [
  { id: 'apple', name: 'Apple', taste: 'Crunchy & Sweet', sentence: 'One crisp red apple in my lunchbox.', color: '#DC2626', bg: '#FEE2E2' },
  { id: 'banana', name: 'Banana', taste: 'Soft & Yummy', sentence: 'Peel yellow banana before eating.', color: '#CA8A04', bg: '#FEF9C3' },
  { id: 'strawberry', name: 'Strawberry', taste: 'Juicy Berry', sentence: 'Tiny seeds cover red strawberries.', color: '#E11D48', bg: '#FFE4E6' },
  { id: 'watermelon', name: 'Watermelon', taste: 'Cool & Fresh', sentence: 'Sweet pink slice on summer days.', color: '#16A34A', bg: '#DCFCE7' },
  { id: 'pizza', name: 'Pizza', taste: 'Cheesy & Warm', sentence: 'Hot slice with melted cheese.', color: '#EA580C', bg: '#FFEDD5' },
  { id: 'cookie', name: 'Cookie', taste: 'Chocolate Chip', sentence: 'Warm baked cookie for snack time.', color: '#92400E', bg: '#FEF3C7' },
  { id: 'milk', name: 'Milk', taste: 'Fresh & Creamy', sentence: 'Cold white milk helps bones grow.', color: '#0284C7', bg: '#E0F2FE' },
  { id: 'ice_cream', name: 'Ice Cream', taste: 'Cold Treat', sentence: 'Two pink scoops on crispy cone.', color: '#DB2777', bg: '#FCE7F3' },
  { id: 'juice', name: 'Orange Juice', taste: 'Sunny Drink', sentence: 'Fresh squeezed glass of sunshine.', color: '#F97316', bg: '#FFEDD5' },
  { id: 'cupcake', name: 'Cupcake', taste: 'Birthday Fun', sentence: 'Swirl frosting topped with cherry.', color: '#7C3AED', bg: '#EDE9FE' },
  { id: 'grapes', name: 'Grapes', taste: 'Bunch of Purple', sentence: 'Pop sweet purple grapes into a bowl.', color: '#7C3AED', bg: '#EDE9FE' },
  { id: 'mango', name: 'Mango', taste: 'Golden Tropical', sentence: 'Juicy golden mango slices taste sweet.', color: '#D97706', bg: '#FEF3C7' },
  { id: 'burger', name: 'Burger', taste: 'Warm Sandwich', sentence: 'Fresh tomato and lettuce between soft buns.', color: '#B45309', bg: '#FFEDD5' },
  { id: 'donut', name: 'Donut', taste: 'Sprinkle Treat', sentence: 'Pink frosted ring topped with tiny stars.', color: '#EC4899', bg: '#FCE7F3' },
  { id: 'egg', name: 'Egg', taste: 'Morning Energy', sentence: 'Sunny yellow yolk in a warm pan.', color: '#CA8A04', bg: '#FEF9C3' },
  { id: 'carrot', name: 'Carrot', taste: 'Orange Crunch', sentence: 'Crunchy carrots keep eyes sharp.', color: '#EA580C', bg: '#FFEDD5' },
  { id: 'bread', name: 'Bread', taste: 'Warm & Soft', sentence: 'Fresh baked loaf for breakfast toast.', color: '#B45309', bg: '#FEF3C7' },
  { id: 'cheese', name: 'Cheese', taste: 'Savory Yellow', sentence: 'Tasty yellow wedge made from fresh milk.', color: '#CA8A04', bg: '#FEF9C3' },
  { id: 'broccoli', name: 'Broccoli', taste: 'Green Veggie', sentence: 'Little green trees give strong body power!', color: '#16A34A', bg: '#DCFCE7' },
  { id: 'corn', name: 'Sweet Corn', taste: 'Golden Crunch', sentence: 'Bright yellow kernels wrapped in green leaves.', color: '#D97706', bg: '#FEF9C3' },
];

export const KIDS_OPPOSITES: KidsOppositeEntry[] = [
  { id: 'big_small', leftWord: 'Big', rightWord: 'Small', leftHint: 'Giant circle', rightHint: 'Tiny dot', color: '#0F766E' },
  { id: 'hot_cold', leftWord: 'Hot', rightWord: 'Cold', leftHint: 'Warm sunny glow', rightHint: 'Icy frost cube', color: '#DC2626' },
  { id: 'day_night', leftWord: 'Day', rightWord: 'Night', leftHint: 'Golden morning sun', rightHint: 'Crescent moon', color: '#4F46E5' },
  { id: 'fast_slow', leftWord: 'Fast', rightWord: 'Slow', leftHint: 'Zooming rocket', rightHint: 'Calm garden friend', color: '#EA580C' },
  { id: 'happy_sad', leftWord: 'Happy', rightWord: 'Sad', leftHint: 'Big cheerful smile', rightHint: 'Little rainy frown', color: '#D97706' },
  { id: 'tall_short', leftWord: 'Tall', rightWord: 'Short', leftHint: 'High tower', rightHint: 'Small step', color: '#16A34A' },
  { id: 'open_closed', leftWord: 'Open', rightWord: 'Closed', leftHint: 'Open blue door', rightHint: 'Locked chest', color: '#0284C7' },
  { id: 'full_empty', leftWord: 'Full', rightWord: 'Empty', leftHint: 'Filled purple glass', rightHint: 'Clear empty cup', color: '#7C3AED' },
  { id: 'up_down', leftWord: 'Up', rightWord: 'Down', leftHint: 'Pointing to sky', rightHint: 'Pointing to floor', color: '#0EA5E9' },
  { id: 'clean_messy', leftWord: 'Clean', rightWord: 'Messy', leftHint: 'Sparkling tidy star', rightHint: 'Muddy spots', color: '#15803D' },
  { id: 'heavy_light', leftWord: 'Heavy', rightWord: 'Light', leftHint: 'Big stone block', rightHint: 'Floating feather', color: '#64748B' },
  { id: 'loud_quiet', leftWord: 'Loud', rightWord: 'Quiet', leftHint: 'Big drum boom', rightHint: 'Soft whisper hush', color: '#DB2777' },
];

export const KIDS_BODY_CLOTHES: KidsThemedCard[] = [
  { id: 'head', name: 'Head', tag: 'My Body', sentence: 'Nod your head up and down!', color: '#EA580C', bg: '#FFEDD5' },
  { id: 'eyes', name: 'Eyes', tag: 'My Body', sentence: 'Two bright eyes help me see pictures.', color: '#0284C7', bg: '#E0F2FE' },
  { id: 'smile', name: 'Mouth & Smile', tag: 'My Body', sentence: 'Share a warm happy smile every morning!', color: '#E11D48', bg: '#FFE4E6' },
  { id: 'hands', name: 'Hands', tag: 'My Body', sentence: 'Clap your hands for a great job!', color: '#16A34A', bg: '#DCFCE7' },
  { id: 'feet', name: 'Feet', tag: 'My Body', sentence: 'Stomp your feet when jumping!', color: '#7C3AED', bg: '#EDE9FE' },
  { id: 'heart', name: 'Heart', tag: 'My Body', sentence: 'My heart beats thump-thump inside me.', color: '#DC2626', bg: '#FEE2E2' },
  { id: 'shirt', name: 'T-Shirt', tag: 'Clothes', sentence: 'Put on a clean blue T-shirt to play.', color: '#0EA5E9', bg: '#E0F2FE' },
  { id: 'hat', name: 'Sun Hat', tag: 'Clothes', sentence: 'A yellow sun hat blocks bright sunshine.', color: '#D97706', bg: '#FEF3C7' },
  { id: 'jacket', name: 'Warm Jacket', tag: 'Clothes', sentence: 'Zip up your warm jacket when windy.', color: '#16A34A', bg: '#DCFCE7' },
  { id: 'shoes', name: 'Sneakers', tag: 'Clothes', sentence: 'Tie two running shoes before the race!', color: '#DC2626', bg: '#FEE2E2' },
  { id: 'socks', name: 'Cozy Socks', tag: 'Clothes', sentence: 'Warm striped socks keep toes toasty.', color: '#DB2777', bg: '#FCE7F3' },
  { id: 'backpack', name: 'School Bag', tag: 'School', sentence: 'Pack storybooks inside your backpack!', color: '#4F46E5', bg: '#EEF2FF' },
];

export const KIDS_WEATHER_NATURE: KidsThemedCard[] = [
  { id: 'sunny', name: 'Sunny', tag: 'Weather', sentence: 'Warm golden sunshine lights the park.', color: '#D97706', bg: '#FEF9C3' },
  { id: 'rainy', name: 'Rainy', tag: 'Weather', sentence: 'Cool raindrops splash into shiny puddles.', color: '#0284C7', bg: '#E0F2FE' },
  { id: 'snowy', name: 'Snowy', tag: 'Weather', sentence: 'Soft white snowflakes cover pine trees.', color: '#0EA5E9', bg: '#F0F9FF' },
  { id: 'windy', name: 'Windy', tag: 'Weather', sentence: 'Breezy air pushes colorful kites high.', color: '#0F766E', bg: '#CCFBF1' },
  { id: 'rainbow', name: 'Rainbow', tag: 'Sky', sentence: 'Seven glowing arches shine after rain!', color: '#DB2777', bg: '#FCE7F3' },
  { id: 'cloud', name: 'Fluffy Cloud', tag: 'Sky', sentence: 'White clouds drift slowly across blue sky.', color: '#64748B', bg: '#F1F5F9' },
  { id: 'tree', name: 'Green Tree', tag: 'Nature', sentence: 'Tall green tree gives cool shade.', color: '#16A34A', bg: '#DCFCE7' },
  { id: 'flower', name: 'Pink Flower', tag: 'Nature', sentence: 'Bees love sipping sweet flower nectar.', color: '#EC4899', bg: '#FCE7F3' },
  { id: 'moon', name: 'Night Moon', tag: 'Sky', sentence: 'Silver moon glows next to tiny stars.', color: '#4F46E5', bg: '#EEF2FF' },
  { id: 'mountain', name: 'Mountain', tag: 'Earth', sentence: 'Snow rests high on tall rocky peaks.', color: '#334155', bg: '#F1F5F9' },
  { id: 'river', name: 'Blue River', tag: 'Earth', sentence: 'Clear river flows smoothly to the ocean.', color: '#0284C7', bg: '#E0F2FE' },
  { id: 'leaf', name: 'Garden Leaf', tag: 'Nature', sentence: 'Fresh leaves drink morning sunlight.', color: '#15803D', bg: '#DCFCE7' },
];

export const KIDS_VEHICLES: KidsThemedCard[] = [
  { id: 'car', name: 'Red Car', tag: 'Beep Beep!', sentence: 'Red family car drives smoothly down the road.', color: '#DC2626', bg: '#FEE2E2' },
  { id: 'bus', name: 'School Bus', tag: 'Honk Honk!', sentence: 'Yellow bus takes smiling kids to school.', color: '#D97706', bg: '#FEF9C3' },
  { id: 'train', name: 'Blue Train', tag: 'Choo Choo!', sentence: 'Long train rides fast along silver tracks.', color: '#0284C7', bg: '#E0F2FE' },
  { id: 'firetruck', name: 'Fire Truck', tag: 'Nee-Naw!', sentence: 'Bright red fire truck rushes to help!', color: '#E11D48', bg: '#FFE4E6' },
  { id: 'airplane', name: 'Airplane', tag: 'Whoosh!', sentence: 'Silver wings soar high above white clouds.', color: '#0EA5E9', bg: '#E0F2FE' },
  { id: 'rocket', name: 'Space Rocket', tag: 'Blast Off!', sentence: 'Rocket zooms up past the moon and stars.', color: '#4F46E5', bg: '#EEF2FF' },
  { id: 'boat', name: 'Sailboat', tag: 'Splash!', sentence: 'White wind sail glides over calm water.', color: '#0F766E', bg: '#CCFBF1' },
  { id: 'bike', name: 'Bicycle', tag: 'Ring Ring!', sentence: 'Pedal two wheels along the sunny park path.', color: '#16A34A', bg: '#DCFCE7' },
  { id: 'helicopter', name: 'Helicopter', tag: 'Whir-Whir!', sentence: 'Top spinning blades lift straight up!', color: '#7C3AED', bg: '#EDE9FE' },
  { id: 'tractor', name: 'Farm Tractor', tag: 'Chug Chug!', sentence: 'Big bumpy tires help farmers grow food.', color: '#15803D', bg: '#DCFCE7' },
];

export const KIDS_SIGHT_WORDS: KidsSightWordEntry[] = [
  { word: 'I', category: 'Pronoun', sentence: 'I love learning new picture words!', iconId: 'smile', color: '#E11D48', bg: '#FFE4E6' },
  { word: 'You', category: 'Pronoun', sentence: 'You are doing an amazing job!', iconId: 'hands', color: '#0284C7', bg: '#E0F2FE' },
  { word: 'See', category: 'Action', sentence: 'I see a bright yellow sun in sky.', iconId: 'eyes', color: '#D97706', bg: '#FEF9C3' },
  { word: 'Run', category: 'Action', sentence: 'Dogs and kids run fast in grass.', iconId: 'shoes', color: '#16A34A', bg: '#DCFCE7' },
  { word: 'Jump', category: 'Action', sentence: 'Frogs jump high onto green leaves.', iconId: 'feet', color: '#0F766E', bg: '#CCFBF1' },
  { word: 'Play', category: 'Action', sentence: 'Friends play games together after school.', iconId: 'backpack', color: '#7C3AED', bg: '#EDE9FE' },
  { word: 'Like', category: 'Feeling', sentence: 'We like sweet strawberries and milk!', iconId: 'heart', color: '#DC2626', bg: '#FEE2E2' },
  { word: 'Big', category: 'Describe', sentence: 'A gray elephant is very big!', iconId: 'jacket', color: '#475569', bg: '#F1F5F9' },
  { word: 'Look', category: 'Action', sentence: 'Look up at the shining rainbow!', iconId: 'eyes', color: '#DB2777', bg: '#FCE7F3' },
  { word: 'Come', category: 'Action', sentence: 'Come here, fluffy puppy!', iconId: 'hands', color: '#EA580C', bg: '#FFEDD5' },
  { word: 'Help', category: 'Kindness', sentence: 'Let us help carry the school books.', iconId: 'hands', color: '#15803D', bg: '#DCFCE7' },
  { word: 'Read', category: 'Action', sentence: 'I read colorful picture stories every day.', iconId: 'backpack', color: '#4F46E5', bg: '#EEF2FF' },
  { word: 'And', category: 'Connect', sentence: 'Red apples and yellow bananas taste sweet.', iconId: 'hat', color: '#CA8A04', bg: '#FEF3C7' },
  { word: 'In', category: 'Place', sentence: 'Five shiny fish swim in blue water.', iconId: 'socks', color: '#0284C7', bg: '#E0F2FE' },
  { word: 'On', category: 'Place', sentence: 'Put the red cap on your head!', iconId: 'hat', color: '#E11D48', bg: '#FFE4E6' },
  { word: 'Happy', category: 'Feeling', sentence: 'Sunny days make everyone feel happy!', iconId: 'smile', color: '#16A34A', bg: '#DCFCE7' },
];

export const KIDS_SPELL_PUZZLES: KidsSpellPuzzle[] = [
  { word: 'CAT', prefix: '', suffix: 'AT', missing: 'C', options: ['C', 'B', 'M', 'S'], abcLetter: 'C' },
  { word: 'SUN', prefix: 'S', suffix: 'N', missing: 'U', options: ['A', 'E', 'O', 'U'], abcLetter: 'S' },
  { word: 'HAT', prefix: '', suffix: 'AT', missing: 'H', options: ['H', 'P', 'R', 'T'], abcLetter: 'H' },
  { word: 'DOG', prefix: 'D', suffix: 'G', missing: 'O', options: ['A', 'I', 'O', 'E'], abcLetter: 'D' },
  { word: 'BUS', prefix: 'B', suffix: 'S', missing: 'U', options: ['A', 'I', 'O', 'U'], abcLetter: 'B' },
  { word: 'OWL', prefix: '', suffix: 'WL', missing: 'O', options: ['A', 'E', 'O', 'U'], abcLetter: 'O' },
  { word: 'STAR', prefix: 'ST', suffix: 'R', missing: 'A', options: ['A', 'E', 'I', 'O'], abcLetter: 'S' },
  { word: 'MOON', prefix: 'M', suffix: 'ON', missing: 'O', options: ['A', 'I', 'O', 'U'], abcLetter: 'M' },
  { word: 'FOX', prefix: 'F', suffix: 'X', missing: 'O', options: ['A', 'E', 'O', 'U'], abcLetter: 'B' },
  { word: 'BEAR', prefix: 'B', suffix: 'AR', missing: 'E', options: ['A', 'E', 'I', 'O'], abcLetter: 'B' },
  { word: 'FROG', prefix: 'FR', suffix: 'G', missing: 'O', options: ['A', 'O', 'U', 'I'], abcLetter: 'F' },
  { word: 'DUCK', prefix: 'D', suffix: 'CK', missing: 'U', options: ['A', 'E', 'I', 'U'], abcLetter: 'D' },
  { word: 'CAKE', prefix: 'C', suffix: 'KE', missing: 'A', options: ['A', 'I', 'O', 'U'], abcLetter: 'C' },
  { word: 'MILK', prefix: 'M', suffix: 'LK', missing: 'I', options: ['A', 'E', 'I', 'O'], abcLetter: 'J' },
  { word: 'KITE', prefix: 'K', suffix: 'TE', missing: 'I', options: ['A', 'E', 'I', 'U'], abcLetter: 'K' },
  { word: 'NEST', prefix: 'N', suffix: 'ST', missing: 'E', options: ['A', 'E', 'I', 'O'], abcLetter: 'N' },
];

export const KIDS_WEATHER_SCENARIOS: KidsWeatherScenario[] = [
  {
    prompt: 'It is rainy outside! Pick what keeps you dry.',
    correctId: 'rainy',
    choices: [
      { id: 'rainy', label: 'Umbrella', kind: 'weather' },
      { id: 'sunny', label: 'Sun', kind: 'weather' },
      { id: 'snowy', label: 'Snow', kind: 'weather' },
      { id: 'moon', label: 'Moon', kind: 'weather' },
    ],
  },
  {
    prompt: 'The sun is very bright today! Pick what you wear.',
    correctId: 'hat',
    choices: [
      { id: 'hat', label: 'Sun Hat', kind: 'body' },
      { id: 'socks', label: 'Socks', kind: 'body' },
      { id: 'backpack', label: 'Bag', kind: 'body' },
      { id: 'shoes', label: 'Shoes', kind: 'body' },
    ],
  },
  {
    prompt: 'Look at the night sky! What glows softly?',
    correctId: 'moon',
    choices: [
      { id: 'moon', label: 'Moon', kind: 'weather' },
      { id: 'rainbow', label: 'Rainbow', kind: 'weather' },
      { id: 'tree', label: 'Tree', kind: 'weather' },
      { id: 'flower', label: 'Flower', kind: 'weather' },
    ],
  },
  {
    prompt: 'Cold winter wind is blowing! Pick what warms you up.',
    correctId: 'jacket',
    choices: [
      { id: 'jacket', label: 'Warm Jacket', kind: 'body' },
      { id: 'shirt', label: 'T-Shirt', kind: 'body' },
      { id: 'eyes', label: 'Eyes', kind: 'body' },
      { id: 'hands', label: 'Hands', kind: 'body' },
    ],
  },
  {
    prompt: 'After warm sunshine and rain, 7 colors shine in the sky!',
    correctId: 'rainbow',
    choices: [
      { id: 'rainbow', label: 'Rainbow', kind: 'weather' },
      { id: 'cloud', label: 'Cloud', kind: 'weather' },
      { id: 'mountain', label: 'Mountain', kind: 'weather' },
      { id: 'leaf', label: 'Leaf', kind: 'weather' },
    ],
  },
  {
    prompt: 'Time to run in the park! Put these on your feet.',
    correctId: 'shoes',
    choices: [
      { id: 'shoes', label: 'Sneakers', kind: 'body' },
      { id: 'hat', label: 'Sun Hat', kind: 'body' },
      { id: 'shirt', label: 'T-Shirt', kind: 'body' },
      { id: 'head', label: 'Head', kind: 'body' },
    ],
  },
  {
    prompt: 'Bees buzz happily around something sweet and pink!',
    correctId: 'flower',
    choices: [
      { id: 'flower', label: 'Flower', kind: 'weather' },
      { id: 'snowy', label: 'Snow', kind: 'weather' },
      { id: 'river', label: 'River', kind: 'weather' },
      { id: 'mountain', label: 'Mountain', kind: 'weather' },
    ],
  },
  {
    prompt: 'Carry your storybooks to school inside this!',
    correctId: 'backpack',
    choices: [
      { id: 'backpack', label: 'School Bag', kind: 'body' },
      { id: 'socks', label: 'Socks', kind: 'body' },
      { id: 'smile', label: 'Smile', kind: 'body' },
      { id: 'feet', label: 'Feet', kind: 'body' },
    ],
  },
];

export const KIDS_STORIES: KidsStoryEntry[] = [
  {
    id: 'story1',
    title: 'Sam and the Red Kite',
    themeColor: '#E11D48',
    themeSoft: '#FFF1F2',
    lines: [
      'Sam goes to the green park today.',
      'He holds a big red diamond kite.',
      'Whoosh! Cool wind lifts it up into the sky.',
      'Sam smiles and waves at his kite!',
    ],
    question: 'What color is Sam’s kite?',
    options: ['Red', 'Black', 'Purple'],
    answer: 'Red',
  },
  {
    id: 'story2',
    title: 'One Little Green Frog',
    themeColor: '#16A34A',
    themeSoft: '#DCFCE7',
    lines: [
      'Freddy is a happy green frog.',
      'He sits on a round leaf in a pond.',
      'One, two, three bubbles pop up fast!',
      'Ribbit! Freddy jumps high into the water.',
    ],
    question: 'Where does Freddy sit?',
    options: ['On a leaf', 'On a bus', 'In snow'],
    answer: 'On a leaf',
  },
  {
    id: 'story3',
    title: 'Sunny Picnic Basket',
    themeColor: '#D97706',
    themeSoft: '#FEF3C7',
    lines: [
      'Mia packs a warm brown picnic basket.',
      'Inside are two sweet red apples and juice.',
      'She sits under a tall oak tree with her puppy.',
      'The puppy gets a crunchy biscuit too!',
    ],
    question: 'How many apples does Mia pack?',
    options: ['Two', 'Ten', 'Zero'],
    answer: 'Two',
  },
  {
    id: 'story4',
    title: 'Blue Whale in the Ocean',
    themeColor: '#0284C7',
    themeSoft: '#E0F2FE',
    lines: [
      'Deep under blue ocean water swims Wally whale.',
      'Tiny orange fish play near coral rocks.',
      'Wally rises up and spouts cool mist in air.',
      'Splash! Sea birds sing above the waves.',
    ],
    question: 'Who spouts mist in the air?',
    options: ['Whale', 'Lion', 'Rabbit'],
    answer: 'Whale',
  },
  {
    id: 'story5',
    title: 'The Space Rocket',
    themeColor: '#4F46E5',
    themeSoft: '#EEF2FF',
    lines: [
      'Five, four, three, two, one — blast off!',
      'Astronaut Leo flies in a silver rocket.',
      'He sees shining gold stars and yellow moon.',
      'What a wonderful night trip in space!',
    ],
    question: 'What does Leo fly in?',
    options: ['A rocket', 'A boat', 'A bike'],
    answer: 'A rocket',
  },
  {
    id: 'story6',
    title: 'Busy Honey Bee',
    themeColor: '#EA580C',
    themeSoft: '#FFEDD5',
    lines: [
      'Buzz! Little yellow bee wakes up early.',
      'She visits pink roses and yellow sunflowers.',
      'She carries sweet nectar back to the hive.',
      'Thank you little bee for golden honey!',
    ],
    question: 'What does the bee make?',
    options: ['Honey', 'Pizza', 'Milk'],
    answer: 'Honey',
  },
  {
    id: 'story7',
    title: 'Pip the Hungry Panda',
    themeColor: '#15803D',
    themeSoft: '#DCFCE7',
    lines: [
      'Pip is a black-and-white panda bear.',
      'Every morning he climbs a leafy green hill.',
      'Crunch, crunch! Fresh bamboo stems taste so sweet.',
      'Then Pip curls up for a cozy afternoon nap.',
    ],
    question: 'What does Pip like to eat?',
    options: ['Bamboo', 'Pizza', 'Ice cream'],
    answer: 'Bamboo',
  },
  {
    id: 'story8',
    title: 'Maya’s Yellow School Bus',
    themeColor: '#CA8A04',
    themeSoft: '#FEF9C3',
    lines: [
      'Honk, honk! The bright yellow school bus arrives.',
      'Maya grabs her blue backpack and waves to Mom.',
      'All her friends sing a cheerful alphabet song.',
      'Soon they reach the smiling school gate!',
    ],
    question: 'What does Maya grab before getting on?',
    options: ['Backpack', 'Umbrella', 'Skateboard'],
    answer: 'Backpack',
  },
  {
    id: 'story9',
    title: 'Rainy Day Rainbow',
    themeColor: '#0EA5E9',
    themeSoft: '#E0F2FE',
    lines: [
      'Pitter-patter raindrops tap on Ben’s window.',
      'Ben opens his bright teal umbrella and steps out.',
      'Suddenly warm yellow sunlight peeks through clouds!',
      'A big colorful rainbow bends across the sky.',
    ],
    question: 'What appears when sun peeks after rain?',
    options: ['Rainbow', 'Snowman', 'Rocket'],
    answer: 'Rainbow',
  },
  {
    id: 'story10',
    title: 'The Little Red Train',
    themeColor: '#DC2626',
    themeSoft: '#FEE2E2',
    lines: [
      'Choo-choo! The little red train puffs white steam.',
      'It rolls over a brown bridge and past green farms.',
      'Cows look up and say Moo as it passes by!',
      'At sunset the train rests neatly in the station.',
    ],
    question: 'Who says Moo as the train passes?',
    options: ['Cows', 'Owls', 'Whales'],
    answer: 'Cows',
  },
  {
    id: 'story11',
    title: 'Barnaby Bear’s Honey Cake',
    themeColor: '#D97706',
    themeSoft: '#FEF3C7',
    lines: [
      'Today is Barnaby bear’s happy birthday!',
      'He bakes a soft cake with sweet golden honey.',
      'One tall yellow candle glows warmly on top.',
      'All his woodland friends sing and clap hands!',
    ],
    question: 'What sweet treat does Barnaby put in the cake?',
    options: ['Honey', 'Pepper', 'Ice'],
    answer: 'Honey',
  },
  {
    id: 'story12',
    title: 'Captain Dolphin’s Race',
    themeColor: '#0284C7',
    themeSoft: '#E0F2FE',
    lines: [
      'Bright morning waves sparkle on the wide blue sea.',
      'Captain dolphin leaps high over a silver crest.',
      'Click, splash! Three friendly turtles cheer loudly.',
      'Everyone celebrates safely on the sunny beach!',
    ],
    question: 'Who leaps high over the blue wave?',
    options: ['Dolphin', 'Elephant', 'Lion'],
    answer: 'Dolphin',
  },
];

export const KIDS_EMOTIONS: KidsThemedCard[] = [
  { id: 'happy', name: 'Happy', tag: 'Feeling', sentence: 'I feel happy when playing with friends!', color: '#CA8A04', bg: '#FEF9C3' },
  { id: 'excited', name: 'Excited', tag: 'Feeling', sentence: 'I am so excited for story time!', color: '#EA580C', bg: '#FFEDD5' },
  { id: 'surprised', name: 'Surprised', tag: 'Feeling', sentence: 'What a big birthday surprise!', color: '#D97706', bg: '#FEF3C7' },
  { id: 'shy', name: 'Shy', tag: 'Feeling', sentence: 'Sometimes meeting someone new feels a bit shy.', color: '#DB2777', bg: '#FCE7F3' },
  { id: 'sleepy', name: 'Sleepy', tag: 'Feeling', sentence: 'Yawn! Bedtime story makes me sleepy.', color: '#4F46E5', bg: '#EEF2FF' },
  { id: 'brave', name: 'Brave', tag: 'Strength', sentence: 'Trying new English words makes you brave!', color: '#16A34A', bg: '#DCFCE7' },
  { id: 'please', name: 'Please', tag: 'Magic Word', sentence: 'Say please politely whenever you ask.', color: '#0F766E', bg: '#CCFBF1' },
  { id: 'thank_you', name: 'Thank You', tag: 'Magic Word', sentence: 'Thank you warms a helper’s heart.', color: '#E11D48', bg: '#FFE4E6' },
  { id: 'sorry', name: 'I Am Sorry', tag: 'Kindness', sentence: 'Say sorry gently if a mistake happens.', color: '#0284C7', bg: '#E0F2FE' },
  { id: 'share', name: 'Share', tag: 'Kindness', sentence: 'Sharing toys makes playtime double the fun!', color: '#7C3AED', bg: '#EDE9FE' },
];

export const KIDS_DAYS_SEASONS: KidsThemedCard[] = [
  { id: 'spring', name: 'Spring', tag: 'Season', sentence: 'Pink flowers bloom and butterflies wake up.', color: '#16A34A', bg: '#DCFCE7' },
  { id: 'summer', name: 'Summer', tag: 'Season', sentence: 'Warm sunshine invites swimming and ice cream.', color: '#CA8A04', bg: '#FEF9C3' },
  { id: 'autumn', name: 'Autumn', tag: 'Season', sentence: 'Orange leaves drift down in crisp breeze.', color: '#EA580C', bg: '#FFEDD5' },
  { id: 'winter', name: 'Winter', tag: 'Season', sentence: 'Snowmen smile inside scarves when snow falls.', color: '#0284C7', bg: '#E0F2FE' },
  { id: 'monday', name: 'Monday', tag: 'Day 1', sentence: 'Fresh Monday starts our learning week!', color: '#2563EB', bg: '#EFF6FF' },
  { id: 'tuesday', name: 'Tuesday', tag: 'Day 2', sentence: 'Tuesday is great for reading picture words.', color: '#7C3AED', bg: '#EDE9FE' },
  { id: 'wednesday', name: 'Wednesday', tag: 'Day 3', sentence: 'Midweek Wednesday brings new science fun!', color: '#0F766E', bg: '#CCFBF1' },
  { id: 'thursday', name: 'Thursday', tag: 'Day 4', sentence: 'Thursday is perfect for music and games.', color: '#D97706', bg: '#FEF3C7' },
  { id: 'friday', name: 'Friday', tag: 'Day 5', sentence: 'Happy Friday celebrates our school week!', color: '#DB2777', bg: '#FCE7F3' },
  { id: 'saturday', name: 'Saturday', tag: 'Weekend', sentence: 'Sunny Saturday is time for family park trips.', color: '#16A34A', bg: '#DCFCE7' },
  { id: 'sunday', name: 'Sunday', tag: 'Weekend', sentence: 'Peaceful Sunday helps us rest and read stories.', color: '#EA580C', bg: '#FFEDD5' },
];

export const KIDS_HELPERS: KidsThemedCard[] = [
  { id: 'doctor', name: 'Doctor', tag: 'Health Helper', sentence: 'Kind doctors help keep our bodies strong.', color: '#E11D48', bg: '#FFE4E6' },
  { id: 'firefighter', name: 'Firefighter', tag: 'Safety Hero', sentence: 'Brave firefighters rush to put out fires.', color: '#DC2626', bg: '#FEE2E2' },
  { id: 'teacher', name: 'Teacher', tag: 'School Helper', sentence: 'Teachers help children read, count, and grow.', color: '#16A34A', bg: '#DCFCE7' },
  { id: 'pilot', name: 'Pilot', tag: 'Sky Traveler', sentence: 'Airplane pilots fly families safely across clouds.', color: '#0284C7', bg: '#E0F2FE' },
  { id: 'chef', name: 'Chef', tag: 'Food Maker', sentence: 'Chefs cook yummy warm meals for everyone.', color: '#64748B', bg: '#F1F5F9' },
  { id: 'astronaut', name: 'Astronaut', tag: 'Space Explorer', sentence: 'Astronauts explore stars and the glowing moon!', color: '#4F46E5', bg: '#EEF2FF' },
  { id: 'farmer', name: 'Farmer', tag: 'Food Grower', sentence: 'Farmers grow crisp vegetables and sweet fruits.', color: '#CA8A04', bg: '#FEF9C3' },
  { id: 'artist', name: 'Artist', tag: 'Creator', sentence: 'Artists paint colorful pictures for the world!', color: '#9333EA', bg: '#F3E8FF' },
];
