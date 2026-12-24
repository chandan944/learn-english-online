import type { WordIconRef } from '../components/IllustratedWord';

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
  { code: '27', section: 'Questions', title: 'Asking about the past', focus: 'Where did you go? Who was there?', icon: 'atlas:ship' },
  { code: '28', section: 'Cinema', title: 'Movies & genres', focus: 'Action, comedy, sci-fi & reviews', icon: 'town:cinema' },
  { code: '29', section: 'Giving', title: 'Giving & receiving', focus: 'Direct and indirect object order', icon: 'cloth:purse' },
  { code: '30', section: 'Time', title: 'What are you doing tomorrow?', focus: 'Present continuous for plans', icon: 'town:train' },
  { code: '31', section: 'Future', title: 'Future arrangements', focus: 'Time markers tomorrow / next week', icon: 'town:airport' },
  { code: '32', section: 'Future', title: 'Plans and intentions', focus: '"Going to" for decided plans', icon: 'hobby:travel' },
  { code: '33', section: 'Future', title: 'Predictions with "going to"', focus: 'Evidence-based weather & events', icon: 'atlas:rain' },
  { code: '34', section: 'Future', title: 'Making quick decisions', focus: 'Using "will" on the spot', icon: 'food:coffee' },
  { code: '35', section: 'Future', title: 'Future predictions', focus: 'will / won\'t & probably', icon: 'atlas:rocket' },
  { code: '36', section: 'Advice', title: 'Giving advice', focus: 'should / shouldn\'t', icon: 'atlas:lightbulb' },
  { code: '37', section: 'Health', title: 'Healthy living', focus: 'Exercise, diet & wellness habits', icon: 'hobby:yoga' },
  { code: '38', section: 'Plans', title: 'Making suggestions', focus: 'Why don\'t we...? Let\'s...', icon: 'town:cafe' },
  { code: '39', section: 'Offers', title: 'Making offers', focus: 'Shall I...? Can I help?', icon: 'home:kettle' },
  { code: '40', section: 'Travel', title: 'Around the world', focus: 'Booking hotels & boarding flights', icon: 'town:airport' },
  { code: '41', section: 'People', title: 'Appearance', focus: 'Height, hair & descriptive features', icon: 'obj:glasses' },
  { code: '42', section: 'People', title: 'Personality traits', focus: 'Kind, brave, shy & generous', icon: 'subj:drama' },
  { code: '43', section: 'Rules', title: 'Talking about rules', focus: 'have to / must / don\'t have to', icon: 'town:police' },
  { code: '44', section: 'Possibility', title: 'What might happen', focus: 'might / may for uncertainty', icon: 'atlas:cloud' },
  { code: '45', section: 'Tech', title: 'Technology at home', focus: 'Devices, apps & downloads', icon: 'atlas:laptop' },
  { code: '46', section: 'Work', title: 'Work & careers', focus: 'Interviews & office tasks', icon: 'obj:notebook' },
  { code: '47', section: 'Experience', title: 'Have you ever...?', focus: 'Present perfect life experiences', icon: 'atlas:volcano' },
  { code: '48', section: 'Experience', title: 'Experiences & results', focus: 'Past simple vs present perfect', icon: 'sport:sailing' },
  { code: '49', section: 'Review', title: 'Level 2 Milestones', focus: 'Conversation & fluency recap', icon: 'subj:english' },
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
];
