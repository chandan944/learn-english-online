import type { WordIconRef } from '../components/IllustratedWord';
import type { IdiomVisualKind } from '../components/PhrasesGrammarVisuals';

export interface GrammarSectionItem {
  range: string;
  title: string;
  level: 'A1-A2' | 'B1' | 'B2-C1';
  units: string[];
  accent: string;
}

export interface MultiBookUnitItem {
  code: string;
  section: string;
  title: string;
  focus: string;
  icon: WordIconRef;
}

export interface VocabFlashEntry {
  word: string;
  category:
    | 'Body & Health'
    | 'Weather & Earth'
    | 'Animals'
    | 'Space & Travel'
    | 'Home & Food'
    | 'Fruit & Veg'
    | 'Clothes & Hobbies'
    | 'Tech & School';
  uk?: string;
  hint: string;
  icon: WordIconRef;
}

export interface PhraseCard {
  id: string;
  scenario:
    | 'Cafe'
    | 'Travel'
    | 'Shopping'
    | 'Clinic'
    | 'Directions'
    | 'Work'
    | 'Weekend'
    | 'Opinions';
  casual: string;
  polite: string;
  note: string;
  icon: WordIconRef;
}

export interface GrammarBlueprint {
  id: string;
  title: string;
  level: string;
  blocks: Array<{ label: string; bg: string }>;
  example: string;
  tip: string;
  q: string;
  opts: [string, string];
  ans: string;
}

/** Complete 49-unit syllabus mapped directly from LEVEL 2.pdf Contents (pp. 4-7). */
export const LEVEL_2_UNITS: MultiBookUnitItem[] = [
  { code: '01', section: 'Foundations', title: 'Talking about yourself', focus: 'Present simple & "to be" review', icon: 'atlas:compass' },
  { code: '02', section: 'Foundations', title: 'Talking about routines', focus: 'Times, daily habits & adverbs', icon: 'obj:watch' },
  { code: '03', section: 'Foundations', title: 'Today I\'m wearing...', focus: 'Present continuous vs simple', icon: 'cloth:coat' },
  { code: '04', section: 'Foundations', title: 'What\'s happening?', focus: 'Present continuous action scenes', icon: 'sport:running' },
  { code: '05', section: 'Vocabulary', title: 'Types of verbs', focus: 'Action vs state verbs', icon: 'abil:jump' },
  { code: '06', section: 'Grammar', title: 'Feeling & state verbs', focus: 'Why "I\'m liking" sounds unnatural', icon: 'atlas:heart_organ' },
  { code: '07', section: 'Vocabulary', title: 'Feelings', focus: 'Emotions & mood adjectives', icon: 'hobby:music' },
  { code: '08', section: 'Skill', title: 'How are you feeling?', focus: 'Asking about feelings naturally', icon: 'atlas:sun' },
  { code: '09', section: 'Travel', title: 'Transportation', focus: 'Buses, trains, bikes & planes', icon: 'atlas:helicopter' },
  { code: '10', section: 'Health', title: 'The body', focus: '32 head, hand, arm & leg parts', icon: 'atlas:hand' },
  { code: '11', section: 'Health', title: 'What\'s the matter?', focus: 'ache / pain / hurts / broken', icon: 'atlas:headache' },
  { code: '12', section: 'Nature', title: 'Weather', focus: 'Cloud, gale, storm, frost & sky', icon: 'atlas:storm' },
  { code: '13', section: 'Nature', title: 'What\'s the weather like?', focus: 'noun -> adjective (sun -> sunny)', icon: 'atlas:rainbow' },
  { code: '14', section: 'Travel', title: 'Travel vocabulary', focus: 'Terminal, boarding card, luggage & flights', icon: 'town:airport' },
  { code: '15', section: 'Compare', title: 'Making comparisons', focus: 'Comparative adjectives (-er / more)', icon: 'scene:mountain' },
  { code: '16', section: 'Compare', title: 'Talking about extremes', focus: 'Superlatives (-est / the most)', icon: 'atlas:planet' },
  { code: '17', section: 'Places', title: 'Geographical features', focus: 'Islands, cliffs, canyons & volcanoes', icon: 'atlas:volcano' },
  { code: '18', section: 'Compare', title: 'Making choices', focus: 'Which/What & irregular good->better->best', icon: 'cloth:sneakers' },
  { code: '19', section: 'Numbers', title: 'Using large numbers', focus: 'Hundreds, thousands & millions', icon: 'town:bank' },
  { code: '20', section: 'Dates', title: 'The calendar', focus: 'Months, seasons & ordinal numbers', icon: 'town:library' },
  { code: '21', section: 'Dates', title: 'Talking about dates', focus: 'US vs UK dates, "was born" & "ago"', icon: 'subj:history' },
  { code: '22', section: 'Past', title: 'Talking about the past', focus: 'was / were statements & questions', icon: 'obj:watch' },
  { code: '23', section: 'Past', title: 'Past events', focus: 'Regular -ed verbs (-d / -ied) & "when"', icon: 'hobby:photo' },
  { code: '24', section: 'Past', title: 'Past abilities', focus: '"could" & "couldn\'t" with past time markers', icon: 'abil:climb' },
  { code: '25', section: 'Media', title: 'Entertainment', focus: 'Movies, plays, genres, heroes & directors', icon: 'town:cinema' },
  { code: '26', section: 'Past', title: 'Irregular past verbs', focus: 'went, bought, saw, made & sequence stories', icon: 'hobby:camping' },
  { code: '27', section: 'Workshop', title: 'Tools & kitchen implements', focus: 'Hammer, wrench/spanner, drill, whisk & grater', icon: 'obj:laptop' },
  { code: '28', section: 'Media', title: 'Telling a story', focus: 'About culture, opinions & Millie\'s Magic!', icon: 'subj:drama' },
  { code: '29', section: 'Past', title: 'Asking about the past', focus: 'Did + base form & Bea\'s India trip', icon: 'atlas:ship' },
  { code: '30', section: 'Time', title: 'Future arrangements', focus: 'Present continuous with future markers', icon: 'town:train' },
  { code: '31', section: 'Future', title: 'Plans by deadline', focus: 'Using "by June" & upcoming schedules', icon: 'town:airport' },
  { code: '32', section: 'Future', title: 'Plans and intentions', focus: '"Going to" for decided plans', icon: 'hobby:travel' },
  { code: '33', section: 'Future', title: 'What\'s going to happen', focus: 'Evidence-based weather & accident predictions', icon: 'atlas:rain' },
  { code: '34', section: 'People', title: 'Describing objects', focus: 'Household items & materials in detail', icon: 'home:kettle' },
  { code: '35', section: 'Future', title: 'Continuous plans review', focus: 'At the moment vs tomorrow evening', icon: 'atlas:rocket' },
  { code: '36', section: 'Future', title: 'January resolutions', focus: 'I\'m going to paint the house by June', icon: 'home:house' },
  { code: '37', section: 'Future', title: 'Predictions with evidence', focus: 'Look at those clouds! School reports', icon: 'atlas:storm' },
  { code: '38', section: 'Animals', title: 'Animals & wildlife', focus: 'Savanna, ocean, birds & reptiles', icon: 'atlas:lion' },
  { code: '39', section: 'Future', title: 'Making predictions', focus: 'Future opinions with "will" & "won\'t"', icon: 'food:coffee' },
  { code: '40', section: 'Future', title: 'Making quick decisions', focus: 'Spontaneous "I\'ll" & "in that case"', icon: 'obj:umbrella' },
  { code: '41', section: 'Possibility', title: 'Future possibilities', focus: '"might" & "might not" uncertainty', icon: 'atlas:cloud' },
  { code: '42', section: 'Advice', title: 'Giving advice', focus: '"should" & "shouldn\'t" in daily life', icon: 'atlas:lightbulb' },
  { code: '43', section: 'Rules', title: 'Talking about rules', focus: 'have to / must / don\'t have to', icon: 'town:police' },
  { code: '44', section: 'Suggestions', title: 'Making suggestions', focus: 'Why don\'t we...? Shall I...?', icon: 'town:cafe' },
  { code: '45', section: 'Experience', title: 'The present perfect', focus: 'have / has + past participle', icon: 'obj:glasses' },
  { code: '46', section: 'Experience', title: 'Been vs gone', focus: 'Gone (still there) vs been (returned)', icon: 'obj:passport' },
  { code: '47', section: 'Events', title: 'Events in your year', focus: '"Yet" & "already" on to-do checklists', icon: 'obj:notebook' },
  { code: '48', section: 'Dining', title: 'Eating out', focus: 'Restaurant 3-course orders & cooking verbs', icon: 'food:fish' },
  { code: '49', section: 'Ambitions', title: 'Achievements and ambitions', focus: 'Desires ("I\'d like to") vs plans ("going to")', icon: 'atlas:rocket' },
];

/** All 13 Sections & 78 Illustrated Units from VOCABULARY BUILDER.pdf (pp. 6-9). */
export const VOCAB_BUILDER_SECTIONS: Array<{
  section: string;
  range: string;
  color: string;
  soft: string;
  icon: WordIconRef;
  topics: string[];
}> = [
  {
    section: 'Getting Started',
    range: '01–08',
    color: '#D97706',
    soft: '#FEF3C7',
    icon: 'atlas:compass',
    topics: ['Countries & nationalities', 'Numbers', 'Time expressions', 'Daily routines', 'Describing things: facts', 'Describing things: opinions', 'Sharing information', 'Common English idioms'],
  },
  {
    section: 'Home',
    range: '09–13',
    color: '#4D7C0F',
    soft: '#EFF6E3',
    icon: 'home:house',
    topics: ['Around the house', 'Kitchen implements & toiletries', 'Chores & cleaning', 'Tools & gardening', 'Moving & renting'],
  },
  {
    section: 'People',
    range: '14–27',
    color: '#6D28D9',
    soft: '#F2EDFD',
    icon: 'atlas:eye',
    topics: ['The body', 'Clothes', 'Accessories & beauty', 'Appearance', 'Personality traits', 'Feelings & moods', 'Family tree', 'Family & relationships', 'Baby equipment & toys', 'Education', 'Studying', 'Foreign languages', 'Communication & beliefs', 'Crime & law'],
  },
  {
    section: 'Food and Drink',
    range: '28–33',
    color: '#0369A1',
    soft: '#E8F3FA',
    icon: 'food:apple',
    topics: ['Meat, fish, dairy & snacks', 'Fruit & nuts', 'Vegetables', 'Bread, desserts & condiments', 'Drinking & eating', 'Eating in & eating out'],
  },
  {
    section: 'Work',
    range: '34–43',
    color: '#0F766E',
    soft: '#E7F4F2',
    icon: 'obj:laptop',
    topics: ['Jobs', 'Working conditions', 'Industries & departments', 'Office equipment', 'Money & finance', 'Working', 'Meeting & presenting', 'Business idioms', 'Applying for a job', 'Workplace skills'],
  },
  {
    section: 'Travel',
    range: '44–50',
    color: '#C2410C',
    soft: '#FCF0E9',
    icon: 'atlas:ship',
    topics: ['Transportation & travel', 'Driving a car', 'Maps & directions', 'Travel & accommodation', 'Travel & tourism', 'Camping & cycling', 'Beach'],
  },
  {
    section: 'The Environment',
    range: '51–53',
    color: '#D97706',
    soft: '#FEF3C7',
    icon: 'atlas:tornado',
    topics: ['Weather & climate', 'Geographical features', 'Environmental concerns'],
  },
  {
    section: 'Animals',
    range: '54–57',
    color: '#4D7C0F',
    soft: '#EFF6E3',
    icon: 'atlas:lion',
    topics: ['Pets & farm animals', 'Wild animals', 'Birds & bugs', 'Fish, whales & sea creatures'],
  },
  {
    section: 'Activities',
    range: '58–62',
    color: '#6D28D9',
    soft: '#F2EDFD',
    icon: 'sport:soccer',
    topics: ['Free time activities', 'Abilities & actions', 'Sports', 'Soccer', 'Sports equipment & venues'],
  },
  {
    section: 'Arts & the Media',
    range: '63–67',
    color: '#0369A1',
    soft: '#E8F3FA',
    icon: 'inst:saxophone',
    topics: ['Books & reading', 'Music', 'Movies & plays', 'TV', 'Media & celebrity'],
  },
  {
    section: 'Health',
    range: '68–71',
    color: '#0F766E',
    soft: '#E7F4F2',
    icon: 'atlas:heart_organ',
    topics: ['Sickness', 'Medicine & treatment', 'Healthy eating', 'Fitness & well-being'],
  },
  {
    section: 'Around Town',
    range: '72–75',
    color: '#C2410C',
    soft: '#FCF0E9',
    icon: 'town:museum',
    topics: ['Around town', 'Shopping', 'At the supermarket', 'Urban life'],
  },
  {
    section: 'Science & Tech',
    range: '76–78',
    color: '#6D28D9',
    soft: '#F2EDFD',
    icon: 'atlas:rocket',
    topics: ['Technology & gadgets', 'Technology & the future', 'Science'],
  },
];

/** Curated Visual Flashcard Atlas & Picture Dictionary words backed by bespoke SVGs. */
export const VISUAL_DICTIONARY_WORDS: VocabFlashEntry[] = [
  // Body & Health
  { word: 'Eye', category: 'Body & Health', hint: 'You see with two eyes.', icon: 'atlas:eye' },
  { word: 'Ear', category: 'Body & Health', hint: 'Listen carefully with your ear.', icon: 'atlas:ear' },
  { word: 'Tooth', category: 'Body & Health', hint: 'Plural is irregular: teeth.', icon: 'atlas:tooth' },
  { word: 'Hand', category: 'Body & Health', hint: 'Four fingers and a thumb.', icon: 'atlas:hand' },
  { word: 'Heart', category: 'Body & Health', hint: 'Pumps blood around your body.', icon: 'atlas:heart_organ' },
  { word: 'Headache', category: 'Body & Health', hint: 'Use "have a headache".', icon: 'atlas:headache' },
  // Weather & Earth
  { word: 'Sun', category: 'Weather & Earth', hint: 'Adjective form: sunny.', icon: 'atlas:sun' },
  { word: 'Cloud', category: 'Weather & Earth', hint: 'Adjective form: cloudy.', icon: 'atlas:cloud' },
  { word: 'Rain', category: 'Weather & Earth', hint: 'It is raining right now.', icon: 'atlas:rain' },
  { word: 'Snow', category: 'Weather & Earth', hint: 'Cold white flakes in winter.', icon: 'atlas:snow' },
  { word: 'Storm', category: 'Weather & Earth', hint: 'Thunder and lightning.', icon: 'atlas:storm' },
  { word: 'Wind', category: 'Weather & Earth', hint: 'Strong breeze -> windy.', icon: 'atlas:wind' },
  { word: 'Rainbow', category: 'Weather & Earth', hint: 'Appears after rain & sun.', icon: 'atlas:rainbow' },
  { word: 'Tornado', category: 'Weather & Earth', hint: 'Spinning column of wind.', icon: 'atlas:tornado' },
  { word: 'Thermometer', category: 'Weather & Earth', hint: 'Measures temperature.', icon: 'atlas:thermometer' },
  { word: 'Volcano', category: 'Weather & Earth', hint: 'Mountain with hot lava.', icon: 'atlas:volcano' },
  // Animals
  { word: 'Lion', category: 'Animals', hint: 'Roars in the savanna.', icon: 'atlas:lion' },
  { word: 'Elephant', category: 'Animals', hint: 'Has a trunk, tusks & tail.', icon: 'atlas:elephant' },
  { word: 'Whale', category: 'Animals', hint: 'Largest mammal in the ocean.', icon: 'atlas:whale' },
  { word: 'Octopus', category: 'Animals', hint: 'Sea creature with eight arms.', icon: 'atlas:octopus' },
  { word: 'Owl', category: 'Animals', hint: 'Bird awake at night.', icon: 'atlas:owl' },
  { word: 'Butterfly', category: 'Animals', hint: 'Colorful wings in gardens.', icon: 'atlas:butterfly' },
  { word: 'Turtle', category: 'Animals', hint: 'Slow reptile with a shell.', icon: 'atlas:turtle' },
  { word: 'Penguin', category: 'Animals', hint: 'Flightless bird that swims well.', icon: 'atlas:penguin' },
  { word: 'Bee', category: 'Animals', hint: 'Makes honey and pollinates.', icon: 'atlas:bee' },
  // Space & Travel
  { word: 'Rocket', category: 'Space & Travel', hint: 'Launches satellites into orbit.', icon: 'atlas:rocket' },
  { word: 'Helicopter', category: 'Space & Travel', hint: 'Flies with overhead rotors.', icon: 'atlas:helicopter' },
  { word: 'Cruise ship', category: 'Space & Travel', hint: 'Large vessel across oceans.', icon: 'atlas:ship' },
  { word: 'Submarine', category: 'Space & Travel', hint: 'Travels deep under water.', icon: 'atlas:submarine' },
  { word: 'Planet', category: 'Space & Travel', hint: 'Saturn has iconic rings.', icon: 'atlas:planet' },
  { word: 'Compass', category: 'Space & Travel', hint: 'Needle points north.', icon: 'atlas:compass' },
  { word: 'Airport', category: 'Space & Travel', hint: 'Board international flights.', icon: 'town:airport' },
  { word: 'Train station', category: 'Space & Travel', hint: 'Catch express trains.', icon: 'town:train' },
  // Home & Food
  { word: 'Refrigerator', category: 'Home & Food', uk: 'Fridge (UK)', hint: 'Keeps milk and cheese cold.', icon: 'home:fridge' },
  { word: 'Toaster', category: 'Home & Food', hint: 'Crisps slices of bread.', icon: 'home:toaster' },
  { word: 'Kettle', category: 'Home & Food', hint: 'Boils water for tea.', icon: 'home:kettle' },
  { word: 'Couch', category: 'Home & Food', uk: 'Sofa (UK)', hint: 'Comfortable living room seat.', icon: 'home:couch' },
  { word: 'Strawberry', category: 'Home & Food', hint: 'Sweet red summer berry.', icon: 'food:strawberry' },
  { word: 'Cookie', category: 'Home & Food', uk: 'Biscuit (UK)', hint: 'Baked sweet chocolate snack.', icon: 'food:cookie' },
  { word: 'Carton', category: 'Home & Food', hint: 'A carton of milk or juice.', icon: 'cont:carton' },
  { word: 'Jar', category: 'Home & Food', hint: 'A jar of jam or coffee.', icon: 'cont:jar' },
  // Clothes & Hobbies
  { word: 'Raincoat', category: 'Clothes & Hobbies', hint: 'Waterproof coat for wet days.', icon: 'cloth:raincoat' },
  { word: 'Sneakers', category: 'Clothes & Hobbies', uk: 'Trainers (UK)', hint: 'Casual shoes for running.', icon: 'cloth:sneakers' },
  { word: 'Saxophone', category: 'Clothes & Hobbies', hint: 'Brass jazz instrument.', icon: 'inst:saxophone' },
  { word: 'Surfing', category: 'Clothes & Hobbies', hint: 'Always use "go surfing".', icon: 'sport:surfing' },
  { word: 'Badminton', category: 'Clothes & Hobbies', hint: 'Always use "play badminton".', icon: 'sport:badminton' },
  { word: 'Knitting', category: 'Clothes & Hobbies', hint: 'Making wool scarves.', icon: 'hobby:knit' },
  // Tech & School
  { word: 'Laptop', category: 'Tech & School', hint: 'Portable personal computer.', icon: 'atlas:laptop' },
  { word: 'Robot', category: 'Tech & School', hint: 'Automated programmable machine.', icon: 'atlas:robot' },
  { word: 'Microscope', category: 'Tech & School', hint: 'Examines tiny cells in biology.', icon: 'atlas:microscope' },
  { word: 'Lightbulb', category: 'Tech & School', hint: 'Bright electric lamp invention.', icon: 'atlas:lightbulb' },
  { word: 'Camera', category: 'Tech & School', hint: 'Capture crisp landscape photos.', icon: 'atlas:camera_pro' },
  { word: 'Chemistry', category: 'Tech & School', hint: 'No "the" before subjects!', icon: 'subj:chemistry' },
  // Fruit & Vegetables (VOCABULARY BUILDER pp. 124-129)
  { word: 'Pineapple', category: 'Fruit & Veg', hint: 'Spiky tropical yellow fruit.', icon: 'vb:pineapple' },
  { word: 'Watermelon', category: 'Fruit & Veg', hint: 'Juicy green rind & red flesh.', icon: 'vb:watermelon' },
  { word: 'Cherries', category: 'Fruit & Veg', hint: 'Pair of bright red stone fruits.', icon: 'vb:cherries' },
  { word: 'Grapes', category: 'Fruit & Veg', hint: 'Sweet purple cluster on vine.', icon: 'vb:grapes' },
  { word: 'Pear', category: 'Fruit & Veg', hint: 'Sweet crisp orchard fruit.', icon: 'vb:pear' },
  { word: 'Lemon', category: 'Fruit & Veg', hint: 'Sour bright yellow citrus.', icon: 'vb:lemon' },
  { word: 'Peach', category: 'Fruit & Veg', hint: 'Soft fuzzy summer fruit.', icon: 'vb:peach' },
  { word: 'Coconut', category: 'Fruit & Veg', hint: 'Hard shell with white flesh.', icon: 'vb:coconut' },
  { word: 'Kiwi fruit', category: 'Fruit & Veg', hint: 'Fuzzy brown skin, green core.', icon: 'vb:kiwi' },
  { word: 'Avocado', category: 'Fruit & Veg', hint: 'Creamy green fruit with pit.', icon: 'vb:avocado' },
  { word: 'Carrot', category: 'Fruit & Veg', hint: 'Crunchy orange root vegetable.', icon: 'vb:carrot' },
  { word: 'Tomato', category: 'Fruit & Veg', hint: 'Red juicy salad ingredient.', icon: 'vb:tomato' },
  { word: 'Broccoli', category: 'Fruit & Veg', hint: 'Green florets on thick stems.', icon: 'vb:broccoli' },
  { word: 'Mushroom', category: 'Fruit & Veg', hint: 'Earthy cap cooked in sauces.', icon: 'vb:mushroom' },
  { word: 'Sweetcorn', category: 'Fruit & Veg', uk: 'Corn (US)', hint: 'Yellow kernels on a cob.', icon: 'vb:corn' },
  { word: 'Pepper', category: 'Fruit & Veg', hint: 'Sweet red bell pepper.', icon: 'vb:pepper' },
  { word: 'Eggplant', category: 'Fruit & Veg', uk: 'Aubergine (UK)', hint: 'Glossy dark purple vegetable.', icon: 'vb:eggplant' },
  { word: 'Onion', category: 'Fruit & Veg', hint: 'Savory bulb used in cooking.', icon: 'vb:onion' },
  { word: 'Garlic', category: 'Fruit & Veg', hint: 'Aromatic white cloves.', icon: 'vb:garlic' },
  { word: 'Cucumber', category: 'Fruit & Veg', hint: 'Cool crunchy green slice.', icon: 'vb:cucumber' },
  // Snacks, Medicine & Tech
  { word: 'Pizza', category: 'Home & Food', hint: 'Baked crust with cheese & tomato.', icon: 'vb:pizza' },
  { word: 'Hot dog', category: 'Home & Food', hint: 'Sausage served in a warm bun.', icon: 'vb:hotdog' },
  { word: 'Soup', category: 'Home & Food', hint: 'Warm liquid dish in a bowl.', icon: 'vb:soup' },
  { word: 'Chips', category: 'Home & Food', uk: 'Crisps (UK)', hint: 'Crunchy bagged potato snack.', icon: 'vb:chips' },
  { word: 'Pill', category: 'Body & Health', uk: 'Tablet (UK)', hint: 'Swallowed medicine dose.', icon: 'vb:pill' },
  { word: 'Syringe', category: 'Body & Health', hint: 'Gives clinic injections.', icon: 'vb:syringe' },
  { word: 'Bandage', category: 'Body & Health', uk: 'Plaster (UK)', hint: 'Protects minor skin cuts.', icon: 'vb:bandage' },
  { word: 'Stethoscope', category: 'Body & Health', hint: 'Listens to heartbeat & lungs.', icon: 'vb:stethoscope' },
  { word: 'Wheelchair', category: 'Body & Health', hint: 'Mobility chair with wheels.', icon: 'vb:wheelchair' },
  { word: 'X-ray', category: 'Body & Health', hint: 'Shows bones inside the body.', icon: 'vb:xray' },
  { word: 'Printer', category: 'Tech & School', hint: 'Outputs pages from computer.', icon: 'vb:printer' },
  { word: 'Keyboard', category: 'Tech & School', hint: 'Letter keys for fast typing.', icon: 'vb:keyboard' },
  { word: 'Wi-Fi', category: 'Tech & School', hint: 'Wireless internet connection.', icon: 'vb:wifi' },
  { word: 'Magnet', category: 'Tech & School', hint: 'Pulls iron and steel objects.', icon: 'vb:magnet' },
  { word: 'Test tube', category: 'Tech & School', hint: 'Glass cylinder for chemistry.', icon: 'vb:test_tube' },
  { word: 'Atom', category: 'Tech & School', hint: 'Tiny building block of matter.', icon: 'vb:atom' },
  // Household Chores & Arts/Media (VOCABULARY BUILDER Units 11, 65-67)
  { word: 'Broom', category: 'Home & Food', hint: 'Sweep the kitchen floor.', icon: 'vb:broom' },
  { word: 'Vacuum', category: 'Home & Food', uk: 'Hoover (UK)', hint: 'Clean dust from carpets.', icon: 'vb:vacuum' },
  { word: 'Bucket', category: 'Home & Food', hint: 'Holds soapy water for mopping.', icon: 'vb:bucket' },
  { word: 'Iron', category: 'Home & Food', hint: 'Smooths wrinkles in shirts.', icon: 'vb:iron' },
  { word: 'Trash can', category: 'Home & Food', uk: 'Rubbish bin (UK)', hint: 'Take out the garbage.', icon: 'vb:trash_bin' },
  { word: 'Sponge', category: 'Home & Food', hint: 'Wash dishes in the sink.', icon: 'vb:sponge' },
  { word: 'Newspaper', category: 'Tech & School', hint: 'Read daily world headlines.', icon: 'vb:newspaper' },
  { word: 'Television', category: 'Tech & School', hint: 'Watch live broadcasts and series.', icon: 'vb:television' },
  { word: 'Film', category: 'Clothes & Hobbies', uk: 'Movie (US)', hint: 'Cinema feature and documentary.', icon: 'vb:film_reel' },
  { word: 'Theater', category: 'Clothes & Hobbies', uk: 'Theatre (UK)', hint: 'Stage for live drama and plays.', icon: 'vb:theater_masks' },
  { word: 'Anchor', category: 'Space & Travel', hint: 'Keeps ships moored safely in port.', icon: 'vb:anchor' },
  { word: 'Ladder', category: 'Home & Food', hint: 'Climb high shelves or painted ceilings.', icon: 'vb:ladder' },
  { word: 'Toolbox', category: 'Home & Food', hint: 'Organizes hand tools in one carry case.', icon: 'vb:toolbox' },
  { word: 'Wheelbarrow', category: 'Weather & Earth', hint: 'Single-wheel cart for soil and compost.', icon: 'vb:wheelbarrow' },
  { word: 'Hose', category: 'Weather & Earth', uk: 'Hosepipe (UK)', hint: 'Flexible garden pipe to water flowers.', icon: 'vb:hose' },
  { word: 'Lawn Mower', category: 'Weather & Earth', hint: 'Trims the garden lawn evenly.', icon: 'vb:lawn_mower' },
  { word: 'Rake', category: 'Weather & Earth', hint: 'Collects fallen leaves and smooths soil.', icon: 'vb:rake' },
  { word: 'Shears', category: 'Weather & Earth', hint: 'Trims shrubs and tall garden hedges.', icon: 'vb:shears' },
  { word: 'Paintbrush', category: 'Home & Food', hint: 'Brushes smooth paint onto wood or trim.', icon: 'vb:paintbrush' },
  { word: 'Paint Roller', category: 'Home & Food', hint: 'Covers wide room walls rapidly.', icon: 'vb:paint_roller' },
  { word: 'Nail & Bolt', category: 'Home & Food', hint: 'Metal fasteners holding timber or frames.', icon: 'vb:nail_bolt' },
  { word: 'Watering Can', category: 'Weather & Earth', hint: 'Pours gentle water over potted plants.', icon: 'vb:watering_can' },
  { word: 'Ax', category: 'Home & Food', uk: 'Axe (UK)', hint: 'Splits timber logs with a sharp blade.', icon: 'vb:ax' },
];

/** Everyday Words & Phrases across 8 high-frequency scenarios (from 1,500 Words & Phrases). */
export const EVERYDAY_PHRASES: PhraseCard[] = [
  {
    id: 'p1',
    scenario: 'Cafe',
    casual: 'Can I get an iced latte and a croissant, please?',
    polite: 'Could I have an iced latte and a croissant, please?',
    note: 'Natural counter order in cafes.',
    icon: 'food:coffee',
  },
  {
    id: 'p2',
    scenario: 'Cafe',
    casual: 'Keep the change!',
    polite: 'Could we have the bill when you have a moment?',
    note: 'US: check · UK: bill.',
    icon: 'town:cafe',
  },
  {
    id: 'p3',
    scenario: 'Travel',
    casual: 'Which gate does the London flight leave from?',
    polite: 'Excuse me, could you tell me where baggage claim is?',
    note: 'Essential airport check-in phrasing.',
    icon: 'town:airport',
  },
  {
    id: 'p4',
    scenario: 'Shopping',
    casual: 'Does this jacket come in a medium?',
    polite: 'Do you have these sneakers in a smaller size?',
    note: 'Use "Does it come in..." for size/color.',
    icon: 'cloth:jacket',
  },
  {
    id: 'p5',
    scenario: 'Clinic',
    casual: "I've had a sore throat since Tuesday.",
    polite: 'My head hurts and I have a mild fever.',
    note: 'Combine duration ("since") with symptoms.',
    icon: 'atlas:headache',
  },
  {
    id: 'p6',
    scenario: 'Directions',
    casual: 'Go straight past the bank and turn left.',
    polite: 'Excuse me, is there a pharmacy within walking distance?',
    note: 'Clear landmarks help listeners follow.',
    icon: 'atlas:compass',
  },
  {
    id: 'p7',
    scenario: 'Work',
    casual: 'Let me share my screen so you can see the draft.',
    polite: "Could we reschedule Thursday's call to Friday morning?",
    note: 'Polite remote meeting phrases.',
    icon: 'atlas:laptop',
  },
  {
    id: 'p8',
    scenario: 'Opinions',
    casual: 'To be honest, I completely agree with you.',
    polite: "That's a fair point, though I see it slightly differently.",
    note: 'Softening disagreement in conversation.',
    icon: 'subj:english',
  },
  {
    id: 'p9',
    scenario: 'Cafe',
    casual: 'Do you have oat milk for coffee?',
    polite: 'Could I take a blueberry muffin to go, please?',
    note: 'Takeaway (UK) · To go (US).',
    icon: 'food:cake',
  },
  {
    id: 'p10',
    scenario: 'Travel',
    casual: 'Where can I catch a taxi downtown?',
    polite: 'Could you check if my window seat is confirmed?',
    note: 'Clear travel counter request.',
    icon: 'town:train',
  },
  {
    id: 'p11',
    scenario: 'Shopping',
    casual: 'Is this leather bag on sale today?',
    polite: 'Excuse me, could I return this if it doesn\'t fit?',
    note: 'Keep your receipt when returning items.',
    icon: 'cloth:purse',
  },
  {
    id: 'p12',
    scenario: 'Clinic',
    casual: 'My knee started hurting after running.',
    polite: 'Should I take these pills before or after dinner?',
    note: 'Follow prescription instructions clearly.',
    icon: 'vb:pill',
  },
  {
    id: 'p13',
    scenario: 'Directions',
    casual: 'It\'s right across from the post office.',
    polite: 'Is it faster to walk or take the subway from here?',
    note: 'Compare travel modes clearly.',
    icon: 'town:post',
  },
  {
    id: 'p14',
    scenario: 'Work',
    casual: 'Let\'s touch base after the presentation.',
    polite: 'Could you add our Q4 numbers to the meeting agenda?',
    note: 'From Vocabulary Builder Unit 40 & 41!',
    icon: 'obj:notebook',
  },
  {
    id: 'p15',
    scenario: 'Weekend',
    casual: 'Do you feel like going hiking on Saturday?',
    polite: 'Would you like to grab lunch at the waterfront cafe?',
    note: 'Friendly weekend invitation.',
    icon: 'hobby:hike',
  },
  {
    id: 'p16',
    scenario: 'Weekend',
    casual: 'I\'m just going to chill at home tonight.',
    polite: 'That sounds lovely, let\'s plan for Sunday afternoon.',
    note: 'Relaxed vs polite reply.',
    icon: 'hobby:read',
  },
  {
    id: 'p17',
    scenario: 'Opinions',
    casual: 'That makes total sense to me!',
    polite: 'In my view, practicing aloud every day helps most.',
    note: 'Natural conversation filler.',
    icon: 'atlas:lightbulb',
  },
  {
    id: 'p18',
    scenario: 'Travel',
    casual: 'Sorry, my flight was delayed an hour.',
    polite: 'Do we need a passport for the ferry crossing?',
    note: 'Travel delays & border checks.',
    icon: 'atlas:ship',
  },
  {
    id: 'p19',
    scenario: 'Work',
    casual: 'Let\'s wrap up and list our next action points.',
    polite: 'To sum up, everyone reached a consensus on design.',
    note: 'High-impact meeting close phrases.',
    icon: 'vb:printer',
  },
  {
    id: 'p20',
    scenario: 'Shopping',
    casual: 'Can I pay by contactless card here?',
    polite: 'Would you mind gift-wrapping this wooden box?',
    note: 'Checkout payment & packaging.',
    icon: 'mat:wood',
  },
  {
    id: 'p21',
    scenario: 'Directions',
    casual: 'Go straight past the bank and take the second right.',
    polite: 'Excuse me, is there a footpath to the station?',
    note: 'DK Unit 46: Footpath (UK) / Sidewalk (US).',
    icon: 'atlas:compass',
  },
  {
    id: 'p22',
    scenario: 'Directions',
    casual: 'Turn left right after the town hall.',
    polite: 'Could you show me on this map where the bridge is?',
    note: 'Asking & confirming landmarks on foot.',
    icon: 'town:bank',
  },
  {
    id: 'p23',
    scenario: 'Travel',
    casual: 'Has our gate changed on the departures board?',
    polite: 'Could you tell me which platform the express train leaves from?',
    note: 'US: track · UK: platform.',
    icon: 'obj:passport',
  },
  {
    id: 'p24',
    scenario: 'Travel',
    casual: 'Can I leave my suitcase at reception before check-in?',
    polite: 'I would like to extend my hotel stay by one night.',
    note: 'DK Unit 47 Travel & accommodation.',
    icon: 'home:house',
  },
  {
    id: 'p25',
    scenario: 'Work',
    casual: "I'm snowed under right now—can I call you back at three?",
    polite: 'Could we schedule a quick progress catch-up before lunch?',
    note: 'DK Unit 39.5: snowed under = overloaded with work.',
    icon: 'obj:watch',
  },
  {
    id: 'p26',
    scenario: 'Work',
    casual: 'Can you give me a ballpark figure by five?',
    polite: 'In a nutshell, our product launch timeline stays firm.',
    note: 'DK Unit 41: Business idioms in action.',
    icon: 'obj:tablet',
  },
  {
    id: 'p27',
    scenario: 'Cafe',
    casual: 'Table for two by the window, please?',
    polite: 'Could we see the dessert menu as well, please?',
    note: 'Booking & polite restaurant follow-up.',
    icon: 'food:fish',
  },
  {
    id: 'p28',
    scenario: 'Shopping',
    casual: "I'm just looking around for now, thanks.",
    polite: 'Do you offer free exchanges within thirty days?',
    note: 'Natural retail browsing & return rules.',
    icon: 'cloth:coat',
  },
  {
    id: 'p29',
    scenario: 'Clinic',
    casual: 'Do I need to book a follow-up check next week?',
    polite: 'Could you confirm the daily dose for these tablets?',
    note: 'Clear clinic & pharmacy safety questions.',
    icon: 'vb:pill',
  },
  {
    id: 'p30',
    scenario: 'Opinions',
    casual: "Fair enough—let's go with Plan B then.",
    polite: "I couldn't agree more with your summary.",
    note: 'Natural agreement & decision wrap-up.',
    icon: 'hobby:read',
  },
];

export const WORK_IDIOM_DRILLS: {
  icon: WordIconRef;
  visual: IdiomVisualKind;
  idiom: string;
  wrong: string;
  opts: [string, string];
  ans: string;
  note: string;
}[] = [
  { icon: 'obj:book', visual: 'book', idiom: 'do it by the book', wrong: 'do everything by the instructions', opts: ['by the book', 'by the cover'], ans: 'by the book', note: 'Follow rules strictly.' },
  { icon: 'obj:notebook', visual: 'page', idiom: 'on the same page', wrong: 'on the same chapter', opts: ['on the same page', 'on the same book'], ans: 'on the same page', note: 'Everyone agrees (Unit 41).' },
  { icon: 'sport:soccer', visual: 'goalposts', idiom: 'move the goalposts', wrong: 'moving the net', opts: ['move the goalposts', 'move the field'], ans: 'move the goalposts', note: 'Change agreed targets.' },
  { icon: 'vb:printer', visual: 'red_tape', idiom: 'red tape', wrong: 'red papers', opts: ['red tape', 'blue tape'], ans: 'red tape', note: 'Slow paperwork or official rules.' },
  { icon: 'obj:watch', visual: 'clock', idiom: 'against the clock', wrong: 'working against the watch', opts: ['against the clock', 'against the watch'], ans: 'against the clock', note: 'Working under tight time pressure (Unit 08).' },
  { icon: 'home:house', visual: 'fence', idiom: 'on the fence', wrong: 'sitting on the wall', opts: ['on the fence', 'on the wall'], ans: 'on the fence', note: 'Unwilling to decide between sides (Unit 08).' },
  { icon: 'atlas:lightbulb', visual: 'box', idiom: 'think outside the box', wrong: 'think outside the carton', opts: ['outside the box', 'outside the room'], ans: 'outside the box', note: 'Solve problems creatively (Unit 41).' },
  { icon: 'sport:tennis', visual: 'court', idiom: 'ball is in your court', wrong: 'ball is in your pitch', opts: ['in your court', 'in your pitch'], ans: 'in your court', note: 'Now it is your turn to act (Unit 41).' },
  { icon: 'atlas:cloud', visual: 'snow', idiom: 'snowed under', wrong: 'rained under with tasks', opts: ['snowed under', 'rained under'], ans: 'snowed under', note: 'Overwhelmed with work (Unit 39.5).' },
  { icon: 'hobby:hike', visual: 'mile', idiom: 'go the extra mile', wrong: 'goes the extra inch', opts: ['the extra mile', 'the extra inch'], ans: 'the extra mile', note: 'Make extra effort beyond expected (Unit 39.5).' },
];

/** Visual Grammar Blueprints from GRAMMAR GUIDE.pdf progression. */
export const GRAMMAR_BLUEPRINTS: GrammarBlueprint[] = [
  {
    id: 'g1',
    title: 'Present Continuous (Now)',
    level: 'L2',
    blocks: [
      { label: 'Subject', bg: '#0F766E' },
      { label: 'am / is / are', bg: '#0369A1' },
      { label: 'verb + -ing', bg: '#6D28D9' },
    ],
    example: 'She is wearing a bright yellow coat today.',
    tip: 'Used for actions happening right now or temporary situations.',
    q: 'Look! It ___ outside.',
    opts: ['rains', 'is raining'],
    ans: 'is raining',
  },
  {
    id: 'g2',
    title: 'Comparatives (-er / more)',
    level: 'L2',
    blocks: [
      { label: 'Short: + -er', bg: '#C2410C' },
      { label: 'Long: more + adj', bg: '#047857' },
      { label: 'than', bg: '#171714' },
    ],
    example: 'A train is faster and more comfortable than a bus.',
    tip: '1 syllable -> faster; 3+ syllables -> more comfortable.',
    q: 'Mount Everest is ___ than Ben Nevis.',
    opts: ['higher', 'more high'],
    ans: 'higher',
  },
  {
    id: 'g3',
    title: 'Past Simple Questions',
    level: 'L2',
    blocks: [
      { label: 'Did', bg: '#BE123C' },
      { label: 'Subject', bg: '#0F766E' },
      { label: 'Base Verb', bg: '#0369A1' },
    ],
    example: 'Did you visit the science museum yesterday?',
    tip: 'Notice "visit" stays in base form because "Did" already carries the past!',
    q: '___ she buy the blue jacket?',
    opts: ['Did', 'Was'],
    ans: 'Did',
  },
  {
    id: 'g4',
    title: 'Future "Going to" vs "Will"',
    level: 'L2',
    blocks: [
      { label: 'Plan: going to', bg: '#4D7C0F' },
      { label: 'Instant: will', bg: '#6D28D9' },
    ],
    example: "I'm going to fly to Rome on Friday. Wait—I'll grab my coat!",
    tip: 'Planned beforehand -> going to. Decided right now -> will.',
    q: 'Phone rings: "I ___ answer it!"',
    opts: ["'ll", "'m going to"],
    ans: "'ll",
  },
  {
    id: 'g5',
    title: 'First Conditional (Real Future)',
    level: 'L3',
    blocks: [
      { label: 'If + Present', bg: '#0F766E' },
      { label: 'will + Base', bg: '#0369A1' },
    ],
    example: 'If it rains tomorrow, we will visit the art museum.',
    tip: 'Never put "will" inside the "if" clause.',
    q: 'If you study daily, your English ___ improve.',
    opts: ['will', 'would'],
    ans: 'will',
  },
  {
    id: 'g6',
    title: 'Present Perfect (Experience)',
    level: 'L3',
    blocks: [
      { label: 'have / has', bg: '#C2410C' },
      { label: 'Past Participle', bg: '#6D28D9' },
    ],
    example: 'Have you ever traveled by submarine?',
    tip: 'Connects past life experience to now without naming when.',
    q: 'She has ___ to Tokyo three times.',
    opts: ['been', 'went'],
    ans: 'been',
  },
  {
    id: 'g7',
    title: 'Passive Voice Focus',
    level: 'L3',
    blocks: [
      { label: 'be (tense)', bg: '#0369A1' },
      { label: 'Past Participle', bg: '#BE123C' },
      { label: '(by agent)', bg: '#535048' },
    ],
    example: 'These wooden chairs were built by hand in Kyoto.',
    tip: 'Use passive when the object/result matters more than who did it.',
    q: 'English ___ spoken in over 50 countries.',
    opts: ['is', 'are'],
    ans: 'is',
  },
  {
    id: 'g8',
    title: 'Second Conditional & Inversion',
    level: 'L4',
    blocks: [
      { label: 'If + Past', bg: '#6D28D9' },
      { label: 'would + Base', bg: '#BE123C' },
    ],
    example: 'If I spoke five languages fluently, I would work at the UN.',
    tip: 'Used for imaginary or unlikely present/future scenarios.',
    q: 'Rarely ___ we seen such rapid progress.',
    opts: ['have', 'did'],
    ans: 'have',
  },
  {
    id: 'g9',
    title: 'Used to (Past Habits Gone)',
    level: 'L2',
    blocks: [
      { label: 'Subject', bg: '#0F766E' },
      { label: 'used to', bg: '#C2410C' },
      { label: 'Base Verb', bg: '#0369A1' },
    ],
    example: 'I used to play video games every evening, but now I study.',
    tip: 'In negatives use "didn\'t use to" (drop the final -d).',
    q: 'She ___ to live in Madrid.',
    opts: ['used', 'uses'],
    ans: 'used',
  },
  {
    id: 'g10',
    title: 'Modal Deduction (Certainty)',
    level: 'L3',
    blocks: [
      { label: 'must (99%)', bg: '#BE123C' },
      { label: 'might (50%)', bg: '#D97706' },
      { label: 'can\'t (0%)', bg: '#475569' },
    ],
    example: 'That can\'t be Sam at the door—he\'s in Kyoto today!',
    tip: 'Opposite of "must be" for logic is "can\'t be", NOT "mustn\'t be".',
    q: 'He has worked 12 hours; he ___ be exhausted.',
    opts: ['must', 'can\'t'],
    ans: 'must',
  },
  {
    id: 'g11',
    title: 'Relative Clauses (Defining)',
    level: 'L3',
    blocks: [
      { label: 'who (people)', bg: '#047857' },
      { label: 'which / that (things)', bg: '#0369A1' },
      { label: 'where (places)', bg: '#6D28D9' },
    ],
    example: 'This is the bakery where we bought fresh croissants.',
    tip: 'Use "where" for places when the location action happens inside.',
    q: 'The teacher ___ helped me was very kind.',
    opts: ['who', 'which'],
    ans: 'who',
  },
  {
    id: 'g12',
    title: 'Reported Speech Backshift',
    level: 'L3',
    blocks: [
      { label: 'said / told + person', bg: '#0F766E' },
      { label: '1 tense back', bg: '#C2410C' },
    ],
    example: '"I am busy" -> He told me that he was busy.',
    tip: '"Tell" needs a listener ("told me"); "say" never takes "me" directly.',
    q: 'She ___ me she would arrive soon.',
    opts: ['told', 'said'],
    ans: 'told',
  },
  {
    id: 'g13',
    title: 'Third Conditional (Past Regret)',
    level: 'L4',
    blocks: [
      { label: 'If + had + V3', bg: '#6D28D9' },
      { label: 'would have + V3', bg: '#BE123C' },
    ],
    example: 'If we had left earlier, we would have caught the ferry.',
    tip: 'Imagines a different result for a past event that cannot change.',
    q: 'If she had trained harder, she ___ won.',
    opts: ['would have', 'will have'],
    ans: 'would have',
  },
  {
    id: 'g14',
    title: 'Cleft Sentences for Focus',
    level: 'L4',
    blocks: [
      { label: 'What + clause + is/was', bg: '#0F766E' },
      { label: 'Focus Idea', bg: '#171714' },
    ],
    example: 'What makes visual learning fast is seeing context right away.',
    tip: 'U87 Shifting focus: spotlights one key point in essays and talks.',
    q: '___ I appreciated most was her patience.',
    opts: ['What', 'That'],
    ans: 'What',
  },
  {
    id: 'g15',
    title: 'Future Perfect (Finished Before)',
    level: 'L4',
    blocks: [
      { label: 'will have', bg: '#0369A1' },
      { label: 'Past Participle (V3)', bg: '#6D28D9' },
      { label: 'by + time', bg: '#0F766E' },
    ],
    example: 'By Friday evening, we will have finished every level.',
    tip: 'U21 Future perfect describes something completed before a future milestone.',
    q: 'By 9 PM, she ___ landed in Seoul.',
    opts: ['will have', 'is going'],
    ans: 'will have',
  },
  {
    id: 'g16',
    title: 'Wishes & Regrets (Wish + Past)',
    level: 'L3',
    blocks: [
      { label: 'wish', bg: '#BE123C' },
      { label: 'Past Simple (now)', bg: '#6D28D9' },
      { label: 'had + V3 (past)', bg: '#C2410C' },
    ],
    example: 'I wish I spoke Japanese fluently! Yesterday I wished I had brought an umbrella.',
    tip: 'U33 Wishes: step back one tense for unreal present or past regret.',
    q: 'He wishes he ___ more time today.',
    opts: ['had', 'has'],
    ans: 'had',
  },
  {
    id: 'g17',
    title: 'Question Tags (Confirming)',
    level: 'L3',
    blocks: [
      { label: 'Positive sentence', bg: '#0F766E' },
      { label: 'Negative tag?', bg: '#C2410C' },
    ],
    example: "You've visited London before, haven't you?",
    tip: 'U39 Question tags: match the auxiliary verb and flip positive/negative.',
    q: "She isn't late today, ___ she?",
    opts: ['is', 'does'],
    ans: 'is',
  },
  {
    id: 'g18',
    title: 'Separable Phrasal Verbs',
    level: 'L3',
    blocks: [
      { label: 'Verb', bg: '#047857' },
      { label: 'Pronoun (it/them)', bg: '#0369A1' },
      { label: 'Particle (up/off)', bg: '#6D28D9' },
    ],
    example: 'Turn off the light OR Turn it off before sleeping.',
    tip: 'U55 Phrasal verbs: pronouns MUST sit between verb and particle.',
    q: 'The coat was warm, so he put ___ on.',
    opts: ['it', 'on it'],
    ans: 'it',
  },
  {
    id: 'g19',
    title: 'Equal Comparisons (as ... as)',
    level: 'L2',
    blocks: [
      { label: 'as', bg: '#0369A1' },
      { label: 'Base Adjective', bg: '#4D7C0F' },
      { label: 'as', bg: '#0369A1' },
    ],
    example: 'This audio track is just as clear as the studio recording.',
    tip: 'U96 As...as uses the plain base adjective—never add -er inside as...as.',
    q: 'Today is not as ___ as yesterday.',
    opts: ['cold', 'colder'],
    ans: 'cold',
  },
  {
    id: 'g20',
    title: 'Too vs Enough Precision',
    level: 'L2',
    blocks: [
      { label: 'too + adj', bg: '#BE123C' },
      { label: 'adj + enough', bg: '#047857' },
      { label: 'enough + noun', bg: '#0F766E' },
    ],
    example: 'The bag is too heavy, but we are strong enough and have enough time.',
    tip: 'U104 Order rule: enough comes AFTER adjectives ("warm enough") and BEFORE nouns ("enough tea").',
    q: 'Is this coffee ___ to drink now?',
    opts: ['cool enough', 'enough cool'],
    ans: 'cool enough',
  },
];

/** Complete 120-Unit DK Grammar Guide Index mapped directly from GRAMMAR GUIDE.pdf. */
export const GRAMMAR_GUIDE_SECTIONS: GrammarSectionItem[] = [
  {
    range: 'U1 - U16',
    title: 'Present & Past Foundations',
    level: 'A1-A2',
    accent: '#0F766E',
    units: [
      'U1 Present Simple',
      'U4 Present Continuous',
      'U6 Imperatives',
      'U7-9 Past Simple & Questions',
      'U10 Past Continuous',
      'U11-14 Present & Past Perfect',
      'U15 Used to & Would',
    ],
  },
  {
    range: 'U17 - U33',
    title: 'Future, Passive & Conditionals',
    level: 'B1',
    accent: '#0369A1',
    units: [
      'U17-19 Going to, Will & Timetables',
      'U20-21 Future Continuous & Perfect',
      'U24-28 Passive Constructions',
      'U29-31 Zero/1st/2nd/3rd Conditionals',
      'U32 Future Possibilities',
      'U33 Wishes & Regrets',
    ],
  },
  {
    range: 'U34 - U48',
    title: 'Questions & Reported Speech',
    level: 'B1',
    accent: '#C2410C',
    units: [
      'U34-37 Object vs Subject Questions',
      'U38 Indirect Polite Questions',
      'U39 Question Tags',
      'U43-44 Reported Speech Backshift',
      'U47 Reported Questions',
    ],
  },
  {
    range: 'U49 - U62',
    title: 'Verb Patterns, Phrasals & Modals',
    level: 'B1',
    accent: '#6D28D9',
    units: [
      'U49-50 Action vs State Verbs',
      'U51-53 Gerunds, Infinitives & Objects',
      'U55 Separable Phrasal Verbs',
      'U56-60 Ability, Offers & Obligations',
      'U61-62 Deduction (Must / Might / Can\'t)',
    ],
  },
  {
    range: 'U63 - U91',
    title: 'Determiners, Clauses & Advanced Syntax',
    level: 'B2-C1',
    accent: '#BE123C',
    units: [
      'U63-68 Articles, None, Each & Both',
      'U69-76 Countable/Uncountable & Quantity',
      'U77-80 Reflexive & Indefinite Pronouns',
      'U81-84 Relative Clauses & Wh-ever',
      'U87-91 Clefts, Inversion & Ellipsis',
    ],
  },
  {
    range: 'U92 - U120',
    title: 'Modifiers, Linking & Conversation Fluency',
    level: 'B2-C1',
    accent: '#047857',
    units: [
      'U92-97 Gradable Adjectives, As...as & Superlatives',
      'U98-104 Adverbs, So/Such & Too/Enough',
      'U105-109 Place, Time & Dependent Prepositions',
      'U110-115 Conjunctions, Prefixes & Suffixes',
      'U116-120 Sequencing, Hedging & Conversation',
    ],
  },
];
