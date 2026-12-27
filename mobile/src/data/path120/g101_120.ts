import type { GrammarLevelUnit } from './types';

export const UNITS_G101_120: GrammarLevelUnit[] = [
  {
    num: 101,
    code: 'G101',
    chapterId: 'g_prep_discourse',
    cefr: 'B1',
    pdfPages: 'pp. 247–249',
    title: 'Adverbs of time',
    subtitle: 'Just, already, yet, still, and about to in context',
    ruleSummary:
      'Adverbs of time pinpoint exactly when an event happens—whether something finished moments ago ("just"), earlier than expected ("already"), not yet ("yet"), or is ongoing ("still").',
    formulaTiles: [
      { label: 'Positive -> just / already (before V3)', tone: 'aux' },
      { label: 'Question / Negative -> yet (at end)', tone: 'time' },
      { label: 'Ongoing -> still', tone: 'verb' },
    ],
    examples: [
      {
        ok: "We've already packed everything for the move.",
        note: 'Put "just" and "already" between "have/has" and the past participle.',
      },
      {
        ok: "The bread isn't ready—it's still baking in the oven.",
        note: '"still" shows a situation continuing unchanged up to now.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Have they sent out the invitation emails',
        after: '?',
        options: ['yet', 'already not', 'still'],
        answer: 'yet',
        explain: 'End neutral questions asking "up until now" with "yet".',
      },
      {
        kind: 'fix',
        buggy: "I'm sorry—I knocked already over that flower vase!",
        highlight: 'knocked already',
        options: ['just knocked', 'knocked yet', 'yet knocked'],
        answer: 'just knocked',
        explain: 'Immediate past events use "just" directly before the verb.',
      },
      {
        kind: 'order',
        words: ['The', 'match', 'is', 'about', 'to', 'start!'],
        answer: 'The match is about to start!',
        explain: '"be about to + base verb" signals imminent action.',
      },
    ],
    chatPrompt: 'Share one thing you have already done today and one thing you haven\'t done yet.',
  },
  {
    num: 102,
    code: 'G102',
    chapterId: 'g_prep_discourse',
    cefr: 'A1',
    pdfPages: 'pp. 250–251',
    title: 'Adverbs of frequency',
    subtitle: 'Always, usually, regularly, hardly ever, and never',
    ruleSummary:
      'Adverbs of frequency show how often an action occurs. Single-word frequency adverbs sit BEFORE main verbs, AFTER "be", and watch negative rules with "hardly ever / never".',
    formulaTiles: [
      { label: 'Before main verb (usually go)', tone: 'verb' },
      { label: 'After "be" (is always)', tone: 'aux' },
    ],
    examples: [
      {
        ok: 'It hardly ever rains in the Atacama desert.',
        bad: "It doesn't hardly ever rain.",
        note: '"hardly ever" and "never" are already negative, so use positive verbs!',
      },
      {
        ok: 'She is always friendly at the morning desk.',
        note: 'Put frequency adverbs AFTER "am / is / are / was / were".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'My cousins are',
        after: 'late for Sunday brunch.',
        options: ['rarely', 'rarely are', 'ever'],
        answer: 'rarely',
        explain: 'Place "rarely" directly after "be" ("are rarely").',
      },
      {
        kind: 'fix',
        buggy: 'I go usually shopping on Saturday mornings.',
        highlight: 'go usually',
        options: ['usually go', 'am usually go', 'always going'],
        answer: 'usually go',
        explain: 'Single-word adverbs sit BEFORE regular action verbs ("usually go").',
      },
      {
        kind: 'order',
        words: ['Ola', 'visits', 'the', 'museum', 'very', 'often.'],
        answer: 'Ola visits the museum very often.',
        explain: 'Multi-word phrases ("very often", "twice a week") belong at the end.',
      },
    ],
    chatPrompt: 'Describe your weekly rhythm using "always", "regularly", and "hardly ever".',
    linkedSceneCode: '39',
  },
  {
    num: 103,
    code: 'G103',
    chapterId: 'g_prep_discourse',
    cefr: 'B1',
    pdfPages: 'pp. 252–253',
    title: '“So” and “such”',
    subtitle: 'Adding vivid emphasis with or without a noun phrase',
    ruleSummary:
      '"So" and "such" both mean "very / to this high degree," but "so" pairs directly with adjectives/adverbs alone while "such" introduces a noun phrase.',
    formulaTiles: [
      { label: 'so + Adjective / Adverb', tone: 'aux' },
      { label: 'such + (a/an) + Adj + Noun', tone: 'mod' },
    ],
    examples: [
      {
        ok: "It was so windy that we couldn't launch the kite.",
        note: 'No noun after "windy" -> use "so".',
      },
      {
        ok: 'The bride wore such a stylish dress for the ceremony.',
        bad: 'so a stylish dress',
        note: 'Notice word order: "such a + adjective + singular noun" (never "so a...").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'That documentary was',
        after: 'moving story that everyone applauded.',
        options: ['such a', 'so a', 'such'],
        answer: 'such a',
        explain: 'Singular countable noun "story" takes "such a + adj + noun".',
      },
      {
        kind: 'fix',
        buggy: 'You paint such beautifully—how long have you practiced?',
        highlight: 'such',
        options: ['so', 'very such', 'such a'],
        answer: 'so',
        explain: 'Modify an adverb ("beautifully") alone with "so".',
      },
      {
        kind: 'order',
        words: ['We', 'had', 'such', 'good', 'weather', 'today!'],
        answer: 'We had such good weather today!',
        explain: 'Uncountable "weather" drops "a" ("such good weather").',
      },
    ],
    chatPrompt: 'Compliment a favorite book or cafe using both "so + adj" and "such a + adj + noun"!',
  },
  {
    num: 104,
    code: 'G104',
    chapterId: 'g_prep_discourse',
    cefr: 'B1',
    pdfPages: 'pp. 254–255',
    title: '“Enough” and “too”',
    subtitle: 'Word position differences before nouns vs. after adjectives',
    ruleSummary:
      '"Enough" shows the right sufficient amount; "too" shows an excessive problem. Crucially, "too" goes BEFORE adjectives/adverbs, while "enough" goes AFTER adjectives/adverbs and BEFORE nouns.',
    formulaTiles: [
      { label: 'too + Adj + (to V)', tone: 'aux' },
      { label: 'Adj + enough / enough + Noun', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'Bob was too tired to concentrate on the recipe.',
        note: '"too" expresses a negative problem ("so tired that he couldn\'t concentrate").',
      },
      {
        ok: 'Do we have enough flour—and is the oven warm enough?',
        bad: 'warm enough? -> YES! / enough warm? -> NO!',
        note: 'Put "enough" AFTER adjectives ("warm enough") and BEFORE nouns ("enough flour").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Is your backpack light',
        after: 'to carry up the trail?',
        options: ['enough', 'too', 'very enough'],
        answer: 'enough',
        explain: 'Adjective first + "enough" right after ("light enough").',
      },
      {
        kind: 'fix',
        buggy: "Do you think we've saved money enough for the ferry tickets?",
        highlight: 'money enough',
        options: ['enough money', 'too money', 'enoughs money'],
        answer: 'enough money',
        explain: 'When modifying a noun ("money"), "enough" goes BEFORE the noun.',
      },
      {
        kind: 'order',
        words: ["It's", 'too', 'cold', 'to', 'swim', 'outside.'],
        answer: "It's too cold to swim outside.",
        explain: 'Pattern: "too + adjective + to-infinitive".',
      },
    ],
    chatPrompt: 'Mention something that is "too difficult/noisy" and something you have "enough" of.',
  },
  {
    num: 105,
    code: 'G105',
    chapterId: 'g_prep_discourse',
    cefr: 'A1',
    pdfPages: 'pp. 256–257',
    title: 'Prepositions',
    subtitle: 'Connecting places, times, and reasons clearly',
    ruleSummary:
      'Prepositions are linking words placed before nouns or pronouns to express location, timing, direction, or logical connections.',
    formulaTiles: [
      { label: 'Preposition (by / on / before / at)', tone: 'aux' },
      { label: '+ Noun / -ing gerund', tone: 'obj' },
    ],
    examples: [
      {
        ok: 'There is a cozy pastry cafe right by the stone bridge.',
        note: '"by" shows close beside/next to proximity.',
      },
      {
        ok: 'Mia felt calm before walking into the interview room.',
        note: 'Follow prepositions with nouns or -ing verbs, never conjugated past verbs.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The team design review is',
        after: 'Monday morning at ten.',
        options: ['on', 'at', 'in'],
        answer: 'on',
        explain: 'Days and named morning/evening parts use "on" ("on Monday morning").',
      },
      {
        kind: 'choice',
        prompt: 'Which uses a preposition naturally before a verb action?',
        options: [
          'Always stretch gently before running outdoors.',
          'Always stretch before to run outdoors.',
          'Always stretch before ran outdoors.',
        ],
        answer: 'Always stretch gently before running outdoors.',
        explain: 'Pair prepositions like "before/after" with -ing gerunds.',
      },
      {
        kind: 'order',
        words: ["There's", 'a', 'bakery', 'by', 'the', 'station.'],
        answer: "There's a bakery by the station.",
        explain: '"by the station" = right next to the station.',
      },
    ],
    chatPrompt: 'Describe where a favorite cafe or shop sits using "by", "opposite", or "near".',
  },
  {
    num: 106,
    code: 'G106',
    chapterId: 'g_prep_discourse',
    cefr: 'A2',
    pdfPages: 'pp. 258–259',
    title: 'Prepositions of place',
    subtitle: 'Distinguishing in (enclosed), on (surface), and at (point)',
    ruleSummary:
      'Prepositions of place describe physical position: "in" for enclosed areas/cities/countries, "on" for flat surfaces/floors/streets, and "at" for exact meeting points or events.',
    formulaTiles: [
      { label: 'in = space/country/room', tone: 'subj' },
      { label: 'on = surface/wall/floor', tone: 'mod' },
      { label: 'at = exact point/airport/door', tone: 'time' },
    ],
    examples: [
      {
        ok: 'Dinner is on the wooden dining table.',
        note: 'Objects resting on a surface use "on".',
      },
      {
        ok: 'Julian lives in Chicago, and I met him at the airport gate.',
        note: 'Cities use "in"; exact transit hubs/events ("at the party", "at the station") use "at".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Wait for me',
        after: 'the main entrance outside.',
        options: ['at', 'in', 'into'],
        answer: 'at',
        explain: 'Specific meeting coordinates ("the entrance", "the bus stop") take "at".',
      },
      {
        kind: 'fix',
        buggy: 'They spent last summer at Greece enjoying island beaches.',
        highlight: 'at',
        options: ['in', 'on', 'by'],
        answer: 'in',
        explain: 'Countries and cities take "in" ("in Greece").',
      },
      {
        kind: 'order',
        words: ['Your', 'passport', 'is', 'on', 'the', 'shelf.'],
        answer: 'Your passport is on the shelf.',
        explain: 'Flat surface -> "on the shelf".',
      },
    ],
    chatPrompt: 'Tell someone where you are right now using "in", "on", and "at" accurately!',
  },
  {
    num: 107,
    code: 'G107',
    chapterId: 'g_prep_discourse',
    cefr: 'A2',
    pdfPages: 'pp. 260–262',
    title: 'Prepositions of time',
    subtitle: 'At (clock times), On (days), In (months/seasons), Since/For/During',
    ruleSummary:
      'English maps time cleanly: "at" for exact clock times/night, "on" for days/dates, "in" for months/years/seasons/parts of day, "for" for durations, and "since" for start points.',
    formulaTiles: [
      { label: 'at 7am / noon / night', tone: 'time' },
      { label: 'on Friday / May 3rd', tone: 'subj' },
      { label: 'in July / the morning / 2 hours', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'During the week I wake up at 7am.',
        note: 'Contrast "During + noun" ("during the movie") vs. "For + length" ("for two hours").',
      },
      {
        ok: "We'd better hurry—our flight boards in thirty minutes!",
        note: '"in + duration" means "from now until that future moment".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Jan loves reading',
        after: 'the evening before going to sleep.',
        options: ['in', 'on', 'at'],
        answer: 'in',
        explain: 'Parts of the day take "in" ("in the evening"), EXCEPT "at night".',
      },
      {
        kind: 'fix',
        buggy: 'She has been studying piano since four years.',
        highlight: 'since',
        options: ['for', 'during', 'from'],
        answer: 'for',
        explain: 'Periods of length ("four years") require "for"; "since" takes a start point ("since 2022").',
      },
      {
        kind: 'order',
        words: ['The', 'workshop', 'starts', 'on', 'Friday', 'morning.'],
        answer: 'The workshop starts on Friday morning.',
        explain: 'Whenever a day name is included, use "on".',
      },
    ],
    chatPrompt: 'Share your favorite morning time, day of the week, and season using at/on/in.',
  },
  {
    num: 108,
    code: 'G108',
    chapterId: 'g_prep_discourse',
    cefr: 'B1',
    pdfPages: 'pp. 263–264',
    title: 'Other prepositions',
    subtitle: 'Means (by train), accompaniment (with), topic (about), and exception',
    ruleSummary:
      'Beyond place and time, prepositions show travel mode ("by train"), tools/company ("with"), topics ("about"), absence ("without"), and comparisons ("like / as").',
    formulaTiles: [
      { label: 'by (car / bus / hand)', tone: 'aux' },
      { label: 'with / without', tone: 'subj' },
      { label: 'about / for', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'I read a lot when I travel by train.',
        bad: 'by the train / in foot',
        note: 'Drop articles inside "by + transport" ("by bus", "by bike"), and say "on foot" for walking.',
      },
      {
        ok: 'My aunt wrote a memoir about the coastal town where she grew up.',
        note: '"about" introduces a subject or theme.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'She left home quickly',
        after: 'taking her keys.',
        options: ['without', 'by not', 'for no'],
        answer: 'without',
        explain: '"without + -ing" expresses "not having / not doing something".',
      },
      {
        kind: 'choice',
        prompt: 'How do you politely say you walked to work?',
        options: [
          'I went to the studio on foot.',
          'I went to the studio by foot.',
          'I went by the walking.',
        ],
        answer: 'I went to the studio on foot.',
        explain: 'Always pair walking with "on foot" (not "by foot").',
      },
      {
        kind: 'order',
        words: ['We', 'walked', 'with', 'our', 'dogs', 'today.'],
        answer: 'We walked with our dogs today.',
        explain: '"with" marks accompaniment clearly.',
      },
    ],
    chatPrompt: 'Describe how you commute and who/what travels with you using "by / on / with".',
  },
  {
    num: 109,
    code: 'G109',
    chapterId: 'g_prep_discourse',
    cefr: 'B2',
    pdfPages: 'pp. 265–267',
    title: 'Dependent prepositions',
    subtitle: 'Verbs, adjectives, and nouns with fixed prepositions',
    ruleSummary:
      'Many verbs, adjectives, and nouns lock permanently onto a specific dependent preposition (e.g., "interested in", "count on", "increase in", "proud of").',
    formulaTiles: [
      { label: 'Adj/Verb/Noun', tone: 'subj' },
      { label: '+ Fixed Preposition (on / in / of / to)', tone: 'aux' },
    ],
    examples: [
      {
        ok: 'There has been a sharp increase in solar panel installations.',
        note: 'Nouns of change (increase in, rise in, demand for, solution to) pair tightly.',
      },
      {
        ok: 'You can always count on Dave to tidy up.',
        bad: 'You can count in Dave.',
        note: 'Learn "count on", "rely on", "apologize for", and "good at" as single memory chunks.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'My sister is really interested',
        after: 'botanical illustration.',
        options: ['in', 'about', 'for'],
        answer: 'in',
        explain: 'Fixed collocation: "interested in".',
      },
      {
        kind: 'fix',
        buggy: 'Thank you for caring! I know I am good in baking.',
        highlight: 'in',
        options: ['at', 'on', 'with'],
        answer: 'at',
        explain: 'Skill level pairs with "at" ("good at", "great at", "bad at").',
      },
      {
        kind: 'order',
        words: ['We', 'are', 'proud', 'of', 'your', 'progress.'],
        answer: 'We are proud of your progress.',
        explain: '"proud" always pairs with dependent preposition "of".',
      },
    ],
    chatPrompt: 'Write three true sentences using "interested in", "good at", and "proud of".',
  },
  {
    num: 110,
    code: 'G110',
    chapterId: 'g_prep_discourse',
    cefr: 'A2',
    pdfPages: 'pp. 268–269',
    title: 'Coordinating conjunctions',
    subtitle: 'Linking equal clauses smoothly with and, but, or, so, yet',
    ruleSummary:
      'Coordinating conjunctions (FANBOYS: for, and, nor, but, or, yet, so) join words, phrases, or full clauses of equal grammatical weight.',
    formulaTiles: [
      { label: 'Clause A,', tone: 'subj' },
      { label: 'and / but / or / so', tone: 'aux' },
      { label: 'Clause B', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Pete is great with customers, but he gets shy on stage.',
        note: 'Put a comma before the conjunction when joining two complete sentences.',
      },
      {
        ok: 'Would you like green tea or sparkling water?',
        note: 'Offer clean alternatives with "or".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The mountain path was snowy,',
        after: 'we packed warmer gloves.',
        options: ['so', 'but', 'nor'],
        answer: 'so',
        explain: '"so" introduces a clear logical result.',
      },
      {
        kind: 'choice',
        prompt: 'Which joins two contrasting truths cleanly?',
        options: [
          'The cafe was small, yet the pastries were unforgettable.',
          'The cafe was small, so pastries unforgettable.',
          'But the cafe was small, pastries good.',
        ],
        answer: 'The cafe was small, yet the pastries were unforgettable.',
        explain: '"yet" highlights an unexpected positive contrast.',
      },
      {
        kind: 'order',
        words: ["There's", 'a', 'bakery', 'and', 'a', 'bookstore.'],
        answer: "There's a bakery and a bookstore.",
        explain: '"and" joins two equal nouns cleanly without a comma.',
      },
    ],
    chatPrompt: 'Link two weekend options using "and", "but", "or", or "so".',
    linkedSceneCode: '24',
  },
  {
    num: 111,
    code: 'G111',
    chapterId: 'g_prep_discourse',
    cefr: 'B1',
    pdfPages: 'pp. 270–271',
    title: 'Subordinating conjunctions',
    subtitle: 'Because, although, when, while, as soon as linking main + sub clauses',
    ruleSummary:
      'Subordinating conjunctions (because, although, while, since, until, as soon as) attach a dependent reason, time, or contrast clause to a main sentence.',
    formulaTiles: [
      { label: 'Main clause', tone: 'subj' },
      { label: '+ because / although / as soon as +', tone: 'aux' },
      { label: 'Dependent clause', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'The children ran outdoors as soon as the rain stopped.',
        note: 'With future time clauses ("as soon as", "until"), use PRESENT simple—never "will"!',
      },
      {
        ok: 'Although the hike was steep, the valley view was worth it.',
        bad: 'Although the hike was steep, but the view was worth it.',
        note: 'Never write both "Although" AND "but" in the same sentence!',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Text me',
        after: 'your plane lands safely in Vienna.',
        options: ['as soon as', 'as soon will', 'although that'],
        answer: 'as soon as',
        explain: 'Follow "as soon as" with present simple ("lands"), never "will".',
      },
      {
        kind: 'fix',
        buggy: 'Although the map looked confusing, but we found the library easily.',
        highlight: 'but',
        options: ['we found', 'so we found', 'yet we found'],
        answer: 'we found',
        explain: 'Use EITHER "Although ..., ..." OR "..., but ..." — never both together.',
      },
      {
        kind: 'order',
        words: ['We', 'bought', 'binoculars', 'because', 'she', 'loves', 'birds.'],
        answer: 'We bought binoculars because she loves birds.',
        explain: 'Clean cause-effect subordinator.',
      },
    ],
    chatPrompt: 'Send a reason using "because" and a time plan using "as soon as...".',
    linkedSceneCode: '26',
  },
  {
    num: 112,
    code: 'G112',
    chapterId: 'g_prep_discourse',
    cefr: 'B2',
    pdfPages: 'pp. 272–273',
    title: 'More linking words',
    subtitle: 'Whereas, in addition, therefore, despite, and in contrast',
    ruleSummary:
      'Advanced linking words and prepositional linkers ("whereas", "despite", "in spite of", "therefore", "furthermore") add crisp academic and workplace precision.',
    formulaTiles: [
      { label: 'Despite / In spite of + Noun / -ing', tone: 'mod' },
      { label: 'Sentence. Therefore / Whereas + Clause', tone: 'aux' },
    ],
    examples: [
      {
        ok: 'Andy is very tall, whereas his brother is quite short.',
        note: '"whereas" sharply contrasts two balanced facts inside one sentence.',
      },
      {
        ok: 'Despite the heavy fog, the ferry sailed on schedule.',
        bad: 'Despite it was foggy, the ferry sailed.',
        note: 'Follow "Despite / In spite of" with a NOUN or -ing (not a full "it was..." clause unless you write "Despite the fact that...").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: '',
        after: 'missing the early bus, Marco arrived ahead of time.',
        options: ['Despite', 'Although', 'Whereas'],
        answer: 'Despite',
        explain: '-ing phrase ("missing the early bus") fits preposition "Despite".',
      },
      {
        kind: 'choice',
        prompt: 'Which compares two seasons cleanly?',
        options: [
          'Summers are dry here, whereas winters bring coastal rain.',
          'Summers are dry, despite winters bring rain.',
          'In addition winters bring rain, summers dry.',
        ],
        answer: 'Summers are dry here, whereas winters bring coastal rain.',
        explain: '"whereas" cleanly links two contrasting clauses.',
      },
      {
        kind: 'order',
        words: ['Bill', 'loves', 'jazz,', 'just', 'like', 'me.'],
        answer: 'Bill loves jazz, just like me.',
        explain: '"just like + noun/pronoun" draws clear similarity.',
      },
    ],
    chatPrompt: 'Contrast your morning routine with a friend\'s using "whereas" or "despite".',
  },
  {
    num: 113,
    code: 'G113',
    chapterId: 'g_prep_discourse',
    cefr: 'B2',
    pdfPages: 'pp. 274–275',
    title: 'Linking words review',
    subtitle: 'Avoiding double linkers and matching punctuation',
    ruleSummary:
      'Coordinating conjunctions stay inside the middle of a sentence; subordinating clauses move freely between front and back; sentence adverbs (however, therefore) start new thoughts smoothly.',
    formulaTiles: [
      { label: 'Mid-link: and / but / because', tone: 'subj' },
      { label: 'Sentence transition: However, / Therefore,', tone: 'aux' },
    ],
    examples: [
      {
        ok: 'We checked the map carefully; however, the street sign was missing.',
        note: 'Put a period or semicolon before "however", followed by a comma.',
      },
      {
        ok: 'Unless the weather clears, the telescope night will be postponed.',
        note: 'Add a comma right after a front subordinate clause.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The exhibit ends Friday;',
        after: ', we should book evening passes today.',
        options: ['therefore', 'because', 'despite'],
        answer: 'therefore',
        explain: 'Semicolon + "therefore," transitions smoothly to a conclusion.',
      },
      {
        kind: 'choice',
        prompt: 'Which is punctuated and linked cleanly?',
        options: [
          'Although it poured all morning, the gardens looked greener.',
          'However it poured all morning, the gardens looked green.',
          'Despite it poured, the gardens looked greener.',
        ],
        answer: 'Although it poured all morning, the gardens looked greener.',
        explain: 'Use "Although" + clause + comma + main clause.',
      },
      {
        kind: 'order',
        words: ['First', 'plan,', 'then', 'build', 'step', 'slowly.'],
        answer: 'First plan, then build step slowly.',
        explain: 'Clean sequential linking.',
      },
    ],
    chatPrompt: 'Write a 2-sentence mini opinion connecting two ideas with "Although..." and "Therefore,". ',
  },
  {
    num: 114,
    code: 'G114',
    chapterId: 'g_prep_discourse',
    cefr: 'B1',
    pdfPages: 'pp. 276–277',
    title: 'Prefixes',
    subtitle: 'Decoding un-, dis-, im-, re-, co-, and non- on sight',
    ruleSummary:
      'Prefixes attach to the front of root words to flip meaning into opposites (un-, dis-, in-/im-/ir-) or add nuances like "again" (re-) or "together" (co-).',
    formulaTiles: [
      { label: 'un- / dis- / im- (not)', tone: 'mod' },
      { label: 're- (again) / co- (together) + Root word', tone: 'subj' },
    ],
    examples: [
      {
        ok: 'I had fun meeting new coworkers at the autumn retreat.',
        note: '"co-" adds the sense of sharing or working together ("cooperate", "coworker").',
      },
      {
        ok: 'impossible (m/p) | irresponsible (r) | illegal (l) | dishonest',
        note: 'Root letters steer spelling: in- shifts to im- before p/m, il- before l, ir- before r!',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'My essay draft has three typos—I need to',
        after: 'the last paragraph.',
        options: ['rewrite', 'diswrite', 'unwrite'],
        answer: 'rewrite',
        explain: 'Prefix "re-" adds the meaning "do again".',
      },
      {
        kind: 'fix',
        buggy: 'She prefers un-fiction biographies rather than novels.',
        highlight: 'un-fiction',
        options: ['nonfiction', 'imfiction', 'disfiction'],
        answer: 'nonfiction',
        explain: 'Use "non-" for "not of that category" ("nonfiction", "nonstop").',
      },
      {
        kind: 'order',
        words: ['That', 'puzzle', 'is', 'not', 'impossible', 'today.'],
        answer: 'That puzzle is not impossible today.',
        explain: '"im-" attaches cleanly before root "possible".',
      },
    ],
    chatPrompt: 'Pick 3 prefixes (un-, re-, co-, im-) and drop 3 brand-new words in chat!',
  },
  {
    num: 115,
    code: 'G115',
    chapterId: 'g_prep_discourse',
    cefr: 'B1',
    pdfPages: 'pp. 278–279',
    title: 'Suffixes',
    subtitle: 'Building nouns, adjectives, and meanings (-ful, -less, -tion, -ness)',
    ruleSummary:
      'Suffixes attach to the ends of root words, often transforming their part of speech—turning verbs into nouns (-ment, -tion) or nouns into adjectives (-ful, -less, -en).',
    formulaTiles: [
      { label: 'Root word', tone: 'subj' },
      { label: '+ -ful / -less / -ness / -able / -tion', tone: 'mod' },
    ],
    examples: [
      {
        ok: "Karl's puppy looks loud, but she is actually completely harmless.",
        note: 'Contrast "-ful" ("full of" -> helpful, colorful) with "-less" ("without" -> harmless, spotless).',
      },
      {
        ok: 'This sturdy wooden box is really useful for organizing letters.',
        note: '"-en" often means made of ("wooden", "golden"); "-tion / -ment" creates nouns ("creation", "enjoyment").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The mountain air felt',
        after: 'and refreshing after days indoors.',
        options: ['peaceful', 'peaceness', 'peacely'],
        answer: 'peaceful',
        explain: 'Noun "peace" + adjective suffix "-ful" -> "peaceful".',
      },
      {
        kind: 'choice',
        prompt: 'Which suffix turns adjective "kind" into a noun?',
        options: ['kindness', 'kindful', 'kindless'],
        answer: 'kindness',
        explain: '"-ness" creates abstract quality nouns ("kindness", "happiness").',
      },
      {
        kind: 'order',
        words: ['Thank', 'you', 'for', 'your', 'kindness', 'today.'],
        answer: 'Thank you for your kindness today.',
        explain: 'Noun suffix "-ness" completes the possessive.',
      },
    ],
    chatPrompt: 'Pick one root word (like "help" or "care") and share its "-ful" and "-less" adjectives.',
  },
  {
    num: 116,
    code: 'G116',
    chapterId: 'g_prep_discourse',
    cefr: 'B2',
    pdfPages: 'pp. 280–281',
    title: 'Easily confused phrases',
    subtitle: 'Used to vs. be/get used to, make vs. do, have sth done',
    ruleSummary:
      'Several look-alike English phrases follow totally different grammar: "used to + verb" (past habit) vs. "be/get used to + noun/-ing" (accustomed to), and "get sth done" (hired service).',
    formulaTiles: [
      { label: 'used to + V1 (old habit)', tone: 'verb' },
      { label: 'be/get used to + Noun/-ing (familiar)', tone: 'mod' },
    ],
    examples: [
      {
        ok: "It's taking a while to get used to the noisy city after village life.",
        bad: 'getting used to live -> NO! Look for -ing: "getting used to living".',
        note: 'Here "to" is a preposition, so follow it with a noun or -ing!',
      },
      {
        ok: "I'm getting my hair cut across the street this afternoon.",
        note: '"get/have + object + V3" describes arranging someone else to perform a task.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'After moving north, she quickly got used to',
        after: 'earlier in winter.',
        options: ['waking up', 'wake up', 'woke up'],
        answer: 'waking up',
        explain: 'Follow "be/get used to" with a noun or -ing gerund.',
      },
      {
        kind: 'choice',
        prompt: 'Pick the sentence meaning "A barber cut Leo’s hair":',
        options: [
          'Leo had his hair cut before the wedding.',
          'Leo cut himself his hair before wedding.',
          'Leo used to cut his barber.',
        ],
        answer: 'Leo had his hair cut before the wedding.',
        explain: 'Causative "have + object + V3" shows a paid or arranged service.',
      },
      {
        kind: 'order',
        words: ["I'm", 'getting', 'used', 'to', 'cold', 'mornings.'],
        answer: "I'm getting used to cold mornings.",
        explain: '"getting used to" + noun phrase expresses adaptation.',
      },
    ],
    chatPrompt: 'Tell a friend one new habit you are getting used to right now!',
  },
  {
    num: 117,
    code: 'G117',
    chapterId: 'g_prep_discourse',
    cefr: 'B2',
    pdfPages: 'pp. 282–283',
    title: 'Sequencing and organizing',
    subtitle: 'Structuring clear stories & arguments (To begin with, Moreover, Finally)',
    ruleSummary:
      'Discourse markers like "To begin with," "For instance," "Moreover," and "Finally" guide listeners through step-by-step explanations and structured opinions.',
    formulaTiles: [
      { label: 'To begin with / First,', tone: 'subj' },
      { label: 'For instance / Moreover,', tone: 'aux' },
      { label: 'Finally / In summary,', tone: 'time' },
    ],
    examples: [
      {
        ok: 'To begin with, reading aloud builds rhythm. Moreover, it improves memory.',
        note: '"Moreover" adds a fresh reinforcing point neatly.',
      },
      {
        ok: 'Many daily habits—for instance, cooking at home—save both time and money.',
        note: 'Swap repetitive "for example" with crisp "for instance".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: '',
        after: ', let me thank everyone who helped organize the book swap.',
        options: ['To begin with', 'Moreover', 'In conclusion to'],
        answer: 'To begin with',
        explain: '"To begin with," opens an explanation clearly.',
      },
      {
        kind: 'choice',
        prompt: 'Which marker introduces a concrete illustration cleanly?',
        options: [
          'Take cycling, for instance—it boosts mood and saves fuel.',
          'Take cycling, moreover—it is an illustration.',
          'Take cycling, to begin end.',
        ],
        answer: 'Take cycling, for instance—it boosts mood and saves fuel.',
        explain: '"for instance" introduces clear supporting examples.',
      },
      {
        kind: 'order',
        words: ['First,', 'check', 'tickets;', 'next,', 'board', 'calmly.'],
        answer: 'First, check tickets; next, board calmly.',
        explain: 'Step-by-step sequencing markers.',
      },
    ],
    chatPrompt: 'Explain a 3-step morning routine using "First,", "Next,", and "Finally,".',
  },
  {
    num: 118,
    code: 'G118',
    chapterId: 'g_prep_discourse',
    cefr: 'B2',
    pdfPages: 'pp. 284–285',
    title: 'Correcting and changing the subject',
    subtitle: 'Polite disagreement, softening actually, and topic pivots (By the way)',
    ruleSummary:
      'Set conversational phrases help you disagree respectfully ("I\'m afraid I disagree"), correct gently ("actually"), or smoothly switch topics ("By the way", "Speaking of...").',
    formulaTiles: [
      { label: "I'm afraid / Actually,", tone: 'mod' },
      { label: 'Speaking of / By the way,', tone: 'aux' },
    ],
    examples: [
      {
        ok: "I'm afraid I disagree—I think the brighter poster works better.",
        note: '"I\'m afraid..." softens polite disagreement far better than blunt "You\'re wrong".',
      },
      {
        ok: "I didn't think the jacket suited him, actually.",
        note: 'Put "actually" gently at the start or end to contrast expectations politely.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: '',
        after: 'coffee, have you visited that new roastery on Oak Street?',
        options: ['Speaking of', 'I disagree', 'In contrast'],
        answer: 'Speaking of',
        explain: '"Speaking of [topic]" smoothly bridges into a related subject.',
      },
      {
        kind: 'choice',
        prompt: 'Pick the most diplomatic disagreement reply:',
        options: [
          "I see your point, though I'm afraid I look at it slightly differently.",
          'No, I do not agree your idea is bad.',
          'Actually wrong! Stop thinking that.',
        ],
        answer: "I see your point, though I'm afraid I look at it slightly differently.",
        explain: 'Acknowledge first, then soften with "I\'m afraid...".',
      },
      {
        kind: 'order',
        words: ['By', 'the', 'way,', 'did', 'you', 'eat?'],
        answer: 'By the way, did you eat?',
        explain: '"By the way," pivots casually to a new question.',
      },
    ],
    chatPrompt: 'Practice disagreeing warmly with a statement, then pivoting with "By the way...".',
  },
  {
    num: 119,
    code: 'G119',
    chapterId: 'g_prep_discourse',
    cefr: 'C1',
    pdfPages: 'pp. 286–287',
    title: 'Deciding and hedging',
    subtitle: 'Sounding diplomatic, balanced, and cautious in C1 discussions',
    ruleSummary:
      'Hedging words ("It seems that", "It would appear", "generally", "tend to") soften strong claims to sound thoughtful, professional, and diplomatically accurate.',
    formulaTiles: [
      { label: 'It appears / seems that', tone: 'aux' },
      { label: 'tends to / somewhat / On the other hand', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'It would appear that the cat knocked over the flowerpot.',
        note: 'Hedging avoids accusing harshly when reporting probable causes.',
      },
      {
        ok: "I don't usually enjoy abstract sculpture; however, I do appreciate this piece.",
        note: 'Weigh both sides smoothly before stating a conclusion.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Short daily reviews',
        after: 'be more effective than marathon cramming sessions.',
        options: ['tend to', 'must absolutely', 'are always never'],
        answer: 'tend to',
        explain: '"tend to + base verb" states a thoughtful, nuanced general truth.',
      },
      {
        kind: 'choice',
        prompt: 'Which softens a critique politely in an email?',
        options: [
          'It seems the delivery schedule may need a small adjustment.',
          'The delivery schedule is totally broken today.',
          'Deliveries never work right.',
        ],
        answer: 'It seems the delivery schedule may need a small adjustment.',
        explain: '"It seems" + "may" + "small" lowers tension dramatically.',
      },
      {
        kind: 'order',
        words: ['It', 'appears', 'the', 'ferry', 'is', 'delayed.'],
        answer: 'It appears the ferry is delayed.',
        explain: 'Measured reporting hedge with "It appears".',
      },
    ],
    chatPrompt: 'Rewrite a harsh opinion gently using "It seems...", "tend to", or "On the whole".',
    linkedSceneCode: 'L4-03',
  },
  {
    num: 120,
    code: 'G120',
    chapterId: 'g_prep_discourse',
    cefr: 'C1',
    pdfPages: 'pp. 288–289',
    title: 'Making conversation',
    subtitle: 'Natural backchanneling, stalling phrases, and fluent flow',
    ruleSummary:
      'Fluent English uses conversational glue—backchanneling ("You know", "Uh-huh", "I see"), graceful thinking fillers ("Let’s see", "To be honest"), and softeners ("Sort of").',
    formulaTiles: [
      { label: 'Opener: Well / You know,', tone: 'mod' },
      { label: 'Pause-filler: Let’s see / Sort of', tone: 'aux' },
    ],
    examples: [
      {
        ok: "You know, that's actually a brilliant idea—let's try it!",
        note: 'Warm conversational rapport opener.',
      },
      {
        ok: "Let's see... I could probably meet you around four o'clock.",
        note: 'Graceful natural thinking pause instead of awkward silence.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: '"Do you have plans for the weekend?" — "',
        after: ', I promised to visit my aunt on Saturday."',
        options: ['Well', 'Moreover', 'Accordingly'],
        answer: 'Well',
        explain: 'Friendly spoken responses often ease in with "Well," rather than stiff essay linkers.',
      },
      {
        kind: 'choice',
        prompt: 'Which keeps a real conversation moving warmly while you think?',
        options: [
          "Let's see—the museum is usually quieter on Thursday afternoons.",
          'Herewith I calculate Thursday afternoon.',
          'Think wait moment.',
        ],
        answer: "Let's see—the museum is usually quieter on Thursday afternoons.",
        explain: '"Let\'s see..." buys thinking time naturally.',
      },
      {
        kind: 'order',
        words: ['Well,', 'let', 'us', 'give', 'that', 'a', 'try.'],
        answer: 'Well, let us give that a try.',
        explain: 'Natural conversational wrap-up to finish all 120 Grammar Guide units!',
      },
    ],
    chatPrompt: 'Celebrate finishing Level 120! Start a natural chat using "You know," and "Let\'s see...".',
    linkedSceneCode: 'SIM-CAFE',
  },
];
