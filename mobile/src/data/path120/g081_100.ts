import type { GrammarLevelUnit } from './types';

export const UNITS_G081_100: GrammarLevelUnit[] = [
  {
    num: 81,
    code: 'G081',
    chapterId: 'g_pronouns_rel',
    cefr: 'B1',
    pdfPages: 'pp. 198–199',
    title: 'Defining relative clauses',
    subtitle: 'Essential clauses identifying which person or thing',
    ruleSummary:
      'A defining (restrictive) relative clause identifies exactly which person or thing you mean, using who, which, or that with NO commas.',
    formulaTiles: [
      { label: 'Noun', tone: 'subj' },
      { label: 'who / that / which', tone: 'aux' },
      { label: 'Identifying clause', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'I met a man who has sailed solo around the world.',
        bad: 'I met a man who he has sailed around the world.',
        note: 'Never repeat "he/it" inside the clause—the relative pronoun replaces it.',
      },
      {
        ok: 'The dessert that Misha ordered looks delicious.',
        note: 'You can drop who/that when it replaces the OBJECT ("The book [that] you lent me").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The novel',
        after: 'you lent me last week was thrilling.',
        options: ['that', 'who', 'what'],
        answer: 'that',
        explain: 'Use "that" or "which" for objects like books—never "who" or "what".',
      },
      {
        kind: 'fix',
        buggy: 'She hired the chef which cooked at the harbor bistro.',
        highlight: 'which',
        options: ['who', 'whom', 'whose'],
        answer: 'who',
        explain: 'Identify people with "who" or "that", not "which".',
      },
      {
        kind: 'order',
        words: ['I', 'found', 'the', 'keys', 'that', 'disappeared.'],
        answer: 'I found the keys that disappeared.',
        explain: 'Subject relative pronoun ("that") identifies which keys.',
      },
    ],
    chatPrompt: 'Define two everyday things or jobs using "A ... is something/someone that...".',
  },
  {
    num: 82,
    code: 'G082',
    chapterId: 'g_pronouns_rel',
    cefr: 'B2',
    pdfPages: 'pp. 200–201',
    title: 'Non-defining relative clauses',
    subtitle: 'Adding optional extra info separated by commas',
    ruleSummary:
      'Non-defining relative clauses give bonus background detail between commas without changing who or what is identified. Never use "that" after commas!',
    formulaTiles: [
      { label: 'Known noun,', tone: 'subj' },
      { label: 'who / which (NOT that!),', tone: 'aux' },
      { label: 'Rest of main clause', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'The Statue of Liberty, which sits on a small island, draws millions.',
        bad: 'The Statue of Liberty, that sits on an island, draws millions.',
        note: 'Always use "which" or "who" (never "that") inside commas.',
      },
      {
        ok: 'Ben bought a vintage bike, which he spent months restoring.',
        note: 'A comma + "which" can also refer to a whole earlier idea!',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'My sister Maya,',
        after: 'lives in Montreal, just opened a bakery.',
        options: ['who', 'that', 'which'],
        answer: 'who',
        explain: 'Named person inside commas strictly requires "who" (not "that").',
      },
      {
        kind: 'fix',
        buggy: 'Sam has a playful dog, that he walks in the woods.',
        highlight: 'that',
        options: ['which', 'who', 'what'],
        answer: 'which',
        explain: 'Replace "that" after a comma with "which" (or "who" for pets as family).',
      },
      {
        kind: 'order',
        words: ['Prague,', 'which', 'I', 'visited,', 'was', 'lovely.'],
        answer: 'Prague, which I visited, was lovely.',
        explain: 'Keep commas on both sides of extra non-defining info.',
      },
    ],
    chatPrompt: 'Write one sentence about your hometown using a comma + "which...".',
  },
  {
    num: 83,
    code: 'G083',
    chapterId: 'g_pronouns_rel',
    cefr: 'B2',
    pdfPages: 'pp. 202–203',
    title: 'Other relative structures',
    subtitle: 'Whose, where, when, why, and nominal "what"',
    ruleSummary:
      'Different relative connectors link time ("when"), place ("where"), possession ("whose"), reason ("why"), or "the thing that" ("what").',
    formulaTiles: [
      { label: 'whose (+ noun)', tone: 'mod' },
      { label: 'where / when / why', tone: 'time' },
      { label: 'what (= the thing that)', tone: 'subj' },
    ],
    examples: [
      {
        ok: "I'll never forget that sunny afternoon when Paula announced the move.",
        note: 'Use "when" after time nouns (day, afternoon, year) and "where" after places.',
      },
      {
        ok: 'Jane, whose sister you work with, is giving the lecture today.',
        note: '"whose" links ownership neatly between two nouns.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'A peaceful walk in nature is exactly',
        after: 'I need today.',
        options: ['what', 'which', 'that'],
        answer: 'what',
        explain: '"what" stands for "the thing that" with no noun before it.',
      },
      {
        kind: 'fix',
        buggy: 'This is the sunny café which we met five years ago.',
        highlight: 'which',
        options: ['where', 'when', 'whose'],
        answer: 'where',
        explain: 'For "in which / at which" place links, use "where".',
      },
      {
        kind: 'order',
        words: ['That', 'is', 'why', 'we', 'left', 'early.'],
        answer: 'That is why we left early.',
        explain: '"why" links cleanly back to a reason.',
      },
    ],
    chatPrompt: 'Share a memory starting with "I still remember the day when..." or "the café where...".',
  },
  {
    num: 84,
    code: 'G084',
    chapterId: 'g_pronouns_rel',
    cefr: 'B2',
    pdfPages: 'pp. 204–205',
    title: 'Question words with “-ever”',
    subtitle: 'Whoever, whatever, whichever, whenever, however',
    ruleSummary:
      'Adding "-ever" to question words expresses "it does not matter who/what/which/when/how" and smoothly joins two clauses.',
    formulaTiles: [
      { label: 'whichever / whatever / whoever', tone: 'subj' },
      { label: 'however + adj/adv', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'I want to finish this jigsaw puzzle, however long it takes.',
        note: 'Place an adjective or adverb directly after "however" ("however hard", "however busy").',
      },
      {
        ok: 'Catrina promised to support me, whichever path I choose.',
        note: 'Use "whichever" when picking from known options, and "whatever" when completely open.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'You can wear',
        after: 'you feel comfortable in for the picnic.',
        options: ['whatever', 'whichever of', 'however'],
        answer: 'whatever',
        explain: '"anything at all" without a limited list -> "whatever".',
      },
      {
        kind: 'choice',
        prompt: 'Which means "any time you call me, I\'ll answer"?',
        options: [
          "Whenever you call, I'll pick up.",
          "Whatever time you will call, I pick up.",
          "Wherever you call tomorrow, I'd pick up.",
        ],
        answer: "Whenever you call, I'll pick up.",
        explain: '"Whenever" expresses "at any time that...".',
      },
      {
        kind: 'order',
        words: ['Whoever', 'comes', 'first', 'wins', 'a', 'prize.'],
        answer: 'Whoever comes first wins a prize.',
        explain: '"Whoever" replaces "any person who".',
      },
    ],
    chatPrompt: 'Send an encouraging note using "whatever" or "however hard...".',
  },
  {
    num: 85,
    code: 'G085',
    chapterId: 'g_pronouns_rel',
    cefr: 'A2',
    pdfPages: 'pp. 206–208',
    title: '“There”',
    subtitle: 'Introducing existence across tenses (There is / was / has been)',
    ruleSummary:
      '"There" pairs with forms of "be" (there is, there are, there was, there has been, there will be) to introduce something that exists or occurs.',
    formulaTiles: [
      { label: 'There', tone: 'subj' },
      { label: 'is / are / was / will be', tone: 'aux' },
      { label: 'New noun phrase', tone: 'obj' },
    ],
    examples: [
      {
        ok: "There's going to be a jazz trio at the hall tonight.",
        note: 'Match the verb to the first noun after it: singular/uncountable takes singular ("There was a mess"), plural takes plural ("There are hats").',
      },
      {
        ok: 'There has been an amazing concert downtown.',
        note: 'Present perfect existence: "There has/have been...".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'There',
        after: 'some handmade ceramic mugs on sale at the market.',
        options: ['are', 'is', 'has'],
        answer: 'are',
        explain: 'Plural "ceramic mugs" triggers "There are".',
      },
      {
        kind: 'fix',
        buggy: 'There were a huge queue outside the bakery this morning.',
        highlight: 'were',
        options: ['was', 'are', 'have been'],
        answer: 'was',
        explain: 'Singular "a huge queue" agrees with "was".',
      },
      {
        kind: 'order',
        words: ['There', 'is', 'fresh', 'bread', 'on', 'sale.'],
        answer: 'There is fresh bread on sale.',
        explain: 'Uncountable "bread" pairs with singular "There is".',
      },
    ],
    chatPrompt: 'Describe two things in your neighborhood right now using "There is..." and "There used to be...".',
  },
  {
    num: 86,
    code: 'G086',
    chapterId: 'g_pronouns_rel',
    cefr: 'A2',
    pdfPages: 'pp. 209–210',
    title: 'Introductory “it”',
    subtitle: 'Dummy subject for weather, time, distance, and evaluations',
    ruleSummary:
      'English sentences always require a subject. "It" works as an empty or dummy subject when talking about time, weather, distance, dates, or infinitive opinions.',
    formulaTiles: [
      { label: 'It + is / was', tone: 'subj' },
      { label: 'Time / Weather / Distance / Adj + to V', tone: 'mod' },
    ],
    examples: [
      {
        ok: "No, it's just a five-minute walk from the station.",
        bad: 'Is just a five-minute walk.',
        note: 'Always start weather, time, and distance remarks with "It".',
      },
      {
        ok: "It's awful—it's pouring outside right now!",
        note: 'Or use introductory "It" + adj + to-infinitive ("It is easy to learn").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'What time is it? —',
        after: 'quarter to three.',
        options: ["It's", 'Is', 'There is'],
        answer: "It's",
        explain: 'Never drop "It" when telling clock time.',
      },
      {
        kind: 'choice',
        prompt: 'Which introduces an evaluation cleanly?',
        options: [
          'It is relaxing to read beside a sunny window.',
          'Is relaxing to read beside a sunny window.',
          'There is relaxing read beside a window.',
        ],
        answer: 'It is relaxing to read beside a sunny window.',
        explain: '"It is + adjective + to-infinitive" is natural English.',
      },
      {
        kind: 'order',
        words: ['It', 'took', 'twenty', 'minutes', 'by', 'train.'],
        answer: 'It took twenty minutes by train.',
        explain: '"It + take + duration" states travel time.',
      },
    ],
    chatPrompt: 'Message someone about today\'s weather and how long your commute takes using "It...".',
    linkedSceneCode: '11',
  },
  {
    num: 87,
    code: 'G087',
    chapterId: 'g_pronouns_rel',
    cefr: 'C1',
    pdfPages: 'pp. 211–212',
    title: 'Shifting focus',
    subtitle: 'Cleft sentences: "It was X that..." and "What I need is..."',
    ruleSummary:
      '"It" cleft clauses, "What" cleft clauses, or fronting an element let speakers put crisp emphasis on a specific detail, contrast, or correction.',
    formulaTiles: [
      { label: 'It is/was + [FOCUS]', tone: 'mod' },
      { label: 'that / who + rest', tone: 'verb' },
    ],
    examples: [
      {
        ok: "It's honey, not sugar, that you should add to the cake.",
        note: 'Highlights a contrast concisely.',
      },
      {
        ok: 'What most beginners really want is calm daily practice.',
        note: 'What-cleft focuses attention right onto the final phrase.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'It was Neil Armstrong, not Buzz Aldrin,',
        after: 'walked on the Moon first.',
        options: ['who', 'which', 'what'],
        answer: 'who',
        explain: 'Focus on a person takes "who" or "that".',
      },
      {
        kind: 'choice',
        prompt: 'Which shifts strong focus onto "a long nap" cleanly?',
        options: [
          'What I really need right now is a long nap.',
          'What I really need is that a long nap.',
          'It needs a long nap right now.',
        ],
        answer: 'What I really need right now is a long nap.',
        explain: 'What-clause + singular "is" + focused noun phrase.',
      },
      {
        kind: 'order',
        words: ['What', 'counts', 'most', 'is', 'your', 'consistency.'],
        answer: 'What counts most is your consistency.',
        explain: 'What-cleft highlights "your consistency".',
      },
    ],
    chatPrompt: 'Emphasize what helps you focus best using "What I love is..." or "It\'s ... that...".',
    linkedSceneCode: 'L4-01',
  },
  {
    num: 88,
    code: 'G088',
    chapterId: 'g_pronouns_rel',
    cefr: 'C1',
    pdfPages: 'pp. 213–214',
    title: 'Inversion',
    subtitle: 'Dramatic formal fronting: Never, Seldom, Not only, No sooner',
    ruleSummary:
      'Reversing normal subject-auxiliary word order (inversion) adds formal drama after negative or restrictive adverbials placed at the very start of a sentence.',
    formulaTiles: [
      { label: 'Seldom / Hardly / Not only', tone: 'mod' },
      { label: 'Aux (had / did / have)', tone: 'aux' },
      { label: 'Subject + Main verb', tone: 'subj' },
    ],
    examples: [
      {
        ok: 'Hardly had it stopped raining when the children ran out to play.',
        bad: 'Hardly it had stopped raining...',
        note: 'Pair "Hardly ... when" and "No sooner ... than" with inverted auxiliary "had".',
      },
      {
        ok: 'Only after arriving did I realize I had left my umbrella.',
        note: 'Invert ONLY in the main clause ("did I realize"), not inside the first phrase.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'No sooner',
        after: 'I stepped onto the platform than the train pulled in.',
        options: ['had', 'did have', 'was'],
        answer: 'had',
        explain: 'Pattern: "No sooner had + subject + V3 + than...".',
      },
      {
        kind: 'fix',
        buggy: 'Seldom I have heard such a moving piano solo.',
        highlight: 'I have',
        options: ['have I', 'had me', 'did I have'],
        answer: 'have I',
        explain: 'Negative-leaning front adverb "Seldom" triggers auxiliary-subject inversion ("have I").',
      },
      {
        kind: 'order',
        words: ['Never', 'have', 'I', 'seen', 'such', 'stars.'],
        answer: 'Never have I seen such stars.',
        explain: 'Fronted "Never" + "have" + subject "I" + V3.',
      },
    ],
    chatPrompt: 'Write one formal C1 sentence starting with "Seldom have I..." or "Never have I...".',
    linkedSceneCode: 'L4-01',
  },
  {
    num: 89,
    code: 'G089',
    chapterId: 'g_pronouns_rel',
    cefr: 'B2',
    pdfPages: 'pp. 215–216',
    title: 'Ellipsis',
    subtitle: 'Dropping understood words smoothly to avoid repetition',
    ruleSummary:
      'Words can be omitted (ellipsis) after conjunctions like "and," "or," or "but," or at the end of clauses when the listener already understands the missing piece.',
    formulaTiles: [
      { label: 'Main clause', tone: 'subj' },
      { label: '+ and / but / or', tone: 'aux' },
      { label: '(Repeated subject/verb omitted)', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'Ella woke up before dawn and made herself a strong cup of coffee.',
        note: 'No need to repeat "she" right after "and" when both share the same subject.',
      },
      {
        ok: "I need to explain my plan to them, but I'm not sure how.",
        note: 'Drop the repeated rest ("...how [to explain it]") after question words like how, when, or why.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'We would love to visit Japan again soon, though we are not sure',
        after: '.',
        options: ['when', 'how doing', 'which time it'],
        answer: 'when',
        explain: 'Clean conversational ellipsis drops "[we can visit again]" right after "when".',
      },
      {
        kind: 'choice',
        prompt: 'Pick the sentence using smooth natural ellipsis:',
        options: [
          'They wanted to go surfing, but were too tired.',
          'They wanted surfing, but not to.',
          'He locked the door and he walked he upstairs.',
        ],
        answer: 'They wanted to go surfing, but were too tired.',
        explain: 'Same subject ("They") doesn\'t need repeating after "but".',
      },
      {
        kind: 'order',
        words: ['She', 'opened', 'the', 'window', 'and', 'smiled.'],
        answer: 'She opened the window and smiled.',
        explain: 'Coordinated verb ellipsis drops the second "she".',
      },
    ],
    chatPrompt: 'Combine two consecutive morning actions cleanly without repeating "I" twice.',
  },
  {
    num: 90,
    code: 'G090',
    chapterId: 'g_pronouns_rel',
    cefr: 'B2',
    pdfPages: 'pp. 217–219',
    title: 'Shortening infinitives',
    subtitle: 'Ending politely with "...to" (wanted to, used to, able to)',
    ruleSummary:
      'English avoids repeating full verb phrases by cutting an infinitive off right after "to" (like "I\'d love to", "couldn\'t afford to", or "there used to be").',
    formulaTiles: [
      { label: 'Verb / Aux (want / try / used / able)', tone: 'verb' },
      { label: '+ to.', tone: 'mod' },
    ],
    examples: [
      {
        ok: "I was going to buy new boots, but couldn't afford to.",
        bad: "but couldn't afford.",
        note: 'Keep the final "to" to point cleanly back to "buy new boots".',
      },
      {
        ok: "I tried to fix the leaky tap, but wasn't able to.",
        note: 'Very common after want, hope, try, need, used to, and be able to.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: '"Come join us for a walk!" — "Thanks, I\'d really love',
        after: '!"',
        options: ['to', 'so', 'for'],
        answer: 'to',
        explain: 'Never drop the little word "to" after "would love" or "want".',
      },
      {
        kind: 'fix',
        buggy: 'She doesn\'t play piano as much as she used.',
        highlight: 'used',
        options: ['used to', 'used be', 'was used'],
        answer: 'used to',
        explain: 'Leave "to" at the end ("as she used to").',
      },
      {
        kind: 'order',
        words: ['Please', 'stay', 'if', 'you', 'want', 'to.'],
        answer: 'Please stay if you want to.',
        explain: 'Shortened infinitive replaces "want to stay".',
      },
    ],
    chatPrompt: 'Reply to an invitation using "I\'d love to!" or "I tried to, but...".',
  },
  {
    num: 91,
    code: 'G091',
    chapterId: 'g_pronouns_rel',
    cefr: 'B2',
    pdfPages: 'pp. 220–221',
    title: 'Substitution',
    subtitle: 'Replacing repeated nouns and clauses with one, ones, so, or do',
    ruleSummary:
      'To avoid clunky repetition, English substitutes nouns with "one / ones" and whole positive/negative verb clauses with "so / not" or "do / did".',
    formulaTiles: [
      { label: 'Countable noun -> one / ones', tone: 'subj' },
      { label: 'Clause -> think so / hope so / does', tone: 'aux' },
    ],
    examples: [
      {
        ok: 'The laptops at work are slower than the ones in my study.',
        note: 'Use "one" for singular countable nouns and "ones" for plurals.',
      },
      {
        ok: '"Will the sunny weather hold?" — "I hope so!"',
        bad: '"I hope yes!"',
        note: 'After hope, think, suppose, and believe, replace "that + clause" with "so" (or "not").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'There aren\'t many cafés on Main Street, but there are quiet',
        after: 'by the river.',
        options: ['ones', 'one', 'them'],
        answer: 'ones',
        explain: 'Plural countable noun "cafés" takes plural substitute "ones".',
      },
      {
        kind: 'choice',
        prompt: 'Which answers politely without repeating a long sentence: "Is it going to rain?"',
        options: ['I hope not!', 'I hope no!', "I don't hope so!"],
        answer: 'I hope not!',
        explain: '"hope" forms negative clause substitution as "I hope not" (never "I don\'t hope so").',
      },
      {
        kind: 'order',
        words: ['Take', 'the', 'green', 'one', 'over', 'there.'],
        answer: 'Take the green one over there.',
        explain: 'Singular "one" avoids repeating the noun twice.',
      },
    ],
    chatPrompt: 'Answer two yes/no predictions using "I think so" and "I hope not".',
  },
  {
    num: 92,
    code: 'G092',
    chapterId: 'g_adj_adv',
    cefr: 'A2',
    pdfPages: 'pp. 222–224',
    title: 'Adjectives',
    subtitle: 'Natural adjective word order (Opinion -> Fact -> Material)',
    ruleSummary:
      'Adjectives describe nouns and usually appear right before them. When stacking multiple adjectives, opinion words come before size, age, color, origin, and material facts.',
    formulaTiles: [
      { label: 'Opinion (lovely)', tone: 'mod' },
      { label: 'Size/Age/Color', tone: 'subj' },
      { label: 'Origin/Material + Noun', tone: 'obj' },
    ],
    examples: [
      {
        ok: 'My friend gave me a beautiful gold necklace.',
        bad: 'a gold beautiful necklace',
        note: 'Put subjective opinions ("beautiful", "comfortable") BEFORE factual traits ("gold", "wooden").',
      },
      {
        ok: 'My grandma is knitting a dark-green woolen sweater.',
        note: 'Compound hyphenated adjectives connect two words into one clear modifier.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'We explored the',
        after: 'ruins on our trip to Mexico.',
        options: ['ancient Aztec', 'Aztec ancient', 'Aztecs ancient'],
        answer: 'ancient Aztec',
        explain: 'Age ("ancient") comes before origin ("Aztec"), and adjectives never take -s.',
      },
      {
        kind: 'choice',
        prompt: 'Pick the natural adjective stacking order:',
        options: [
          'a cozy little wooden cabin',
          'a wooden little cozy cabin',
          'a little wooden cozy cabin',
        ],
        answer: 'a cozy little wooden cabin',
        explain: 'Opinion ("cozy") -> Size ("little") -> Material ("wooden").',
      },
      {
        kind: 'order',
        words: ['She', 'bought', 'a', 'pretty', 'silk', 'scarf.'],
        answer: 'She bought a pretty silk scarf.',
        explain: 'Opinion ("pretty") precedes material ("silk").',
      },
    ],
    chatPrompt: 'Describe your favorite mug, sweater, or bag using two or three stacked adjectives!',
    linkedSceneCode: '35',
  },
  {
    num: 93,
    code: 'G093',
    chapterId: 'g_adj_adv',
    cefr: 'B2',
    pdfPages: 'pp. 225–227',
    title: 'Gradable and non-gradable adjectives',
    subtitle: 'Pairing "very tired" vs. "absolutely exhausted"',
    ruleSummary:
      'Gradable adjectives can scale from mild to strong (very cold, fairly good). Non-gradable extreme adjectives (freezing, ecstatic, spotless) pair with "absolutely" or "completely", NOT "very".',
    formulaTiles: [
      { label: 'Gradable: very / really / quite + cold', tone: 'subj' },
      { label: 'Extreme: absolutely / utterly + freezing', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'Ola is a very talented cook, and her dinner was absolutely delicious.',
        bad: 'Her dinner was very delicious / very starving.',
        note: 'Swap "very" out for "absolutely / completely / totally" before extreme adjectives.',
      },
      {
        ok: 'They were ecstatic when they won the tournament.',
        note: '"ecstatic" already means "extremely happy".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Step inside quickly—it is',
        after: 'freezing out on the balcony!',
        options: ['absolutely', 'very', 'slightly'],
        answer: 'absolutely',
        explain: '"freezing" is an extreme non-gradable adjective, so intensify with "absolutely".',
      },
      {
        kind: 'fix',
        buggy: 'After hiking 20 kilometers, I was very exhausted.',
        highlight: 'very',
        options: ['completely', 'a bit', 'slightly'],
        answer: 'completely',
        explain: '"exhausted" means utterly tired; use "completely" or "totally".',
      },
      {
        kind: 'order',
        words: ['It', 'was', 'boiling', 'hot', 'outside.'],
        answer: 'It was boiling hot outside.',
        explain: '"boiling hot" is an authentic non-gradable temperature collocation.',
      },
    ],
    chatPrompt: 'Upgrade two plain phrases ("very big", "very tired") to extreme pairs ("absolutely huge...").',
  },
  {
    num: 94,
    code: 'G094',
    chapterId: 'g_adj_adv',
    cefr: 'A2',
    pdfPages: 'pp. 228–231',
    title: 'Comparative adjectives',
    subtitle: 'Comparing two items cleanly with -er or more / less',
    ruleSummary:
      'Comparative adjectives compare two things. Short adjectives add "-er" (bigger, happier), longer adjectives take "more / less" before them, and irregulars use better / worse / farther.',
    formulaTiles: [
      { label: 'Short: adj + -er + than', tone: 'verb' },
      { label: 'Long: more / less + adj + than', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'Mount Everest is higher than K2.',
        note: 'Double single final consonants in CVC short words (big -> bigger, hot -> hotter).',
      },
      {
        ok: 'The autumn festival was better than I had expected.',
        bad: 'more better than',
        note: 'Never combine "more" with "-er" or "better" ("more taller" is always wrong).',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Our new house is much',
        after: 'than our old apartment.',
        options: ['larger', 'more large', 'largest'],
        answer: 'larger',
        explain: 'One-syllable "large" ending in -e adds just -r -> "larger".',
      },
      {
        kind: 'fix',
        buggy: 'Trains are often more comfortable that buses on long trips.',
        highlight: 'that',
        options: ['than', 'then', 'as'],
        answer: 'than',
        explain: 'Always spell the comparison link "than" (not "then" or "that").',
      },
      {
        kind: 'order',
        words: ["Ali's", 'new', 'car', 'is', 'faster.'],
        answer: "Ali's new car is faster.",
        explain: 'Implicit comparisons drop "than..." when the second item is obvious.',
      },
    ],
    chatPrompt: 'Compare two seasons or cities using three clean comparatives.',
  },
  {
    num: 95,
    code: 'G095',
    chapterId: 'g_adj_adv',
    cefr: 'B2',
    pdfPages: 'pp. 232–233',
    title: 'Two comparatives together',
    subtitle: 'Cause-effect trends: "The faster..., the more..."',
    ruleSummary:
      'Pairing two comparatives ("The ..., the ...") shows how one rising or falling change directly affects another.',
    formulaTiles: [
      { label: 'The + comparative clause,', tone: 'subj' },
      { label: 'the + comparative clause', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'The faster he drove, the more nervous the passengers felt.',
        note: 'Put the comparative right after "The" in both halves.',
      },
      {
        ok: 'The more I practice speaking, the easier it becomes.',
        note: 'Can also show a steady trend by repeating "-er and -er" ("warmer and warmer").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The more responsibility she takes on,',
        after: 'confident she grows.',
        options: ['the more', 'more', 'as more'],
        answer: 'the more',
        explain: 'Balance both halves cleanly with "The..., the...".',
      },
      {
        kind: 'choice',
        prompt: 'Which shows something gradually getting better over time?',
        options: [
          'Her watercolor paintings are getting better and better.',
          'Her watercolor paintings get more good and more good.',
          'The gooder she paints, the best.',
        ],
        answer: 'Her watercolor paintings are getting better and better.',
        explain: 'Double comparative ("better and better") shows continuous improvement.',
      },
      {
        kind: 'order',
        words: ['The', 'sooner', 'we', 'leave,', 'the', 'better.'],
        answer: 'The sooner we leave, the better.',
        explain: 'Short idiomatic double-comparative.',
      },
    ],
    chatPrompt: 'Share a study rule like "The more you read, the better...".',
  },
  {
    num: 96,
    code: 'G096',
    chapterId: 'g_adj_adv',
    cefr: 'B1',
    pdfPages: 'pp. 234–235',
    title: '“As... as” comparisons',
    subtitle: 'Describing equality, inequality, and multiples neatly',
    ruleSummary:
      'Use "(not) as + base adjective/adverb + as" to compare things that are equal or unequal, adding modifiers like "nearly" or "twice" to refine the gap.',
    formulaTiles: [
      { label: '(not / twice / nearly)', tone: 'mod' },
      { label: 'as + Base Adj/Adv + as', tone: 'aux' },
    ],
    examples: [
      {
        ok: 'This wool coat is twice as expensive as the cotton jacket.',
        bad: 'twice as more expensive as',
        note: 'Inside "as ... as", always keep the plain base adjective ("tall", "expensive"), never -er.',
      },
      {
        ok: 'The exam results were not nearly as stressful as we feared.',
        note: '"not as ... as" softens a contrast naturally.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'I hope the sequel movie is as',
        after: 'as the first book.',
        options: ['good', 'better', 'best'],
        answer: 'good',
        explain: 'Keep base adjective "good" sandwiched between "as ... as".',
      },
      {
        kind: 'fix',
        buggy: 'Morning trains are almost as faster as flying.',
        highlight: 'faster',
        options: ['fast', 'fastest', 'more fast'],
        answer: 'fast',
        explain: 'Drop "-er" inside "as ... as" comparisons.',
      },
      {
        kind: 'order',
        words: ['Your', 'pasta', 'tastes', 'just', 'as', 'great.'],
        answer: 'Your pasta tastes just as great.',
        explain: '"just as..." expresses crisp equality.',
      },
    ],
    chatPrompt: 'Compare two foods or apps using "is as good as..." or "isn\'t quite as fast as...".',
  },
  {
    num: 97,
    code: 'G097',
    chapterId: 'g_adj_adv',
    cefr: 'A2',
    pdfPages: 'pp. 236–239',
    title: 'Superlative adjectives',
    subtitle: 'Highlighting extremes: the tallest, the best, the most',
    ruleSummary:
      'Superlative adjectives compare three or more items to point out extremes. Always include "the" before "-est" or "most / least" + base adjective.',
    formulaTiles: [
      { label: 'the + short adj + -est', tone: 'verb' },
      { label: 'the + most / least + long adj', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'The Eiffel Tower was once the tallest structure on Earth.',
        note: 'Add "the" + -est on one-syllable words ("strangest", "tallest") and drop -y -> -iest ("busiest").',
      },
      {
        ok: 'The pianist played the most beautiful music I had ever heard.',
        note: 'Notice "ever" with present/past perfect naturally pairs with superlatives.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Parrots are among the',
        after: 'birds on our planet.',
        options: ['most intelligent', 'more intelligent', 'intelligentest'],
        answer: 'most intelligent',
        explain: 'Long adjectives form superlatives with "(the) most + adjective".',
      },
      {
        kind: 'fix',
        buggy: 'Pablo has the strange taste in cinema in our whole class.',
        highlight: 'strange',
        options: ['strangest', 'more strange', 'stranger'],
        answer: 'strangest',
        explain: 'Comparing across "our whole class" requires superlative "the strangest".',
      },
      {
        kind: 'order',
        words: ['This', 'is', 'the', 'best', 'tea', 'here.'],
        answer: 'This is the best tea here.',
        explain: 'Irregular superlative of good = the best.',
      },
    ],
    chatPrompt: 'Name the best film you watched or tastiest meal you ate this year using a superlative!',
  },
  {
    num: 98,
    code: 'G098',
    chapterId: 'g_adj_adv',
    cefr: 'A2',
    pdfPages: 'pp. 240–241',
    title: 'Adverbs of manner',
    subtitle: 'Saying HOW an action happens (quietly, happily, well)',
    ruleSummary:
      'Adverbs of manner describe how an action is done. Most add "-ly" to an adjective (quiet -> quietly, happy -> happily), while a few stay irregular (well, fast, hard).',
    formulaTiles: [
      { label: 'Verb (+ object)', tone: 'verb' },
      { label: 'Adverb (-ly / well / fast)', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'Tim kindly helped Jo carry her bags upstairs.',
        note: 'Adverbs can go neatly before the main verb or right after the object ("drove carefully").',
      },
      {
        ok: 'Elena speaks three languages really well.',
        bad: 'Elena speaks three languages really good.',
        note: '"good" is an adjective; use adverb "well" to describe verbs like speak/play/cook!',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The kids played',
        after: 'with their puppy in the yard.',
        options: ['happily', 'happy', 'happyly'],
        answer: 'happily',
        explain: 'Adjectives ending in consonant + -y change y to i before -ly ("happily").',
      },
      {
        kind: 'fix',
        buggy: 'She cooked dinner very good for all the guests.',
        highlight: 'good',
        options: ['well', 'bestly', 'goodly'],
        answer: 'well',
        explain: 'To describe HOW she cooked, use adverb "well".',
      },
      {
        kind: 'order',
        words: ['It', 'started', 'to', 'rain', 'very', 'heavily.'],
        answer: 'It started to rain very heavily.',
        explain: 'Degree adverb "very" modifies manner adverb "heavily".',
      },
    ],
    chatPrompt: 'Describe two daily actions you try to do calmly, quickly, or carefully.',
    linkedSceneCode: '45',
  },
  {
    num: 99,
    code: 'G099',
    chapterId: 'g_adj_adv',
    cefr: 'B1',
    pdfPages: 'pp. 242–243',
    title: 'Comparative and superlative adverbs',
    subtitle: 'More fluently, harder, and the most carefully',
    ruleSummary:
      'Adverbs compare actions using "more / most" for most "-ly" adverbs ("more fluently") and "-er / -est" for short irregular adverbs ("harder", "faster", "earlier").',
    formulaTiles: [
      { label: '-ly adverbs: more / the most + adv', tone: 'mod' },
      { label: 'Short/irregular: harder / better / earlier', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Carlo speaks English more fluently than he speaks German.',
        note: 'Adverbs ending in -ly always use "more / most", never "-lier".',
      },
      {
        ok: 'You have been practicing harder since joining the orchestra.',
        note: 'Short adverbs without -ly ("hard", "fast", "early") take -er / -est.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Ola performed the',
        after: 'beautifully of all the violinists.',
        options: ['most', 'more', 'very'],
        answer: 'most',
        explain: '"of all..." triggers superlative "(the) most beautifully".',
      },
      {
        kind: 'fix',
        buggy: 'Could you drive slightlier slower near the crosswalk?',
        highlight: 'slightlier slower',
        options: ['slightly slower', 'more slowlier', 'slowerly'],
        answer: 'slightly slower',
        explain: 'Drop "-lier"; use degree adverb "slightly" + comparative "slower".',
      },
      {
        kind: 'order',
        words: ['She', 'arrived', 'earlier', 'than', 'the', 'rest.'],
        answer: 'She arrived earlier than the rest.',
        explain: '"early" changes y -> ier ("earlier").',
      },
    ],
    chatPrompt: 'Mention one skill you do better or faster now than last year.',
  },
  {
    num: 100,
    code: 'G100',
    chapterId: 'g_adj_adv',
    cefr: 'B1',
    pdfPages: 'pp. 244–246',
    title: 'Adverbs of degree',
    subtitle: 'Dialing intensity up or down (slightly, fairly, extremely)',
    ruleSummary:
      'Adverbs of degree sit right before adjectives, verbs, or other adverbs to strengthen (extremely, very) or soften (slightly, fairly, rather) meaning.',
    formulaTiles: [
      { label: 'Soft: slightly / fairly / a bit', tone: 'aux' },
      { label: 'Strong: very / really / extremely', tone: 'mod' },
      { label: '+ Adjective / Adverb', tone: 'subj' },
    ],
    examples: [
      {
        ok: 'The two hand-painted vases were only slightly different.',
        note: '"slightly" softens differences politely.',
      },
      {
        ok: "Juan's almond cake was extremely popular—everyone asked for seconds.",
        note: '"really" is super flexible because it pairs with both gradable AND extreme adjectives!',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Hold on, the coffee is',
        after: 'hot right now—give it a minute.',
        options: ['extremely', 'a bit of', 'mostly'],
        answer: 'extremely',
        explain: 'High-degree adverb "extremely" sits right before gradable "hot".',
      },
      {
        kind: 'choice',
        prompt: 'Which smoothly reduces strength before an adjective?',
        options: [
          'The train was slightly delayed because of fog.',
          'The train was absolutely slightly delayed.',
          'The train was delayed extremely quite.',
        ],
        answer: 'The train was slightly delayed because of fog.',
        explain: 'Never stack two degree adverbs together like "absolutely slightly".',
      },
      {
        kind: 'order',
        words: ['We', 'are', 'fairly', 'ready', 'to', 'present.'],
        answer: 'We are fairly ready to present.',
        explain: 'Put "fairly" before adjective "ready".',
      },
    ],
    chatPrompt: 'Rate today\'s energy and your progress using "slightly", "fairly", or "extremely".',
    linkedSceneCode: '46',
  },
];
