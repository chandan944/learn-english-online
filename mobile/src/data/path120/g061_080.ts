import type { GrammarLevelUnit } from './types';

export const UNITS_G061_080: GrammarLevelUnit[] = [
  {
    num: 61,
    code: 'G061',
    chapterId: 'g_verbs_modals',
    cefr: 'B2',
    pdfPages: 'pp. 150–151',
    title: 'Making deductions',
    subtitle: 'Must be, can’t be, and must have + V3 certainty clues',
    ruleSummary:
      'Modal verbs express how certain or unlikely a guess is based on evidence. Use "must" for near certainty, "might/could" when unsure, and "can\'t" when something is impossible.',
    formulaTiles: [
      { label: '99% Sure (+): must (have V3)', tone: 'mod' },
      { label: 'Impossible (-): can’t (have V3)', tone: 'aux' },
    ],
    examples: [
      {
        ok: "He can't be the plumber—he's wearing a tailored suit!",
        bad: "He mustn't be the plumber.",
        note: 'Opposite of "must be" for logical deductions is "can\'t be" (never "mustn\'t be").',
      },
      {
        ok: 'Alina drank the whole bottle. She must have been really thirsty.',
        note: 'Logical guess about the past uses "must / can\'t / might + have + V3".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Janet is smiling with her new license—she',
        after: 'her driving test!',
        options: ['must have passed', 'must passed', "can't have passed"],
        answer: 'must have passed',
        explain: 'Strong evidence for a past result takes "must have + V3".',
      },
      {
        kind: 'fix',
        buggy: 'Nobody is answering the bell—they mustn’t be home.',
        highlight: 'mustn’t',
        options: ["can't", 'couldn’t to', 'don’t must'],
        answer: "can't",
        explain: 'For impossible negative deductions ("I am sure they are not home"), use "can\'t".',
      },
      {
        kind: 'order',
        words: ['I', 'might', 'need', 'new', 'reading', 'glasses.'],
        answer: 'I might need new reading glasses.',
        explain: 'Subject + "might" + base verb for an open hypothesis.',
      },
    ],
    chatPrompt: 'Guess why a friend didn\'t reply yet using "They must be..." or "They can\'t be...".',
    linkedSceneCode: 'L3-04',
  },
  {
    num: 62,
    code: 'G062',
    chapterId: 'g_verbs_modals',
    cefr: 'B1',
    pdfPages: 'pp. 152–153',
    title: 'Possibility',
    subtitle: 'Might, may, and could for present & past uncertainty',
    ruleSummary:
      'Modal verbs such as "might," "may," and "could" express uncertain possibilities in the present, future, or past.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'might / may / could', tone: 'mod' },
      { label: 'Verb / have + V3', tone: 'verb' },
    ],
    examples: [
      {
        ok: "It looks like my team might win tonight's game.",
        note: 'Uncertain present/future possibility uses "might + base verb".',
      },
      {
        ok: "I can't find my keys—I might have left them at work.",
        note: 'Possible past explanation takes "might / could + have + V3".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The platform is empty—I think the train',
        after: 'canceled.',
        options: ['might have been', 'might be to', 'mights be'],
        answer: 'might have been',
        explain: 'Uncertain past passive takes "might have been + V3".',
      },
      {
        kind: 'choice',
        prompt: 'Which sentence clearly signals an uncertain future option?',
        options: [
          'I might take driving lessons if I save enough.',
          'I might to take driving lessons soon.',
          'I am might take driving lessons.',
        ],
        answer: 'I might take driving lessons if I save enough.',
        explain: '"might" always attaches cleanly to a bare base verb.',
      },
      {
        kind: 'order',
        words: ['We', 'could', 'stay', 'home', 'tonight.'],
        answer: 'We could stay home tonight.',
        explain: 'Subject + "could" + base verb + future marker.',
      },
    ],
    chatPrompt: 'Mention two plans you might try next Sunday depending on the weather.',
  },
  {
    num: 63,
    code: 'G063',
    chapterId: 'g_nouns_det',
    cefr: 'A1',
    pdfPages: 'pp. 154–157',
    title: 'Articles',
    subtitle: 'Choosing a, an, the, or zero article naturally',
    ruleSummary:
      'Articles are short determiners before nouns showing whether we refer to any general member of a group (a / an) or a specific identified one (the).',
    formulaTiles: [
      { label: 'General singular -> a / an', tone: 'aux' },
      { label: 'Specific / unique / superlative -> the', tone: 'mod' },
      { label: 'Plural / general concept -> Ø', tone: 'obj' },
    ],
    examples: [
      {
        ok: 'While hiking in Scotland, I saw an eagle soaring above us.',
        note: 'First mention of one eagle starting with a vowel sound takes "an".',
      },
      {
        ok: 'Bill took me to the most expensive restaurant in town.',
        note: 'Always place "the" before superlatives ("the tallest", "the most...").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Russia is',
        after: 'huge country—it takes days to cross by train.',
        options: ['a', 'an', 'the'],
        answer: 'a',
        explain: '"huge" begins with a /h/ consonant sound, so use "a".',
      },
      {
        kind: 'fix',
        buggy: 'She works at an university near the coast.',
        highlight: 'an',
        options: ['a', 'the an', 'zero'],
        answer: 'a',
        explain: '"university" starts with consonant /j/ sound ("yoo-"), so use "a".',
      },
      {
        kind: 'order',
        words: ['The', 'moon', 'looks', 'bright', 'tonight.'],
        answer: 'The moon looks bright tonight.',
        explain: 'Unique sky bodies take definite article "the".',
      },
    ],
    chatPrompt: 'Write a 2-sentence note introducing an object ("I bought a...") then referring back to it ("The...").',
    linkedSceneCode: '22',
  },
  {
    num: 64,
    code: 'G064',
    chapterId: 'g_nouns_det',
    cefr: 'A2',
    pdfPages: 'pp. 158–159',
    title: 'Articles review',
    subtitle: 'Singular, plural, uncountable, and zero-article idioms',
    ruleSummary:
      'Definite, indefinite, and zero articles interact with whether a noun is singular, plural, or uncountable—and whether it is general or specific.',
    formulaTiles: [
      { label: 'Countable plurals (general) -> some / Ø', tone: 'subj' },
      { label: 'Uncountable (general) -> Ø / some', tone: 'obj' },
    ],
    examples: [
      {
        ok: "The new secretary is great, even though she doesn't have much experience.",
        bad: "She doesn't have an experiences.",
        note: 'Uncountable "experience" never takes a / an or plural -s.',
      },
      {
        ok: "It's so warm outside—let's invite some friends for a barbecue.",
        note: 'Replace "a/an" with "some" before plural nouns when talking about an unspecified number.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'I read',
        after: 'really gripping books during my vacation.',
        options: ['some', 'a', 'an'],
        answer: 'some',
        explain: 'Plural countable noun "books" pairs with "some", never "a/an".',
      },
      {
        kind: 'choice',
        prompt: 'Which general statement omits articles cleanly?',
        options: [
          'Music brings energy into busy mornings.',
          'The music brings the energy in busy morning.',
          'A music is good for everybody.',
        ],
        answer: 'Music brings energy into busy mornings.',
        explain: 'Drop "the/a" when making broad general claims about uncountables.',
      },
      {
        kind: 'order',
        words: ['We', 'ordered', 'coffee', 'and', 'two', 'scones.'],
        answer: 'We ordered coffee and two scones.',
        explain: 'Uncountable drink + counted pastry.',
      },
    ],
    chatPrompt: 'Talk about your favorite type of music, food, or sport using zero articles for general statements.',
  },
  {
    num: 65,
    code: 'G065',
    chapterId: 'g_nouns_det',
    cefr: 'A1',
    pdfPages: 'pp. 160–161',
    title: '“This / that / these / those”',
    subtitle: 'Pointing out near vs. far and singular vs. plural nouns',
    ruleSummary:
      '"This," "that," "these," and "those" act as determiners before a noun or as standalone pronouns to show whether things are close or distant, singular or plural.',
    formulaTiles: [
      { label: 'Near: this (1) / these (2+)', tone: 'subj' },
      { label: 'Far: that (1) / those (2+)', tone: 'mod' },
    ],
    examples: [
      {
        ok: "I'd like a bunch of those red grapes over there, please.",
        note: 'Far + plural ("grapes") -> "those".',
      },
      {
        ok: 'This is my friend Dan, and that was a delicious pizza.',
        note: '"This/that" can also introduce people or comment on things just experienced.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Do you like',
        after: 'blue shirt I am wearing right here?',
        options: ['this', 'these', 'those'],
        answer: 'this',
        explain: 'Singular + close to the speaker -> "this".',
      },
      {
        kind: 'fix',
        buggy: 'Can you pass me that folders on the top shelf?',
        highlight: 'that',
        options: ['those', 'this', 'them'],
        answer: 'those',
        explain: 'Plural far noun ("folders") requires "those".',
      },
      {
        kind: 'order',
        words: ['That', 'book', 'was', 'so', 'interesting!'],
        answer: 'That book was so interesting!',
        explain: 'Demonstrative "That" + singular noun.',
      },
    ],
    chatPrompt: 'Point out one item near your hand ("this...") and two items across the room ("those...").',
    linkedSceneCode: '08',
  },
  {
    num: 66,
    code: 'G066',
    chapterId: 'g_nouns_det',
    cefr: 'B1',
    pdfPages: 'pp. 162–163',
    title: '“No / none”',
    subtitle: 'Emphasizing zero quantity with a noun vs. replacing it',
    ruleSummary:
      '"No" and "none" both express zero quantity or total absence. "No" always sits directly before a noun, whereas "none" stands alone as a pronoun (or before "of...").',
    formulaTiles: [
      { label: 'no + noun (no time / no buses)', tone: 'aux' },
      { label: 'none (of + the + noun)', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'We had no time to make lunch, so we grabbed wraps outside.',
        bad: 'We had none time to make lunch.',
        note: 'Put "no" directly before a noun—never "none + noun".',
      },
      {
        ok: 'None of the jackets I tried on fit nicely.',
        note: 'Use "None (of the...)" on its own or before "of + determiner + noun".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'How many messages did we miss? —',
        after: 'at all!',
        options: ['None', 'No', 'No one'],
        answer: 'None',
        explain: 'When standing alone without a following noun, use pronoun "None".',
      },
      {
        kind: 'choice',
        prompt: 'Which cleanly uses "no" before a noun?',
        options: [
          "I'm having no luck catching the early ferry this week.",
          "I'm having none luck this week.",
          'We didn\'t have no luck this week.',
        ],
        answer: "I'm having no luck catching the early ferry this week.",
        explain: 'Keep a positive verb ("am having") when paired with "no + noun".',
      },
      {
        kind: 'order',
        words: ['None', 'of', 'the', 'shops', 'were', 'open.'],
        answer: 'None of the shops were open.',
        explain: '"None of the + plural noun" replaces "Zero of the shops".',
      },
    ],
    chatPrompt: 'Use both "no + noun" and "none of..." in two quick sentences about your desk or fridge.',
  },
  {
    num: 67,
    code: 'G067',
    chapterId: 'g_nouns_det',
    cefr: 'B1',
    pdfPages: 'pp. 164–165',
    title: '“Each / every”',
    subtitle: 'Distinguishing individual items vs. a whole group',
    ruleSummary:
      '"Each" and "every" both go before singular countable nouns to talk about all members of a set. "Each" focuses on items one-by-one (even just two); "every" covers larger groups as a whole.',
    formulaTiles: [
      { label: 'each / every', tone: 'aux' },
      { label: 'Singular noun', tone: 'subj' },
      { label: 'Singular verb', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Every morning, Luis buys a fresh espresso before work.',
        bad: 'Every mornings Luis buys coffee.',
        note: 'Follow both "each" and "every" with a SINGULAR noun and singular verb.',
      },
      {
        ok: 'Each of us was given a bottle of water and an apple.',
        note: 'Use "Each of..." (never "Every of...") before pronouns like us / them.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: '',
        after: 'hand has five fingers, and both work together.',
        options: ['Each', 'Every', 'All'],
        answer: 'Each',
        explain: 'When there are only two items (two hands), English prefers "Each" (not "Every").',
      },
      {
        kind: 'fix',
        buggy: 'Every students in the class received a certificate.',
        highlight: 'students',
        options: ['student', 'of students', 'a student'],
        answer: 'student',
        explain: 'Keep nouns strictly singular right after "Every" ("Every student").',
      },
      {
        kind: 'order',
        words: ['They', 'visit', 'the', 'coast', 'every', 'March.'],
        answer: 'They visit the coast every March.',
        explain: '"every + time" describes repeated routine cycles.',
      },
    ],
    chatPrompt: 'Tell a friend one habit you do "every morning" and one detail true of "each" person in your home.',
  },
  {
    num: 68,
    code: 'G068',
    chapterId: 'g_nouns_det',
    cefr: 'B1',
    pdfPages: 'pp. 166–167',
    title: '“Either / neither / both”',
    subtitle: 'Comparing pairs: one, neither, or both together',
    ruleSummary:
      '"Either," "neither," and "both" describe situations involving two options: two together ("both"), one or the other ("either"), or zero of the two ("neither").',
    formulaTiles: [
      { label: 'Both ... and ... (Plural verb)', tone: 'subj' },
      { label: 'Neither ... nor ... / Either ... or ...', tone: 'aux' },
    ],
    examples: [
      {
        ok: 'Both of my brothers go hiking in the hills on weekends.',
        note: 'Pair "both" with a plural noun and plural verb ("go").',
      },
      {
        ok: 'Neither Dan nor Belinda could remember the road to the theater.',
        bad: 'Neither Dan or Belinda...',
        note: 'Match pairs cleanly: both...and, either...or, neither...nor.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Janet could afford to buy',
        after: 'the denim jacket or the green scarf—not both.',
        options: ['either', 'neither', 'both'],
        answer: 'either',
        explain: '"either ... or" offers a choice between two possibilities.',
      },
      {
        kind: 'fix',
        buggy: "Neither of the buses don't stop near the harbor.",
        highlight: "don't stop",
        options: ['stops', 'haven’t stopped', 'not stop'],
        answer: 'stops',
        explain: '"Neither" already carries a negative meaning, so keep the verb positive!',
      },
      {
        kind: 'order',
        words: ['Neither', 'of', 'us', 'wanted', 'more', 'dessert.'],
        answer: 'Neither of us wanted more dessert.',
        explain: '"Neither of + object pronoun" negates both people at once.',
      },
    ],
    chatPrompt: 'Compare two weekend snacks or hobbies using "Both..." or "Neither... nor...".',
  },
  {
    num: 69,
    code: 'G069',
    chapterId: 'g_nouns_det',
    cefr: 'A1',
    pdfPages: 'pp. 168–169',
    title: 'Singular and plural nouns',
    subtitle: 'Common vs. proper nouns, irregular plurals, and plural-only nouns',
    ruleSummary:
      'English nouns do not have grammatical gender, and change between singular (one) and plural (more than one)—with regular -s/-es endings and notable irregular forms.',
    formulaTiles: [
      { label: 'Regular: + -s / -es / -ies', tone: 'verb' },
      { label: 'Always plural: scissors / glasses / jeans', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'city -> cities | knife -> knives | child -> children',
        note: 'Watch consonant + y -> -ies, -f/-fe -> -ves, and irregular plurals (teeth, feet, mice).',
      },
      {
        ok: 'Where are my scissors? They were on the desk.',
        bad: 'Where is my scissor?',
        note: 'Paired tools and clothing (scissors, trousers, glasses) are always plural.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'These kitchen',
        after: 'are super sharp—handle with care.',
        options: ['knives', 'knifes', 'knife'],
        answer: 'knives',
        explain: 'Nouns ending in -fe usually switch to -ves ("knives").',
      },
      {
        kind: 'choice',
        prompt: 'Pick the sentence with proper plural agreement:',
        options: [
          'My reading glasses are inside the blue case.',
          'My reading glasses is inside the case.',
          'I need a new scissor for paper craft.',
        ],
        answer: 'My reading glasses are inside the blue case.',
        explain: '"Glasses" is always plural and takes "are".',
      },
      {
        kind: 'order',
        words: ['Two', 'white', 'geese', 'crossed', 'the', 'path.'],
        answer: 'Two white geese crossed the path.',
        explain: 'Irregular plural of "goose" is "geese".',
      },
    ],
    chatPrompt: 'Name 3 irregular plurals (like child -> children) and use one in a sentence.',
  },
  {
    num: 70,
    code: 'G070',
    chapterId: 'g_nouns_det',
    cefr: 'A2',
    pdfPages: 'pp. 170–171',
    title: 'Countable and uncountable nouns',
    subtitle: 'Measuring uncountable items with containers & units',
    ruleSummary:
      'Countable nouns (apple, question, city) can take numbers and plural -s. Uncountable nouns (sugar, rice, money, advice) stay singular and are measured with containers or pieces.',
    formulaTiles: [
      { label: 'Countable -> two apples / many', tone: 'subj' },
      { label: 'Uncountable -> a carton of juice / much', tone: 'obj' },
    ],
    examples: [
      {
        ok: 'Is there a bag of rice in the pantry?',
        bad: 'Are there two rices in the pantry?',
        note: 'Count the container ("two bags of rice", "a carton of juice"), not the grain/liquid.',
      },
      {
        ok: 'She gave me a useful piece of advice.',
        note: 'Notice "information", "advice", "furniture", and "luggage" are uncountable in English!',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Could you grab a',
        after: 'of fresh orange juice?',
        options: ['carton', 'loaf', 'grain'],
        answer: 'carton',
        explain: '"a carton of juice" is the natural drink container.',
      },
      {
        kind: 'fix',
        buggy: 'They loaded all our luggages onto the airport cart.',
        highlight: 'luggages',
        options: ['luggage', 'baggages', 'a luggage'],
        answer: 'luggage',
        explain: '"luggage" is uncountable in English—keep it singular without -s.',
      },
      {
        kind: 'order',
        words: ['Please', 'pass', 'two', 'loaves', 'of', 'bread.'],
        answer: 'Please pass two loaves of bread.',
        explain: 'Measure uncountable "bread" in slices or loaves.',
      },
    ],
    chatPrompt: 'List three kitchen items at home—one countable plural and two uncountable with containers!',
    linkedSceneCode: '31',
  },
  {
    num: 71,
    code: 'G071',
    chapterId: 'g_nouns_det',
    cefr: 'B1',
    pdfPages: 'pp. 172–173',
    title: 'Subject-verb agreement',
    subtitle: 'Tricky nouns ending in -s, countries, and collective groups',
    ruleSummary:
      'Subjects and verbs must agree in number. Watch tricky nouns ending in -s that are actually singular (news, athletics, mathematics, the United States).',
    formulaTiles: [
      { label: 'news / politics / USA', tone: 'subj' },
      { label: 'Singular verb (is / has / consists)', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Athletics consists of track running, jumping, and throwing events.',
        note: 'Subjects ending in -ics (athletics, physics, economics) act singular.',
      },
      {
        ok: 'The United States has a population of over 330 million people.',
        note: 'Country names that look plural ("The Netherlands", "The Philippines") take a singular verb.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Wait—the morning news',
        after: 'actually very hopeful today!',
        options: ['is', 'are', 'were be'],
        answer: 'is',
        explain: '"news" is always uncountable and takes singular "is".',
      },
      {
        kind: 'fix',
        buggy: 'Mathematics are my favorite subject this term.',
        highlight: 'are',
        options: ['is', 'have been', 'were'],
        answer: 'is',
        explain: 'Academic fields ending in -s ("Mathematics", "Physics") use singular "is".',
      },
      {
        kind: 'order',
        words: ['The', 'police', 'are', 'investigating', 'the', 'case.'],
        answer: 'The police are investigating the case.',
        explain: 'Conversely, "police" and "people" always take plural verbs!',
      },
    ],
    chatPrompt: 'Write one sentence with "the news is..." and one with "everyone was...".',
  },
  {
    num: 72,
    code: 'G072',
    chapterId: 'g_nouns_det',
    cefr: 'B2',
    pdfPages: 'pp. 174–175',
    title: 'Abstract and concrete nouns',
    subtitle: 'Nouns whose meaning shifts between countable & uncountable',
    ruleSummary:
      'Concrete nouns name physical things you can see or touch, while abstract nouns name ideas, skills, or feelings—some shifting meaning when used countably.',
    formulaTiles: [
      { label: 'Uncountable -> General skill/substance', tone: 'subj' },
      { label: 'Countable -> Specific instance/event', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'Pablo has great qualifications, but almost no work experience.',
        note: 'Uncountable "experience" = total skill from working; "an experience" = one memorable event.',
      },
      {
        ok: 'We had quite a bit of difficulty finding the entrance.',
        note: '"difficulty" (abstract hassle) vs. "difficulties" (specific separate problems).',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Chiara has brilliant ideas, though not enough',
        after: 'to launch them yet.',
        options: ['money', 'monies', 'a funding'],
        answer: 'money',
        explain: '"money" is uncountable and never takes -s or "a".',
      },
      {
        kind: 'choice',
        prompt: 'Where does "experience" refer to ONE unforgettable trip/event?',
        options: [
          'Camping under the desert stars was an unforgettable experience.',
          'Camping taught me a experience about patience.',
          'She has five years of experiences in banking.',
        ],
        answer: 'Camping under the desert stars was an unforgettable experience.',
        explain: '"an experience" counts a single memorable occasion.',
      },
      {
        kind: 'order',
        words: ['Time', 'flies', 'when', 'you', 'enjoy', 'learning.'],
        answer: 'Time flies when you enjoy learning.',
        explain: 'General "time" is uncountable and takes singular verb "flies".',
      },
    ],
    chatPrompt: 'Describe "an unforgettable experience" you had, vs. general "experience" you want.',
  },
  {
    num: 73,
    code: 'G073',
    chapterId: 'g_nouns_det',
    cefr: 'B1',
    pdfPages: 'pp. 176–177',
    title: 'Compound nouns',
    subtitle: 'Combining nouns smoothly and making plurals correctly',
    ruleSummary:
      'Compound nouns combine two or more words into one single concept. The first word behaves like an adjective describing the final head noun.',
    formulaTiles: [
      { label: 'Modifier (singular)', tone: 'mod' },
      { label: '+ Head noun (+ plural -s)', tone: 'subj' },
    ],
    examples: [
      {
        ok: 'I picked up our theater tickets from the ticket office.',
        bad: 'the tickets office',
        note: 'The first modifying noun almost always stays singular ("shoe shop", "toothbrush").',
      },
      {
        ok: 'My sister-in-law celebrated in the town hall.',
        note: 'Hyphenated compounds pluralize the main noun ("sisters-in-law", "passers-by").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'During the',
        after: ', we kept the air-conditioning running all day.',
        options: ['heat wave', 'wave heat', 'heats wave'],
        answer: 'heat wave',
        explain: 'Modifier noun "heat" describes the head noun "wave".',
      },
      {
        kind: 'choice',
        prompt: 'What is the plural of "mother-in-law"?',
        options: ['mothers-in-law', 'mother-in-laws', 'mothers-in-laws'],
        answer: 'mothers-in-law',
        explain: 'Attach plural -s to the head noun "mother".',
      },
      {
        kind: 'order',
        words: ['Remember', 'to', 'pack', 'your', 'toothpaste', 'tonight.'],
        answer: 'Remember to pack your toothpaste tonight.',
        explain: '"tooth" (singular modifier) + "paste" = closed compound noun.',
      },
    ],
    chatPrompt: 'Name three compound nouns you used today (coffee cup, bus stop, toothbrush, etc.).',
  },
  {
    num: 74,
    code: 'G074',
    chapterId: 'g_nouns_det',
    cefr: 'A1',
    pdfPages: 'pp. 178–179',
    title: 'Numbers',
    subtitle: 'Cardinal counts, ordinal positions, decimals, and large figures',
    ruleSummary:
      'Cardinal numbers count how many things there are (one, twenty, three hundred). Ordinal numbers give rank or calendar order (first, second, third, twenty-first).',
    formulaTiles: [
      { label: 'Count -> one / five / fifty', tone: 'subj' },
      { label: 'Order -> 1st / 2nd / 3rd / 4th', tone: 'time' },
    ],
    examples: [
      {
        ok: 'Her birthday falls on the twenty-first of June.',
        note: 'Spoken dates use "the + ordinal + of + month".',
      },
      {
        ok: 'Three hundred people attended—not "three hundreds people".',
        note: 'Keep hundred, thousand, and million singular after exact numbers ("two million people").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Our apartment is on the',
        after: 'floor—just one flight above the lobby.',
        options: ['second', 'two', 'twoth'],
        answer: 'second',
        explain: 'Floors in a building use ordinal rank ("second").',
      },
      {
        kind: 'fix',
        buggy: 'About two thousands runners finished the charity marathon.',
        highlight: 'thousands',
        options: ['thousand', 'thousand of', 'thousanding'],
        answer: 'thousand',
        explain: 'Never add -s to "hundred / thousand / million" after an exact digit.',
      },
      {
        kind: 'order',
        words: ['Today', 'is', 'the', 'third', 'of', 'May.'],
        answer: 'Today is the third of May.',
        explain: 'Clear spoken date format with ordinal "third".',
      },
    ],
    chatPrompt: 'Say today\'s date and your floor/apartment number cleanly in English.',
    linkedSceneCode: '03',
  },
  {
    num: 75,
    code: 'G075',
    chapterId: 'g_nouns_det',
    cefr: 'A2',
    pdfPages: 'pp. 180–183',
    title: 'Quantity',
    subtitle: 'Some, any, a lot of, (a) few vs. (a) little',
    ruleSummary:
      'English uses different quantifiers for countable vs. uncountable nouns, and distinguishes positive "a few / a little" (some) from negative-leaning "few / little" (hardly any).',
    formulaTiles: [
      { label: 'Countable: many / (a) few', tone: 'subj' },
      { label: 'Uncountable: much / (a) little', tone: 'obj' },
      { label: 'Both: some / a lot of / lots of', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'Only a few of my friends could make it on Saturday.',
        note: '"a few" = a small positive number; "few" = almost none.',
      },
      {
        ok: 'There is lots of fresh juice in the fridge if you want some.',
        note: '"lots of / a lot of" works with both countable plurals and uncountables.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'I sent',
        after: 'postcards while traveling across Spain.',
        options: ['a few', 'a little', 'much'],
        answer: 'a few',
        explain: 'Countable plural "postcards" pairs with "a few".',
      },
      {
        kind: 'choice',
        prompt: 'Which shows an uncountable noun with a small positive amount?',
        options: [
          'We still have a little sugar left for coffee.',
          'We still have a few sugar left for coffee.',
          'We still have many sugar left.',
        ],
        answer: 'We still have a little sugar left for coffee.',
        explain: 'Uncountable "sugar" pairs with "(a) little".',
      },
      {
        kind: 'order',
        words: ['Lots', 'of', 'students', 'have', 'part-time', 'jobs.'],
        answer: 'Lots of students have part-time jobs.',
        explain: '"Lots of" pairs naturally with plural countable nouns.',
      },
    ],
    chatPrompt: 'Check what is in your kitchen today using "a few..." and "a little...".',
    linkedSceneCode: '32',
  },
  {
    num: 76,
    code: 'G076',
    chapterId: 'g_nouns_det',
    cefr: 'B2',
    pdfPages: 'pp. 184–185',
    title: 'Approximate quantity',
    subtitle: 'Almost all, about half, most, and fractions cleanly',
    ruleSummary:
      'When exact figures are unknown or unnecessary, English uses general terms like "most of," "almost all," "about half," and "just under a third."',
    formulaTiles: [
      { label: 'Almost all / About half / Just under', tone: 'mod' },
      { label: '(of) + determiner + noun', tone: 'subj' },
    ],
    examples: [
      {
        ok: 'Almost all our customers are delighted with the service.',
        note: 'Put "Almost all" cleanly before plural nouns or "of + determiner".',
      },
      {
        ok: 'Just under a third of households own a pet in this town.',
        note: 'Useful for summarizing surveys and charts accurately.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'About half',
        after: 'students walked to the library today.',
        options: ['of the', 'the of', 'from'],
        answer: 'of the',
        explain: 'Specific group nouns ("students" with "the") use "of the".',
      },
      {
        kind: 'choice',
        prompt: 'Which smoothly avoids saying "89%" directly?',
        options: [
          'The vast majority of commuters preferred the train.',
          'The most majority of commuters liked the train.',
          'Almost of commuters preferred the train.',
        ],
        answer: 'The vast majority of commuters preferred the train.',
        explain: '"almost all" (not "almost of") or "the vast majority of" works cleanly.',
      },
      {
        kind: 'order',
        words: ['Most', 'of', 'my', 'friends', 'enjoy', 'cycling.'],
        answer: 'Most of my friends enjoy cycling.',
        explain: 'Add "of" whenever followed by a possessive like "my".',
      },
    ],
    chatPrompt: 'Estimate how your neighbors or coworkers commute using "Most of..." or "About half...".',
  },
  {
    num: 77,
    code: 'G077',
    chapterId: 'g_pronouns_rel',
    cefr: 'A1',
    pdfPages: 'pp. 186–187',
    title: 'Personal pronouns',
    subtitle: 'Subject pronouns (I, he, they) vs. object pronouns (me, him, them)',
    ruleSummary:
      'Personal pronouns replace nouns to avoid repeating names. They change form depending on whether they act as the subject (doer) or object (receiver).',
    formulaTiles: [
      { label: 'Subject: I / he / she / we / they', tone: 'subj' },
      { label: 'Verb / Prep', tone: 'verb' },
      { label: 'Object: me / him / her / us / them', tone: 'obj' },
    ],
    examples: [
      {
        ok: "Kelly is annoyed with him, even though he tried to apologize.",
        note: 'Put object pronouns ("him", "her", "them") after verbs AND after prepositions ("with him").',
      },
      {
        ok: 'She invited Maya and me to the picnic.',
        bad: 'She invited Maya and I to the picnic.',
        note: 'Tip: remove the other name—you say "invited me", never "invited I"!',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Do you know what happened to',
        after: 'after the race?',
        options: ['them', 'they', 'their'],
        answer: 'them',
        explain: 'After preposition "to", use object pronoun "them".',
      },
      {
        kind: 'fix',
        buggy: 'Wait—the coach chose Sam and I for the relay!',
        highlight: 'I',
        options: ['me', 'mine', 'my'],
        answer: 'me',
        explain: 'As the object of "chose", use "me" ("chose Sam and me").',
      },
      {
        kind: 'order',
        words: ['Paula', 'asked', 'us', 'to', 'join', 'her.'],
        answer: 'Paula asked us to join her.',
        explain: '"us" receives "asked" and "her" receives "join".',
      },
    ],
    chatPrompt: 'Write two short sentences swapping full names for subject and object pronouns.',
  },
  {
    num: 78,
    code: 'G078',
    chapterId: 'g_pronouns_rel',
    cefr: 'B1',
    pdfPages: 'pp. 188–191',
    title: 'Reflexive pronouns',
    subtitle: 'Myself, yourself, ourselves—same doer and receiver, or emphasis',
    ruleSummary:
      'Reflexive pronouns (-self / -selves) show that the subject performing the action and the object receiving it are the same person, or add pride/emphasis.',
    formulaTiles: [
      { label: 'Singular: -self (myself, himself)', tone: 'subj' },
      { label: 'Plural: -selves (ourselves, themselves)', tone: 'obj' },
    ],
    examples: [
      {
        ok: 'Be careful not to burn yourself on that hot pan.',
        note: 'Use "-self" for one listener ("yourself"), and "-selves" when speaking to a group ("yourselves").',
      },
      {
        ok: 'We baked the entire wedding cake ourselves!',
        note: 'Placed at the end, reflexive pronouns emphasize "with no outside help".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Welcome, everyone! Please help',
        after: 'to some warm samosas and tea.',
        options: ['yourselves', 'yourself', 'themselves'],
        answer: 'yourselves',
        explain: 'Addressing "everyone" (plural group) calls for "yourselves".',
      },
      {
        kind: 'fix',
        buggy: 'The automatic light turned it off after five minutes.',
        highlight: 'it',
        options: ['itself', 'himself', 'herself'],
        answer: 'itself',
        explain: 'When the subject ("light") acts back on the same object, use "itself".',
      },
      {
        kind: 'order',
        words: ['She', 'taught', 'herself', 'to', 'play', 'guitar.'],
        answer: 'She taught herself to play guitar.',
        explain: '"taught herself" shows self-learning cleanly.',
      },
    ],
    chatPrompt: 'Share something you learned by yourself ("I taught myself...") or fixed yourself!',
  },
  {
    num: 79,
    code: 'G079',
    chapterId: 'g_pronouns_rel',
    cefr: 'B1',
    pdfPages: 'pp. 192–193',
    title: 'Indefinite pronouns',
    subtitle: 'Someone, anyone, no one, everything—and singular verb rules',
    ruleSummary:
      'Indefinite pronouns (-one, -body, -thing, -where) refer to people, objects, or places without naming specifics. They always take a SINGULAR verb.',
    formulaTiles: [
      { label: 'Positive -> some- / every-', tone: 'subj' },
      { label: 'Question / Negative -> any-', tone: 'aux' },
      { label: 'Always takes singular verb!', tone: 'verb' },
    ],
    examples: [
      {
        ok: "It was nothing—probably just the cat playing in the hall.",
        bad: "It wasn't nothing.",
        note: 'Use "nothing / no one" with positive verbs, or "anything / anyone" with negative verbs.',
      },
      {
        ok: 'Everyone in our team has arrived on time.',
        note: 'Even though "everyone" means all people, grammar treats it as singular ("has", not "have").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Has',
        after: 'seen my blue water bottle by the court?',
        options: ['anyone', 'someone not', 'no one'],
        answer: 'anyone',
        explain: 'Neutral open questions normally pair with "anyone / anything".',
      },
      {
        kind: 'fix',
        buggy: 'Nobody know where the spare studio key went.',
        highlight: 'know',
        options: ['knows', 'are knowing', 'have known'],
        answer: 'knows',
        explain: '"Nobody" is grammatically singular, so add -s ("knows").',
      },
      {
        kind: 'order',
        words: ['Something', 'delicious', 'is', 'baking', 'in', 'here.'],
        answer: 'Something delicious is baking in here.',
        explain: 'Adjectives follow indefinite pronouns ("something delicious", not "delicious something").',
      },
    ],
    chatPrompt: 'Check on your group using one sentence with "everyone" and one with "anything".',
  },
  {
    num: 80,
    code: 'G080',
    chapterId: 'g_pronouns_rel',
    cefr: 'A2',
    pdfPages: 'pp. 194–197',
    title: 'Possession',
    subtitle: 'Determiners (my) vs. pronouns (mine) vs. apostrophe -s',
    ruleSummary:
      'English shows ownership with possessive determiners before nouns (my, your, its, their), standalone possessive pronouns (mine, yours, theirs), or apostrophe -s.',
    formulaTiles: [
      { label: 'Determiner + noun (our map)', tone: 'subj' },
      { label: 'Standalone pronoun (ours)', tone: 'obj' },
    ],
    examples: [
      {
        ok: 'That umbrella is mine; yours is by the umbrella stand.',
        note: 'Possessive pronouns ("mine, yours, his, hers, ours, theirs") stand alone with NO noun and NO apostrophe!',
      },
      {
        ok: 'The city is famous for its parks.',
        bad: "for it's parks",
        note: '"its" shows possession; "it\'s" always stands for "it is" or "it has".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'My suitcase is green, so that bright yellow one must be',
        after: '.',
        options: ['theirs', 'their', "theirs'"],
        answer: 'theirs',
        explain: 'Standalone possessive pronoun "theirs" needs no noun and no apostrophe.',
      },
      {
        kind: 'fix',
        buggy: 'The puppy wagged it’s fluffy tail at the gate.',
        highlight: 'it’s',
        options: ['its', "its'", 'their'],
        answer: 'its',
        explain: 'Possessive determiner is "its" without an apostrophe.',
      },
      {
        kind: 'order',
        words: ['Is', 'that', 'notebook', 'yours', 'or', 'hers?'],
        answer: 'Is that notebook yours or hers?',
        explain: 'Both "yours" and "hers" cleanly replace "your notebook / her notebook".',
      },
    ],
    chatPrompt: 'Compare something that is yours with something of a friend\'s using "mine" / "yours" / "his" / "hers".',
    linkedSceneCode: '05',
  },
];
