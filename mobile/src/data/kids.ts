export type KidsLessonId =
  | 'abc'
  | 'phonics'
  | 'numbers'
  | 'colors_shapes'
  | 'animals'
  | 'food'
  | 'opposites'
  | 'stories';

export type KidsGameId =
  | 'pop_letter'
  | 'count_stars'
  | 'color_shape'
  | 'animal_sound'
  | 'opposite_match';

export interface KidsAbcEntry {
  letter: string;
  word: string;
  soundCue: string;
  sentence: string;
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
  { id: 'phonics', num: '02', title: 'Phonics & Sounds', shortDesc: '8 word families and easy blends', color: '#7C3AED', soft: '#F5F3FF', gameId: 'pop_letter' },
  { id: 'numbers', num: '03', title: 'Count 1 to 20', shortDesc: 'Visual stars and counting blocks', color: '#0284C7', soft: '#E0F2FE', gameId: 'count_stars' },
  { id: 'colors_shapes', num: '04', title: 'Colors & Shapes', shortDesc: '10 bright colors and 8 cute shapes', color: '#D97706', soft: '#FEF3C7', gameId: 'color_shape' },
  { id: 'animals', num: '05', title: 'Animal Friends', shortDesc: '12 friendly animals and their sounds', color: '#16A34A', soft: '#DCFCE7', gameId: 'animal_sound' },
  { id: 'food', num: '06', title: 'Yummy Food', shortDesc: '10 healthy fruits and fun snacks', color: '#EA580C', soft: '#FFEDD5', gameId: 'count_stars' },
  { id: 'opposites', num: '07', title: 'Opposites Match', shortDesc: '8 visual contrasting word pairs', color: '#0F766E', soft: '#CCFBF1', gameId: 'opposite_match' },
  { id: 'stories', num: '08', title: 'Picture Stories', shortDesc: '6 read-along short visual stories', color: '#4F46E5', soft: '#EEF2FF', gameId: 'animal_sound' },
];

export const KIDS_GAMES: KidsGameSpec[] = [
  { id: 'pop_letter', title: 'Letter Pop', shortDesc: 'Find the right ABC picture card', color: '#E11D48', soft: '#FFF1F2' },
  { id: 'count_stars', title: 'Count & Match', shortDesc: 'Count the bright items shown', color: '#0284C7', soft: '#E0F2FE' },
  { id: 'color_shape', title: 'Color & Shape', shortDesc: 'Tap the matching colored shape', color: '#D97706', soft: '#FEF3C7' },
  { id: 'animal_sound', title: 'Animal Safari', shortDesc: 'Match cute animals to their sounds', color: '#16A34A', soft: '#DCFCE7' },
  { id: 'opposite_match', title: 'Opposites Snap', shortDesc: 'Pick the picture with opposite meaning', color: '#0F766E', soft: '#CCFBF1' },
];

export const KIDS_ABC: KidsAbcEntry[] = [
  { letter: 'A', word: 'Apple', soundCue: 'A says ah like Apple', sentence: 'Anna bites a sweet red apple.', color: '#DC2626', bg: '#FEE2E2' },
  { letter: 'B', word: 'Bear', soundCue: 'B says buh like Bear', sentence: 'Barnaby bear waves hello.', color: '#B45309', bg: '#FEF3C7' },
  { letter: 'C', word: 'Cat', soundCue: 'C says kuh like Cat', sentence: 'The cute cat sleeps softly.', color: '#7C3AED', bg: '#EDE9FE' },
  { letter: 'D', word: 'Duck', soundCue: 'D says duh like Duck', sentence: 'Duck swims in blue pond.', color: '#0284C7', bg: '#E0F2FE' },
  { letter: 'E', word: 'Elephant', soundCue: 'E says eh like Elephant', sentence: 'Elephant lifts a long trunk.', color: '#475569', bg: '#F1F5F9' },
  { letter: 'F', word: 'Frog', soundCue: 'F says fuh like Frog', sentence: 'Funny green frog jumps high.', color: '#16A34A', bg: '#DCFCE7' },
  { letter: 'G', word: 'Giraffe', soundCue: 'G says guh like Giraffe', sentence: 'Giraffe eats tall tree leaves.', color: '#D97706', bg: '#FEF3C7' },
  { letter: 'H', word: 'Hat', soundCue: 'H says huh like Hat', sentence: 'Sam wears a sunny yellow hat.', color: '#EA580C', bg: '#FFEDD5' },
  { letter: 'I', word: 'Igloo', soundCue: 'I says ih like Igloo', sentence: 'Ice blocks form a cozy igloo.', color: '#0EA5E9', bg: '#E0F2FE' },
  { letter: 'J', word: 'Juice', soundCue: 'J says juh like Juice', sentence: 'Fresh orange juice tastes great.', color: '#F97316', bg: '#FFEDD5' },
  { letter: 'K', word: 'Kite', soundCue: 'K says kuh like Kite', sentence: 'Rainbow kite dances in wind.', color: '#DB2777', bg: '#FCE7F3' },
  { letter: 'L', word: 'Lion', soundCue: 'L says luh like Lion', sentence: 'Brave golden lion gives a roar.', color: '#CA8A04', bg: '#FEF9C3' },
  { letter: 'M', word: 'Moon', soundCue: 'M says muh like Moon', sentence: 'Bright moon glows at night.', color: '#4F46E5', bg: '#EEF2FF' },
  { letter: 'N', word: 'Nest', soundCue: 'N says nuh like Nest', sentence: 'Three little eggs rest in nest.', color: '#92400E', bg: '#FEF3C7' },
  { letter: 'O', word: 'Owl', soundCue: 'O says ah like Owl', sentence: 'Big-eyed owl hoots in oak tree.', color: '#78350F', bg: '#FEF3C7' },
  { letter: 'P', word: 'Penguin', soundCue: 'P says puh like Penguin', sentence: 'Happy penguin slides on snow.', color: '#1E293B', bg: '#F1F5F9' },
  { letter: 'Q', word: 'Queen', soundCue: 'Q says kwuh like Queen', sentence: 'Kind queen wears a golden crown.', color: '#9333EA', bg: '#F3E8FF' },
  { letter: 'R', word: 'Rocket', soundCue: 'R says ruh like Rocket', sentence: 'Red rocket blasts past stars.', color: '#EF4444', bg: '#FEE2E2' },
  { letter: 'S', word: 'Sun', soundCue: 'S says suh like Sun', sentence: 'Warm sun smiles down on earth.', color: '#EAB308', bg: '#FEF9C3' },
  { letter: 'T', word: 'Train', soundCue: 'T says tuh like Train', sentence: 'Blue train puffs down track.', color: '#0369A1', bg: '#E0F2FE' },
  { letter: 'U', word: 'Umbrella', soundCue: 'U says uh like Umbrella', sentence: 'Bright umbrella stops raindrops.', color: '#0D9488', bg: '#CCFBF1' },
  { letter: 'V', word: 'Van', soundCue: 'V says vuh like Van', sentence: 'Green school van rolls smoothly.', color: '#15803D', bg: '#DCFCE7' },
  { letter: 'W', word: 'Whale', soundCue: 'W says wuh like Whale', sentence: 'Blue whale splashes ocean waves.', color: '#0284C7', bg: '#E0F2FE' },
  { letter: 'X', word: 'Xylophone', soundCue: 'X like in Xylophone', sentence: 'Colorful bars play happy notes.', color: '#EC4899', bg: '#FCE7F3' },
  { letter: 'Y', word: 'Yo-yo', soundCue: 'Y says yuh like Yo-yo', sentence: 'Yellow yo-yo spins up and down.', color: '#D97706', bg: '#FEF3C7' },
  { letter: 'Z', word: 'Zebra', soundCue: 'Z says zuh like Zebra', sentence: 'Striped zebra runs in grass.', color: '#334155', bg: '#F1F5F9' },
];

export const KIDS_PHONICS: KidsPhonicsGroup[] = [
  {
    pattern: '-AT',
    sound: 'at family',
    color: '#DC2626',
    bg: '#FEE2E2',
    words: [
      { word: 'Cat', clue: 'c + at = Cat', iconKey: 'C' },
      { word: 'Hat', clue: 'h + at = Hat', iconKey: 'H' },
      { word: 'Bat', clue: 'b + at = Bat', iconKey: 'B' },
    ],
  },
  {
    pattern: '-UN',
    sound: 'un family',
    color: '#D97706',
    bg: '#FEF3C7',
    words: [
      { word: 'Sun', clue: 's + un = Sun', iconKey: 'S' },
      { word: 'Run', clue: 'r + un = Run', iconKey: 'R' },
      { word: 'Fun', clue: 'f + un = Fun', iconKey: 'F' },
    ],
  },
  {
    pattern: '-OG',
    sound: 'og family',
    color: '#16A34A',
    bg: '#DCFCE7',
    words: [
      { word: 'Dog', clue: 'd + og = Dog', iconKey: 'D' },
      { word: 'Frog', clue: 'fr + og = Frog', iconKey: 'F' },
      { word: 'Log', clue: 'l + og = Log', iconKey: 'L' },
    ],
  },
  {
    pattern: '-AN',
    sound: 'an family',
    color: '#0284C7',
    bg: '#E0F2FE',
    words: [
      { word: 'Van', clue: 'v + an = Van', iconKey: 'V' },
      { word: 'Pan', clue: 'p + an = Pan', iconKey: 'P' },
      { word: 'Fan', clue: 'f + an = Fan', iconKey: 'F' },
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
    ],
  },
  {
    pattern: 'CH-',
    sound: 'choo train sound ch',
    color: '#EA580C',
    bg: '#FFEDD5',
    words: [
      { word: 'Chair', clue: 'ch + air = Chair', iconKey: 'C' },
      { word: 'Cheese', clue: 'ch + eese = Cheese', iconKey: 'C' },
      { word: 'Cherry', clue: 'ch + erry = Cherry', iconKey: 'C' },
    ],
  },
  {
    pattern: 'ST-',
    sound: 'blend st',
    color: '#0F766E',
    bg: '#CCFBF1',
    words: [
      { word: 'Star', clue: 'st + ar = Star', iconKey: 'S' },
      { word: 'Stop', clue: 'st + op = Stop', iconKey: 'S' },
      { word: 'Stick', clue: 'st + ick = Stick', iconKey: 'S' },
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
  { value: 17, word: 'Seven-teen', objectLabel: '17 Stars', color: '#0F766E' },
  { value: 18, word: 'Eighteen', objectLabel: '18 Stars', color: '#4F46E5' },
  { value: 19, word: 'Nineteen', objectLabel: '19 Stars', color: '#EA580C' },
  { value: 20, word: 'Twenty', objectLabel: '20 Stars', color: '#16A34A' },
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
  { id: 'circle', kind: 'shape', name: 'Circle', hex: '#0284C7', soft: '#E0F2FE', sentence: 'Round Circle rolls everywhere!' },
  { id: 'square', kind: 'shape', name: 'Square', hex: '#16A34A', soft: '#DCFCE7', sentence: 'Four equal sides make a Square!' },
  { id: 'triangle', kind: 'shape', name: 'Triangle', hex: '#F59E0B', soft: '#FEF3C7', sentence: 'Three sharp corners make Triangle!' },
  { id: 'star', kind: 'shape', name: 'Star', hex: '#EAB308', soft: '#FEF9C3', sentence: 'Five points shine like a Star!' },
  { id: 'heart', kind: 'shape', name: 'Heart', hex: '#E11D48', soft: '#FFE4E6', sentence: 'Sweet Heart shows kindness and love!' },
  { id: 'diamond', kind: 'shape', name: 'Diamond', hex: '#7C3AED', soft: '#EDE9FE', sentence: 'Sparkling four-point Diamond kite!' },
  { id: 'oval', kind: 'shape', name: 'Oval', hex: '#0F766E', soft: '#CCFBF1', sentence: 'Stretched egg-shaped Oval!' },
  { id: 'rectangle', kind: 'shape', name: 'Rectangle', hex: '#EA580C', soft: '#FFEDD5', sentence: 'Long sides like a door Rectangle!' },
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
];

export const KIDS_OPPOSITES: KidsOppositeEntry[] = [
  { id: 'big_small', leftWord: 'Big', rightWord: 'Small', leftHint: 'Giant elephant', rightHint: 'Tiny ant', color: '#0F766E' },
  { id: 'hot_cold', leftWord: 'Hot', rightWord: 'Cold', leftHint: 'Warm sunny fire', rightHint: 'Icy snowman', color: '#DC2626' },
  { id: 'day_night', leftWord: 'Day', rightWord: 'Night', leftHint: 'Golden morning sun', rightHint: 'Crescent moon & stars', color: '#4F46E5' },
  { id: 'fast_slow', leftWord: 'Fast', rightWord: 'Slow', leftHint: 'Zooming rocket', rightHint: 'Sleepy snail', color: '#EA580C' },
  { id: 'happy_sad', leftWord: 'Happy', rightWord: 'Sad', leftHint: 'Big cheerful smile', rightHint: 'Little rainy frown', color: '#D97706' },
  { id: 'tall_short', leftWord: 'Tall', rightWord: 'Short', leftHint: 'High pine tree', rightHint: 'Small mushroom', color: '#16A34A' },
  { id: 'open_closed', leftWord: 'Open', rightWord: 'Closed', leftHint: 'Open story book', rightHint: 'Locked treasure box', color: '#0284C7' },
  { id: 'full_empty', leftWord: 'Full', rightWord: 'Empty', leftHint: 'Cup filled with juice', rightHint: 'Clean clear glass', color: '#7C3AED' },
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
];
