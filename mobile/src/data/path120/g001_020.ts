import type { GrammarLevelUnit } from './types';

export const UNITS_G001_020: GrammarLevelUnit[] = [
  {
    num: 1,
    code: 'G001',
    chapterId: 'g_present',
    cefr: 'A1',
    pdfPages: 'pp. 8–10',
    title: 'The present simple',
    subtitle: 'Facts, routines, and repeated habits',
    ruleSummary:
      'The present simple is used to make simple statements of fact, to talk about things that happen repeatedly, and to describe things that are always true.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'Base verb (+ -s / -es)', tone: 'verb' },
      { label: 'Object / Time', tone: 'time' },
    ],
    examples: [
      {
        ok: 'Tony makes a huge breakfast for his family on Sundays.',
        bad: 'Tony make a huge breakfast on Sundays.',
        note: 'Add -s or -es after he, she, it, or a singular name.',
      },
      {
        ok: 'I usually eat my lunch at 1pm at an Italian restaurant.',
        note: 'Use the base verb with I, you, we, and they.',
      },
      {
        ok: 'Mary teaches French at a college.',
        note: 'Verbs ending in -ch, -sh, -ss, or -o take -es (teaches, goes).',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Fiona',
        after: 'her friends at a cafe on Thursday evenings.',
        options: ['meets', 'meet', 'meeting'],
        answer: 'meets',
        explain: 'Fiona is a singular third-person subject (she), so add -s: meets.',
      },
      {
        kind: 'fix',
        buggy: 'Jane brush her hair every morning.',
        highlight: 'brush',
        options: ['brushes', 'brushs', 'brushing'],
        answer: 'brushes',
        explain: 'Verbs ending in -sh add -es for he/she/it: brushes.',
      },
      {
        kind: 'order',
        words: ['We', 'sometimes', 'play', 'tennis', 'on', 'Saturdays.'],
        answer: 'We sometimes play tennis on Saturdays.',
        explain: 'Place frequency adverbs like "sometimes" before the main verb.',
      },
    ],
    chatPrompt: 'Tell a friend three things you usually do on Sundays using the present simple.',
    linkedSceneCode: '13',
  },
  {
    num: 2,
    code: 'G002',
    chapterId: 'g_present',
    cefr: 'A1',
    pdfPages: 'pp. 11–13',
    title: 'The present simple negative',
    subtitle: 'Using is/are not and do not / does not',
    ruleSummary:
      'To make negative sentences using "be" in the present simple, "not" is added after the verb. For other verbs, the auxiliary verb "do not" or "does not" is used.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: "do not / does not (don't / doesn't)", tone: 'aux' },
      { label: 'Base verb', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'My dad is not American.',
        bad: 'My dad does not be American.',
        note: 'With "be", add not straight after am / is / are.',
      },
      {
        ok: "Selma doesn't work in the library.",
        bad: "Selma doesn't works in the library.",
        note: 'Never add -s to the main verb after doesn’t!',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'You',
        after: 'work in the library.',
        options: ['do not', 'does not', 'are not'],
        answer: 'do not',
        explain: 'Use "do not" (don\'t) before an action verb with you/we/they.',
      },
      {
        kind: 'choice',
        prompt: 'Choose the correct negative sentence:',
        options: [
          "He doesn't drive to college.",
          "He doesn't drives to college.",
          'He not drive to college.',
        ],
        answer: "He doesn't drive to college.",
        explain: 'After "doesn\'t", always return the main verb to its base form.',
      },
      {
        kind: 'order',
        words: ['We', 'are', 'not', 'from', 'New', 'Zealand.'],
        answer: 'We are not from New Zealand.',
        explain: 'Place "not" right after "are" when "be" is the main verb.',
      },
    ],
    chatPrompt: 'Share two habits you do NOT do during the week using don\'t or doesn\'t.',
    linkedSceneCode: '15',
  },
  {
    num: 3,
    code: 'G003',
    chapterId: 'g_present',
    cefr: 'A1',
    pdfPages: 'pp. 14–15',
    title: 'Present simple questions',
    subtitle: 'Inverting be and adding Do / Does',
    ruleSummary:
      'Questions in the present simple with "be" are formed by swapping the verb and subject. For other verbs, the auxiliary verb "do" or "does" must be added before the subject.',
    formulaTiles: [
      { label: 'Do / Does', tone: 'aux' },
      { label: 'Subject', tone: 'subj' },
      { label: 'Base verb', tone: 'verb' },
      { label: 'Rest?', tone: 'obj' },
    ],
    examples: [
      {
        ok: 'Are your dogs friendly?',
        bad: 'Do your dogs are friendly?',
        note: 'With "be", simply swap verb and subject.',
      },
      {
        ok: 'Does Laura have a brother?',
        bad: 'Does Laura has a brother?',
        note: 'With he/she/it, start with Does + base verb (have, not has).',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: '',
        after: 'the restaurant serve fish?',
        options: ['Does', 'Do', 'Is'],
        answer: 'Does',
        explain: '"The restaurant" is singular (it), so start with "Does".',
      },
      {
        kind: 'fix',
        buggy: 'Where does your mother works?',
        highlight: 'works',
        options: ['work', 'working', 'to work'],
        answer: 'work',
        explain: 'Use base verb "work" after "does".',
      },
      {
        kind: 'order',
        words: ['What', 'time', 'do', 'you', 'get', 'up?'],
        answer: 'What time do you get up?',
        explain: 'Question phrase -> auxiliary "do" -> subject "you" -> main verb.',
      },
    ],
    chatPrompt: 'Ask your friend two present simple questions starting with Do or Does.',
    linkedSceneCode: '17',
  },
  {
    num: 4,
    code: 'G004',
    chapterId: 'g_present',
    cefr: 'A1',
    pdfPages: 'pp. 16–19',
    title: 'The present continuous',
    subtitle: 'Actions happening right now',
    ruleSummary:
      'The present continuous is used to talk about continued actions that are happening in the present moment. It is formed with "be" and a present participle.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'am / is / are', tone: 'aux' },
      { label: 'Verb + -ing', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Michelle is visiting a gallery right now.',
        bad: 'Michelle visiting a gallery right now.',
        note: 'Always include am / is / are before the -ing participle.',
      },
      {
        ok: 'Martin is cooking dinner for his family.',
        note: 'Double final consonants in short CVC verbs (sit -> sitting, run -> running).',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Matilda',
        after: 'a travel book about Brazil.',
        options: ['is reading', 'reads', 'am reading'],
        answer: 'is reading',
        explain: 'Use "is + -ing" for something Matilda is doing right now.',
      },
      {
        kind: 'fix',
        buggy: 'They is hiking in the mountains today.',
        highlight: 'is',
        options: ['are', 'am', 'be'],
        answer: 'are',
        explain: 'Plural subject "They" takes "are".',
      },
      {
        kind: 'order',
        words: ['You', 'are', 'wearing', 'a', 'red', 'dress.'],
        answer: 'You are wearing a red dress.',
        explain: 'Subject + "are" + -ing participle + object.',
      },
    ],
    chatPrompt: 'Describe what you and people near you are doing at this exact moment.',
    linkedSceneCode: '04',
  },
  {
    num: 5,
    code: 'G005',
    chapterId: 'g_present',
    cefr: 'A1',
    pdfPages: 'pp. 20–23',
    title: 'Present tenses overview',
    subtitle: 'Choosing between simple habits and now',
    ruleSummary:
      'The present simple and present continuous are used in different situations. There are different ways to form questions and negatives with these tenses.',
    formulaTiles: [
      { label: 'Routine -> Simple', tone: 'time' },
      { label: 'Right now -> -ing', tone: 'verb' },
      { label: 'States -> usually Simple', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'Brendan loves watching comedies on TV in the evenings.',
        bad: 'Brendan is loving comedies on TV.',
        note: 'State verbs like love, know, hate, and want usually stay in present simple.',
      },
      {
        ok: 'Is Dimitri still building the garage wall?',
        note: 'Temporary ongoing projects use present continuous.',
      },
    ],
    drills: [
      {
        kind: 'choice',
        prompt: 'Choose the natural sentence for a general dislike:',
        options: [
          "Joao doesn't like dogs.",
          "Joao isn't liking dogs.",
          'Joao no likes dogs.',
        ],
        answer: "Joao doesn't like dogs.",
        explain: '"Like" describes a permanent feeling, so use present simple.',
      },
      {
        kind: 'gap',
        before: 'Quiet please! The chef',
        after: 'the soup.',
        options: ['is tasting', 'tastes', 'taste'],
        answer: 'is tasting',
        explain: 'When "taste" is a deliberate action happening right now, continuous fits.',
      },
      {
        kind: 'order',
        words: ['Is', 'she', 'working', 'from', 'home', 'today?'],
        answer: 'Is she working from home today?',
        explain: '"Today" signals a temporary situation in progress.',
      },
    ],
    chatPrompt: 'Compare one daily routine you always do with one thing you are doing today only.',
    linkedSceneCode: '12',
  },
  {
    num: 6,
    code: 'G006',
    chapterId: 'g_present',
    cefr: 'A1',
    pdfPages: 'pp. 24–25',
    title: 'Imperatives',
    subtitle: 'Commands, directions, warnings, and requests',
    ruleSummary:
      'Imperatives are used to give commands or to make requests. They can also be used to give warnings or directions.',
    formulaTiles: [
      { label: '(Do not / Don’t)', tone: 'aux' },
      { label: 'Base verb', tone: 'verb' },
      { label: 'Object / Direction', tone: 'obj' },
    ],
    examples: [
      {
        ok: 'Turn right at the crossroads.',
        bad: 'You turning right at the crossroads.',
        note: 'Imperatives drop the subject and start straight with the base verb.',
      },
      {
        ok: "Don't sit there! It's Andrew's chair.",
        note: 'Put Don’t / Do not before the verb for negative warnings.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: '',
        after: 'careful on the wet floor!',
        options: ['Be', 'Being', 'Is'],
        answer: 'Be',
        explain: 'Even for adjectives, imperatives use base verb "Be" without a subject.',
      },
      {
        kind: 'choice',
        prompt: 'Which is a polite imperative direction?',
        options: [
          'Take the second road on the right.',
          'Takes the second road on the right.',
          'Taking the second road on the right.',
        ],
        answer: 'Take the second road on the right.',
        explain: 'Start directions directly with the base verb "Take".',
      },
      {
        kind: 'order',
        words: ["Don't", 'forget', 'your', 'umbrella', 'today.'],
        answer: "Don't forget your umbrella today.",
        explain: 'Negative imperatives begin with "Don\'t" + base verb.',
      },
    ],
    chatPrompt: 'Give clear directions from your front door to the nearest bus stop using imperatives.',
    linkedSceneCode: '23',
  },
  {
    num: 7,
    code: 'G007',
    chapterId: 'g_past',
    cefr: 'A1',
    pdfPages: 'pp. 26–29',
    title: 'The past simple',
    subtitle: 'Finished actions at a clear past time',
    ruleSummary:
      'The past simple is used to talk about completed actions that happened at a fixed time in the past. It is the most commonly used past tense in English.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'Past verb (-ed / irregular)', tone: 'verb' },
      { label: 'Yesterday / Ago / Last', tone: 'time' },
    ],
    examples: [
      {
        ok: 'We played football in the afternoon.',
        note: 'Regular verbs add -ed (play -> played, dance -> danced).',
      },
      {
        ok: 'Terry usually takes the metro, but yesterday he walked instead.',
        bad: 'Yesterday he take the train.',
        note: 'Irregular verbs change form completely (go -> went, buy -> bought, eat -> ate).',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'After dinner, Alex',
        after: 'a movie on TV.',
        options: ['watched', 'watch', 'watching'],
        answer: 'watched',
        explain: 'Regular verb "watch" takes -ed for a completed past event.',
      },
      {
        kind: 'fix',
        buggy: 'She buyed a jacket yesterday afternoon.',
        highlight: 'buyed',
        options: ['bought', 'buys', 'buying'],
        answer: 'bought',
        explain: '"Buy" is irregular in the past simple: bought.',
      },
      {
        kind: 'order',
        words: ['I', 'visited', 'my', 'parents', 'last', 'Sunday.'],
        answer: 'I visited my parents last Sunday.',
        explain: 'Subject + past simple verb + object + finished time marker.',
      },
    ],
    chatPrompt: 'Tell a friend three finished things you did yesterday using past simple verbs.',
    linkedSceneCode: '14',
  },
  {
    num: 8,
    code: 'G008',
    chapterId: 'g_past',
    cefr: 'A1',
    pdfPages: 'pp. 30–31',
    title: 'The past simple negative',
    subtitle: 'Saying what did not happen in the past',
    ruleSummary:
      'The past simple negative is used to talk about things that did not happen in the past. It is always formed the same way, unless the main verb is "be."',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: "did not / didn't", tone: 'aux' },
      { label: 'Base verb', tone: 'verb' },
    ],
    examples: [
      {
        ok: "Emily didn't go to the party because she felt tired.",
        bad: "Emily didn't went to the party.",
        note: 'Keep the main verb in base form after didn’t (didn’t go, not didn’t went).',
      },
      {
        ok: "I wasn't upset, even though the bus was late.",
        note: 'With "be", use was not (wasn’t) or were not (weren’t) — never didn’t be.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The car cost too much, so we',
        after: 'it.',
        options: ["didn't buy", "didn't bought", "weren't buy"],
        answer: "didn't buy",
        explain: 'Use didn\'t + base form "buy".',
      },
      {
        kind: 'choice',
        prompt: 'Which past negative uses "be" correctly?',
        options: [
          "They weren't ready for the test.",
          "They didn't be ready for the test.",
          "They wasn't ready for the test.",
        ],
        answer: "They weren't ready for the test.",
        explain: 'Plural "They" pairs with "weren\'t".',
      },
      {
        kind: 'order',
        words: ['My', 'uncle', "didn't", 'enjoy', 'the', 'film.'],
        answer: "My uncle didn't enjoy the film.",
        explain: 'Subject + "didn\'t" + base verb + object.',
      },
    ],
    chatPrompt: 'Message someone about two things you planned yesterday but didn\'t end up doing.',
  },
  {
    num: 9,
    code: 'G009',
    chapterId: 'g_past',
    cefr: 'A1',
    pdfPages: 'pp. 32–33',
    title: 'Past simple questions',
    subtitle: 'Asking about past events with Did / Was / Were',
    ruleSummary:
      'Questions in the past simple are formed using "did." For past simple questions with "be," the subject and the verb "was" or "were" are swapped around.',
    formulaTiles: [
      { label: '(Wh-)', tone: 'mod' },
      { label: 'Did', tone: 'aux' },
      { label: 'Subject', tone: 'subj' },
      { label: 'Base verb?', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Did Sam buy a new car last week?',
        bad: 'Did Sam bought a new car?',
        note: 'Past time sits in "Did", so the main verb returns to base form.',
      },
      {
        ok: 'How was your band practice yesterday?',
        note: 'Swap was/were and the subject when the verb is "be".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Did they',
        after: 'all the orange juice?',
        options: ['drink', 'drank', 'drunk'],
        answer: 'drink',
        explain: 'Always follow "Did + subject" with the base verb "drink".',
      },
      {
        kind: 'fix',
        buggy: 'Was you very tired after the island hike?',
        highlight: 'Was',
        options: ['Were', 'Did', 'Are'],
        answer: 'Were',
        explain: '"You" always takes "Were" in the past simple.',
      },
      {
        kind: 'order',
        words: ['Did', 'Peter', 'take', 'a', 'shower', 'earlier?'],
        answer: 'Did Peter take a shower earlier?',
        explain: 'Did + subject + base verb + object + past time.',
      },
    ],
    chatPrompt: 'Ask a classmate two "Did you..." questions about their last weekend.',
  },
  {
    num: 10,
    code: 'G010',
    chapterId: 'g_past',
    cefr: 'A2',
    pdfPages: 'pp. 34–35',
    title: 'The past continuous',
    subtitle: 'Actions in progress at a past moment',
    ruleSummary:
      'The past continuous is used in English to talk about actions or events that were in progress at some time in the past. It is formed with "was" or "were" and a present participle.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'was / were', tone: 'aux' },
      { label: 'Verb + -ing', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'I was mowing the lawn when you tried to call.',
        note: 'Combine ongoing past continuous ("was mowing") with a sudden past simple event ("tried").',
      },
      {
        ok: 'When I met Tracy yesterday, she was wearing a lovely dress.',
        bad: 'When I met Tracy, she wearing a lovely dress.',
        note: 'Never omit was/were before the -ing verb.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'We',
        after: 'on the beach when it started to rain.',
        options: ['were sunbathing', 'was sunbathing', 'sunbathed'],
        answer: 'were sunbathing',
        explain: '"We" takes "were" + -ing for the background action in progress.',
      },
      {
        kind: 'choice',
        prompt: 'Which sets the background scene for a sudden event?',
        options: [
          'They were decorating the hall when the lights went out.',
          'They decorated the hall when the lights were going out.',
          'They was decorating when the lights went out.',
        ],
        answer: 'They were decorating the hall when the lights went out.',
        explain: 'Ongoing background = past continuous; short interruption = past simple.',
      },
      {
        kind: 'order',
        words: ['This', 'time', 'yesterday', 'we', 'were', 'flying.'],
        answer: 'This time yesterday we were flying.',
        explain: 'A specific past point + "were" + -ing.',
      },
    ],
    chatPrompt: 'Tell a friend what you were doing at 8 p.m. last night.',
  },
  {
    num: 11,
    code: 'G011',
    chapterId: 'g_past',
    cefr: 'A2',
    pdfPages: 'pp. 36–39',
    title: 'The present perfect simple',
    subtitle: 'Past actions with results or relevance now',
    ruleSummary:
      'The present perfect simple is used to talk about events in the recent past that still have an effect on the present moment. It is formed with "have" and a past participle.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'have / has', tone: 'aux' },
      { label: 'Past participle (V3)', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Daria has baked a delicious cake for everyone at the office.',
        note: 'Result right now: the fresh cake is on the table!',
      },
      {
        ok: 'I visited Paris in 2022.',
        bad: 'I have visited Paris in 2022.',
        note: 'Use past simple—not present perfect—with finished past times like "in 2022" or "yesterday".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'My parents',
        after: 'to buy a little cottage in the country.',
        options: ['have decided', 'has decided', 'are decided'],
        answer: 'have decided',
        explain: 'Plural "parents" takes "have" + past participle "decided".',
      },
      {
        kind: 'fix',
        buggy: 'Ola has took the day off and gone to the gallery.',
        highlight: 'took',
        options: ['taken', 'take', 'taking'],
        answer: 'taken',
        explain: 'Use the V3 past participle "taken" after has/have.',
      },
      {
        kind: 'order',
        words: ['Have', 'you', 'ever', 'tried', 'mango', 'lassi?'],
        answer: 'Have you ever tried mango lassi?',
        explain: 'Life-experience question: Have + subject + ever + V3.',
      },
    ],
    chatPrompt: 'Ask a friend a "Have you ever..." question and share one new skill you have learned recently.',
  },
  {
    num: 12,
    code: 'G012',
    chapterId: 'g_past',
    cefr: 'B1',
    pdfPages: 'pp. 40–41',
    title: 'The present perfect continuous',
    subtitle: 'Ongoing recent activity with visible results',
    ruleSummary:
      'The present perfect continuous is used to talk about a continuing activity in the past that still has an effect on the present moment. It usually refers to the recent past.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'have / has been', tone: 'aux' },
      { label: 'Verb + -ing', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Val has been learning to dance tango for six months.',
        note: 'Emphasizes duration from the past right up to now ("for", "since").',
      },
      {
        ok: 'You look exhausted! Have you been running?',
        note: 'Connects visible present evidence ("out of breath") to recent continuous effort.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Jess',
        after: 'all morning and her trainers are muddy.',
        options: ['has been jogging', 'has jogged be', 'is jogging since'],
        answer: 'has been jogging',
        explain: 'Recent continuous effort leaving visible evidence takes "has been + -ing".',
      },
      {
        kind: 'choice',
        prompt: 'Choose the right duration phrase:',
        options: [
          'Have you been living here for five years?',
          'Have you living here for five years?',
          'Are you living here since five years?',
        ],
        answer: 'Have you been living here for five years?',
        explain: 'Use "have/has been + -ing" with "for + length of time".',
      },
      {
        kind: 'order',
        words: ["I've", 'been', 'practising', 'English', 'since', 'March.'],
        answer: "I've been practising English since March.",
        explain: 'I\'ve been + -ing + "since" + starting point.',
      },
    ],
    chatPrompt: 'Tell someone one hobby or language you have been practising for months.',
  },
  {
    num: 13,
    code: 'G013',
    chapterId: 'g_past',
    cefr: 'B1',
    pdfPages: 'pp. 42–43',
    title: 'The past perfect simple',
    subtitle: 'An earlier past event before another past event',
    ruleSummary:
      'English uses the past perfect simple with the past simple to talk about two or more events that happened at different times in the past.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'had', tone: 'aux' },
      { label: 'Past participle (V3)', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'The play had already started by the time we arrived at the theater.',
        note: 'Event 1 (earlier): had started. Event 2 (later): arrived.',
      },
      {
        ok: "I hadn't eaten Indian food before, so everything tasted exciting.",
        note: 'Negative uses hadn’t + V3.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Justin called his sister, but she',
        after: 'to bed already.',
        options: ['had gone', 'went has', 'was gone'],
        answer: 'had gone',
        explain: 'Going to bed happened earlier than the phone call, so use "had gone".',
      },
      {
        kind: 'fix',
        buggy: 'She was happy because she had win the medal.',
        highlight: 'win',
        options: ['won', 'winning', 'wins'],
        answer: 'won',
        explain: '"Had" must be followed by past participle "won".',
      },
      {
        kind: 'order',
        words: ['When', 'I', 'arrived,', 'the', 'train', 'had', 'left.'],
        answer: 'When I arrived, the train had left.',
        explain: '"had left" marks the action completed prior to arrival.',
      },
    ],
    chatPrompt: 'Describe a moment you arrived somewhere and something had already happened.',
    linkedSceneCode: 'L3-02',
  },
  {
    num: 14,
    code: 'G014',
    chapterId: 'g_past',
    cefr: 'B2',
    pdfPages: 'pp. 44–45',
    title: 'The past perfect continuous',
    subtitle: 'Ongoing action before a second past moment',
    ruleSummary:
      'English uses the past perfect continuous to describe an ongoing action in the past before another past event or time.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'had been', tone: 'aux' },
      { label: 'Verb + -ing', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Maya had been working here for five years when I started.',
        note: 'Shows duration up to a specific point in the past.',
      },
      {
        ok: 'It had been raining for a week before the sun finally came out.',
        bad: 'It was raining for a week before the sun came out.',
        note: 'Add "had been + -ing" whenever you measure how long before a past event.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'I got sunburned because I',
        after: 'in the sun all day.',
        options: ['had been lying', 'was lied', 'have been lying'],
        answer: 'had been lying',
        explain: 'Cause leading up to a past result takes "had been lying".',
      },
      {
        kind: 'choice',
        prompt: 'Pick the sentence showing duration before a past transition:',
        options: [
          'Vlad had been studying English for a year when he moved.',
          'Vlad is studying English for a year when he moved.',
          'Vlad had studied been English before he moved.',
        ],
        answer: 'Vlad had been studying English for a year when he moved.',
        explain: '"had been studying" connects the 1-year period up to moving.',
      },
      {
        kind: 'order',
        words: ['We', 'had', 'been', 'waiting', 'an', 'hour.'],
        answer: 'We had been waiting an hour.',
        explain: 'Subject + "had been" + -ing participle + duration.',
      },
    ],
    chatPrompt: 'Mention something you had been doing for a while before a change happened.',
  },
  {
    num: 15,
    code: 'G015',
    chapterId: 'g_past',
    cefr: 'B1',
    pdfPages: 'pp. 46–47',
    title: '“Used to” and “would”',
    subtitle: 'Repeated past habits and old states',
    ruleSummary:
      'English uses "used to" and "would" to talk about repeated actions or states in the past that no longer happen now.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'used to / would', tone: 'aux' },
      { label: 'Base verb', tone: 'verb' },
    ],
    examples: [
      {
        ok: "I used to live in London, but I moved to Paris 10 years ago.",
        bad: 'I would live in London 10 years ago.',
        note: 'Use "used to" (not "would") for past states like living, being, or owning.',
      },
      {
        ok: 'When I was a teenager, I would go fishing on Saturdays.',
        note: 'Both "would" and "used to" work nicely for repeated past actions.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'There',
        after: 'any factories here—only green meadows.',
        options: ["didn't use to be", "didn't used to be", "wouldn't be"],
        answer: "didn't use to be",
        explain: 'Notice spelling in negatives/questions: "didn\'t use to" drops the -d.',
      },
      {
        kind: 'choice',
        prompt: 'Which is correct for an old childhood state?',
        options: [
          'When I was young, I used to have a red bike.',
          'When I was young, I would have a red bike.',
          'When I was young, I am used to have a bike.',
        ],
        answer: 'When I was young, I used to have a red bike.',
        explain: 'Possession ("have") is a state, so use "used to".',
      },
      {
        kind: 'order',
        words: ['When', 'we', 'worked,', 'we', 'would', 'walk.'],
        answer: 'When we worked, we would walk.',
        explain: '"would" expresses a fond repeated past routine.',
      },
    ],
    chatPrompt: 'Tell a friend one food or game you used to love when you were 10.',
  },
  {
    num: 16,
    code: 'G016',
    chapterId: 'g_past',
    cefr: 'B1',
    pdfPages: 'pp. 48–51',
    title: 'Past tenses review',
    subtitle: 'Selecting the exact past aspect in stories',
    ruleSummary:
      'There are six common ways to talk about the past in English. Choosing between simple, continuous, and perfect tenses clarifies exact order and duration.',
    formulaTiles: [
      { label: 'Event -> Past simple', tone: 'verb' },
      { label: 'In progress -> was/were -ing', tone: 'aux' },
      { label: 'Before -> had V3', tone: 'time' },
    ],
    examples: [
      {
        ok: 'We were sailing to Crete when I spotted a dolphin.',
        note: 'Past continuous sets the backdrop; past simple delivers the milestone.',
      },
      {
        ok: 'After we had eaten dinner, Marco cleared the plates.',
        note: 'Past perfect highlights the earlier step before clearing up.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'When Dan',
        after: 'cleaning, he walked to the park.',
        options: ['had finished', 'was finishing been', 'finishes'],
        answer: 'had finished',
        explain: 'Finishing happened cleanly before leaving for the park.',
      },
      {
        kind: 'choice',
        prompt: 'Pick the sentence describing a fixed finished time:',
        options: [
          'It was my birthday yesterday.',
          'It has been my birthday yesterday.',
          'It had being my birthday yesterday.',
        ],
        answer: 'It was my birthday yesterday.',
        explain: 'Specific closed time words ("yesterday") require past simple.',
      },
      {
        kind: 'order',
        words: ['When', 'I', 'called,', 'Juan', 'was', 'cooking.'],
        answer: 'When I called, Juan was cooking.',
        explain: 'Simple interruption + continuous activity in progress.',
      },
    ],
    chatPrompt: 'Write a 2-sentence mini story mixing at least two different past tenses.',
  },
  {
    num: 17,
    code: 'G017',
    chapterId: 'g_future',
    cefr: 'A2',
    pdfPages: 'pp. 52–53',
    title: 'The future with “going to”',
    subtitle: 'Decided plans and visible-evidence predictions',
    ruleSummary:
      'Future forms in English are formed using auxiliary verbs. One of the most commonly used constructions is "going to" plus the base form of a main verb.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'am / is / are going to', tone: 'aux' },
      { label: 'Base verb', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Ali told me he is going to travel around Egypt next year.',
        note: 'Plan already decided before speaking.',
      },
      {
        ok: 'Look at those dark clouds! It is going to rain.',
        note: 'Prediction based on strong present evidence right in front of you.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Ben brought his guitar—I think he',
        after: 'sing a song!',
        options: ['is going to', 'going to', 'will to'],
        answer: 'is going to',
        explain: 'Present clue (he brought his guitar) calls for "is going to".',
      },
      {
        kind: 'fix',
        buggy: 'Is Fiona go to enter the marathon?',
        highlight: 'go',
        options: ['going', 'goes', 'went'],
        answer: 'going',
        explain: 'Always keep "going" fixed in "be going to + base verb".',
      },
      {
        kind: 'order',
        words: ['Is', 'Gerald', 'going', 'to', 'win', 'today?'],
        answer: 'Is Gerald going to win today?',
        explain: 'Question order swaps Be + Subject before "going to".',
      },
    ],
    chatPrompt: 'Tell a friend two things you are going to do this weekend.',
  },
  {
    num: 18,
    code: 'G018',
    chapterId: 'g_future',
    cefr: 'A2',
    pdfPages: 'pp. 54–55',
    title: 'The future with “will”',
    subtitle: 'Instant decisions, promises, offers, and general forecasts',
    ruleSummary:
      'In English, predictions and statements about future events can be formed with "will." It is used to talk about decisions made at the moment of speaking.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: "will / won't", tone: 'aux' },
      { label: 'Base verb', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'My car broke down, so I will take the train to work today.',
        note: 'Spontaneous decision made right at the moment of speaking.',
      },
      {
        ok: "Mia won't eat anything with meat in it.",
        bad: 'Mia will not eats meat.',
        note: 'Negative is "will not" / "won\'t", always followed by base verb.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'You',
        after: 'love the new winter coat I just bought you.',
        options: ['will', 'will to', 'are will'],
        answer: 'will',
        explain: 'Modals like "will" never take "to" or "are" before the base verb.',
      },
      {
        kind: 'choice',
        prompt: 'Which expresses an instant offer at the door?',
        options: [
          "Hang on, I'll carry those heavy bags for you!",
          "Hang on, I going to carry those heavy bags!",
          "Hang on, I'll carries those heavy bags!",
        ],
        answer: "Hang on, I'll carry those heavy bags for you!",
        explain: 'Offers made spontaneously use "I\'ll" + base verb.',
      },
      {
        kind: 'order',
        words: ['The', 'kids', 'will', 'enjoy', 'the', 'museum.'],
        answer: 'The kids will enjoy the museum.',
        explain: 'Subject + "will" + base verb + object.',
      },
    ],
    chatPrompt: 'Make two quick promises to help your study partner this week using "I\'ll...".',
  },
  {
    num: 19,
    code: 'G019',
    chapterId: 'g_future',
    cefr: 'B1',
    pdfPages: 'pp. 56–57',
    title: 'The present for future events',
    subtitle: 'Timetables and fixed diary arrangements',
    ruleSummary:
      'The present simple and present continuous can both be used to talk about future events. Present simple expresses fixed timetables; continuous expresses arranged personal plans.',
    formulaTiles: [
      { label: 'Timetable -> Simple', tone: 'time' },
      { label: 'Arranged plan -> is/are -ing', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'The train to Bristol leaves at 08:15 tomorrow morning.',
        note: 'Fixed public schedules use the present simple.',
      },
      {
        ok: 'We are meeting our new manager at 3pm on Friday.',
        note: 'Confirmed personal diary appointments use the present continuous.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The art exhibition',
        after: 'next Monday at 9am.',
        options: ['opens', 'is open to', 'will opening'],
        answer: 'opens',
        explain: 'Official opening timetables cleanly use present simple ("opens").',
      },
      {
        kind: 'choice',
        prompt: 'Which shows an arranged evening with a booked table?',
        options: [
          'We are having dinner with Maya tonight at 8.',
          'We have dinner with Maya tonight be.',
          'We are have dinner tonight.',
        ],
        answer: 'We are having dinner with Maya tonight at 8.',
        explain: 'Social plans arranged with others use present continuous + future time.',
      },
      {
        kind: 'order',
        words: ['What', 'time', 'does', 'your', 'flight', 'land?'],
        answer: 'What time does your flight land?',
        explain: 'Flight schedules use present simple question structure.',
      },
    ],
    chatPrompt: 'Share one arranged plan you have this week using present continuous + future time.',
  },
  {
    num: 20,
    code: 'G020',
    chapterId: 'g_future',
    cefr: 'B1',
    pdfPages: 'pp. 58–59',
    title: 'The future continuous',
    subtitle: 'Actions in progress at a set future time',
    ruleSummary:
      'The future continuous can be formed using "will" or "going to." It describes an event or situation that will be in progress at some time in the future.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'will be', tone: 'aux' },
      { label: 'Verb + -ing', tone: 'verb' },
    ],
    examples: [
      {
        ok: "I can give you a lift—I'll be driving past the library anyway.",
        note: 'Used politely for natural routine plans or offers.',
      },
      {
        ok: 'In the year 2050, more people will be working remotely.',
        note: 'Describes something unfolding around a named future point.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Will you',
        after: 'into college later? I need help with my notes.',
        options: ['be coming', 'coming', 'be come'],
        answer: 'be coming',
        explain: 'Polite inquiry about routine plans uses "Will + subject + be + -ing".',
      },
      {
        kind: 'choice',
        prompt: 'Pick the sentence for an action unfolding at noon tomorrow:',
        options: [
          'At 12pm tomorrow, we will be flying over Rome.',
          'At 12pm tomorrow, we will flying over Rome.',
          'At 12pm tomorrow, we be flying over Rome.',
        ],
        answer: 'At 12pm tomorrow, we will be flying over Rome.',
        explain: 'Always include "will be" + -ing participle.',
      },
      {
        kind: 'order',
        words: ['We', 'will', 'be', 'meeting', 'at', 'noon.'],
        answer: 'We will be meeting at noon.',
        explain: 'Subject + "will be" + -ing + time phrase.',
      },
    ],
    chatPrompt: 'Guess what you will be doing this exact time next Saturday!',
  },
];
