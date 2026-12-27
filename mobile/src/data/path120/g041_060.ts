import type { GrammarLevelUnit } from './types';

export const UNITS_G041_060: GrammarLevelUnit[] = [
  {
    num: 41,
    code: 'G041',
    chapterId: 'g_questions',
    cefr: 'A2',
    pdfPages: 'p. 109',
    title: 'Short answers',
    subtitle: 'Natural elliptical yes / no replies',
    ruleSummary:
      'When answering closed questions in English, repeated words can be left out to make responses shorter and more natural in conversation.',
    formulaTiles: [
      { label: 'Yes / No', tone: 'mod' },
      { label: 'Pronoun', tone: 'subj' },
      { label: 'Auxiliary / Modal', tone: 'aux' },
    ],
    examples: [
      {
        ok: '— "Are we ready to order?" — "Yes, we are."',
        bad: '"Yes, we\'re."',
        note: 'Never contract positive short answers ("Yes, I am", never "Yes, I\'m"). Negative contractions ("No, we aren\'t") are normal.',
      },
      {
        ok: '— "Will we make the 7pm film?" — "No, we won\'t."',
        note: 'Match the auxiliary or modal from the question.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: '"Can your brother swim across the bay?" — "Yes, he',
        after: '."',
        options: ['can', 'does', 'is'],
        answer: 'can',
        explain: 'Echo modal "can" in short answers instead of repeating "swim".',
      },
      {
        kind: 'choice',
        prompt: 'Which positive short reply sounds natural in English?',
        options: ['Yes, she is.', "Yes, she's.", 'Yes, she be.'],
        answer: 'Yes, she is.',
        explain: 'Always keep full form (not contraction) at the end of a positive short reply.',
      },
      {
        kind: 'order',
        words: ['Yes,', 'there', 'were', 'three', 'seats.'],
        answer: 'Yes, there were three seats.',
        explain: '"Yes, there were." echoes past existence cleanly.',
      },
    ],
    chatPrompt: 'Practice replying to 3 quick closed questions using only crisp short answers.',
    linkedSceneCode: '18',
  },
  {
    num: 42,
    code: 'G042',
    chapterId: 'g_questions',
    cefr: 'B1',
    pdfPages: 'pp. 110–111',
    title: 'Questions review',
    subtitle: 'Selecting direct, open, subject, tag, or indirect forms',
    ruleSummary:
      'Questions in English are formed in different ways depending on the main verb. Open and closed questions are structured differently and spoken with distinct intonation.',
    formulaTiles: [
      { label: 'Closed -> invert Aux/Be', tone: 'aux' },
      { label: 'Subject Who/What -> no do/did', tone: 'subj' },
      { label: 'Polite indirect -> Subj + Verb', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'Is Jean-Paul learning to cook Italian food?',
        note: 'Present continuous questions move Is/Are in front of the subject.',
      },
      {
        ok: 'Does Chrissy do exercises each morning?',
        note: 'When "do" is the main verb ("do exercise"), we still add auxiliary "Do/Does" in front!',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Have they',
        after: 'down the old cinema apartment yet?',
        options: ['knocked', 'knock', 'knocking'],
        answer: 'knocked',
        explain: 'Present perfect questions pair Have/Has with V3 participle ("knocked").',
      },
      {
        kind: 'choice',
        prompt: 'Pick the sentence with zero extra "do/does" error:',
        options: [
          'Will they play all their greatest hits?',
          'Do they will play all their hits?',
          'Are they will play their hits?',
        ],
        answer: 'Will they play all their greatest hits?',
        explain: 'Modal "Will" inverts cleanly with the subject.',
      },
      {
        kind: 'order',
        words: ['Is', 'Joe', 'playing', 'tennis', 'on', 'Thursday?'],
        answer: 'Is Joe playing tennis on Thursday?',
        explain: 'Future arrangement question: Is + subject + -ing + time.',
      },
    ],
    chatPrompt: 'Interview a friend with one tag question, one indirect question, and one short reply.',
  },
  {
    num: 43,
    code: 'G043',
    chapterId: 'g_reported',
    cefr: 'B1',
    pdfPages: 'pp. 112–113',
    title: 'Reported speech',
    subtitle: 'Passing on what someone said without quotation marks',
    ruleSummary:
      'The words that people say are called direct speech. Reported speech is used to describe what someone said at an earlier point in time.',
    formulaTiles: [
      { label: 'Speaker', tone: 'subj' },
      { label: 'said (that) / told + person', tone: 'aux' },
      { label: 'Shifted clause', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'She told me that she was a lawyer.',
        bad: 'She said me that she was a lawyer.',
        note: 'Follow "told" with an object person ("told me / told us"); "said" does not take a person directly.',
      },
      {
        ok: 'Emilia said she wanted to come to the park with us.',
        note: 'Pronouns change ("I -> she", "you -> us") to keep the speaker’s viewpoint accurate.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Our boss told',
        after: 'we had to work harder this quarter.',
        options: ['us', 'to us that', 'that us'],
        answer: 'us',
        explain: 'Use "tell + object pronoun" directly ("told us").',
      },
      {
        kind: 'fix',
        buggy: 'She said me her husband was from Alabama.',
        highlight: 'said me',
        options: ['told me', 'spoke me', 'talked me'],
        answer: 'told me',
        explain: 'Pair a personal listener directly with "told", or use "said to me".',
      },
      {
        kind: 'order',
        words: ['He', 'said', 'it', 'was', 'hot', 'there.'],
        answer: 'He said it was hot there.',
        explain: 'Direct "is hot" steps back to "was hot" when reporting past speech.',
      },
    ],
    chatPrompt: 'Report something interesting a friend or family member told you this week.',
  },
  {
    num: 44,
    code: 'G044',
    chapterId: 'g_reported',
    cefr: 'B1',
    pdfPages: 'pp. 114–116',
    title: 'Tenses in reported speech',
    subtitle: 'Tense backshift and time / place word changes',
    ruleSummary:
      'In reported speech, the reported verb usually "goes back" a tense. Time and place references and pronouns sometimes also change.',
    formulaTiles: [
      { label: 'am/do -> was/did', tone: 'verb' },
      { label: 'did/have -> had V3', tone: 'aux' },
      { label: 'will -> would / today -> that day', tone: 'time' },
    ],
    examples: [
      {
        ok: 'Jan said she would give me a call later that evening.',
        note: 'Direct "I will call you tonight" shifts "will -> would" and "tonight -> that evening".',
      },
      {
        ok: "George told me he'd arrived at the hotel hours earlier.",
        note: 'Past simple ("arrived") shifts back to past perfect ("had arrived").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Direct: "I am seeing Grandma today." -> Benedict said he',
        after: 'his grandma later that day.',
        options: ['was seeing', 'is seeing', 'will see'],
        answer: 'was seeing',
        explain: 'Present continuous "am seeing" backshifts to past continuous "was seeing".',
      },
      {
        kind: 'choice',
        prompt: 'How do you accurately report: "We finished the project yesterday"?',
        options: [
          'They said they had finished the project the day before.',
          'They said they finish the project yesterday.',
          'They told they had finished the project tomorrow.',
        ],
        answer: 'They said they had finished the project the day before.',
        explain: '"yesterday" shifts to "the day before" and past simple shifts to past perfect.',
      },
      {
        kind: 'order',
        words: ['She', 'said', 'she', 'would', 'call', 'later.'],
        answer: 'She said she would call later.',
        explain: '"will call" backshifts cleanly to "would call".',
      },
    ],
    chatPrompt: 'Report two messages you received earlier today using tense backshift.',
    linkedSceneCode: 'L3-05',
  },
  {
    num: 45,
    code: 'G045',
    chapterId: 'g_reported',
    cefr: 'B2',
    pdfPages: 'p. 117',
    title: 'Reporting verbs',
    subtitle: 'Adding tone: advise, remind, explain, promise, warn',
    ruleSummary:
      'In reported speech, "said" can be replaced with a wide variety of verbs that express attitude, intention, or how someone spoke.',
    formulaTiles: [
      { label: 'warn / remind + person + to V', tone: 'verb' },
      { label: 'explain / admit + that clause', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'Don reminded me to buy some milk on the way home.',
        note: 'Verbs like advise, remind, encourage, and invite follow verb + object + to-infinitive.',
      },
      {
        ok: "Tina's sister explained that she would be late to the recital.",
        bad: "Tina's sister explained me she would be late.",
        note: '"explain" uses "explained (to me) that..." — never "explained me".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'My parents',
        after: 'me to study medicine in college.',
        options: ['encouraged', 'explained', 'said'],
        answer: 'encouraged',
        explain: '"encourage + someone + to do" shows supportive persuasion.',
      },
      {
        kind: 'fix',
        buggy: 'The guide explained us that the museum closes at five.',
        highlight: 'explained us',
        options: ['explained to us', 'said us', 'suggested us'],
        answer: 'explained to us',
        explain: 'Always include "to" before a listener after "explain".',
      },
      {
        kind: 'order',
        words: ['Don', 'reminded', 'me', 'to', 'buy', 'milk.'],
        answer: 'Don reminded me to buy milk.',
        explain: 'Subject + "reminded" + person + "to" + base verb.',
      },
    ],
    chatPrompt: 'Report a piece of advice someone gave you using advised, reminded, or encouraged.',
  },
  {
    num: 46,
    code: 'G046',
    chapterId: 'g_reported',
    cefr: 'B1',
    pdfPages: 'p. 118',
    title: 'Reported speech with negatives',
    subtitle: 'Reporting negative statements and negative commands',
    ruleSummary:
      'Negatives in reported speech follow normal auxiliary rules, while reported negative requests and warnings place "not to" directly before the infinitive verb.',
    formulaTiles: [
      { label: 'Statement: said + didn’t / hadn’t', tone: 'aux' },
      { label: 'Command: told + person + not to + V', tone: 'verb' },
    ],
    examples: [
      {
        ok: "Pedro mentioned that he didn't work on Fridays.",
        note: 'Negative present statement backshifts to didn’t + base verb.',
      },
      {
        ok: "Paul's mom told him not to draw on the walls.",
        bad: "Paul's mom told him to don't draw on the walls.",
        note: 'Put "not" directly BEFORE "to" ("not to draw", "not to forget").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Monika reminded me',
        after: 'my passport at home.',
        options: ['not to forget', 'to not forgot', 'not forget'],
        answer: 'not to forget',
        explain: 'Reported negative reminders use "not to + base verb".',
      },
      {
        kind: 'choice',
        prompt: 'Report: "Don\'t touch the wet paint!" ->',
        options: [
          'He warned us not to touch the wet paint.',
          'He warned us to not touched the wet paint.',
          "He told us don't touch the wet paint.",
        ],
        answer: 'He warned us not to touch the wet paint.',
        explain: 'Convert imperative "Don\'t + V" into "not to + V".',
      },
      {
        kind: 'order',
        words: ['I', 'said', 'I', "didn't", 'want', 'cake.'],
        answer: "I said I didn't want cake.",
        explain: '"don\'t want" steps back cleanly to "didn\'t want".',
      },
    ],
    chatPrompt: 'Recall a safety warning a parent or teacher gave you using "told me not to...".',
  },
  {
    num: 47,
    code: 'G047',
    chapterId: 'g_reported',
    cefr: 'B1',
    pdfPages: 'pp. 119–121',
    title: 'Reported questions',
    subtitle: 'Dropping question inversion and adding if / whether',
    ruleSummary:
      'Reported questions describe questions that someone has asked. Unlike direct questions, reported questions drop "do/did" inversion and return to normal Subject + Verb order.',
    formulaTiles: [
      { label: 'asked (+ me)', tone: 'subj' },
      { label: 'if / whether / Wh-', tone: 'aux' },
      { label: 'Subject + Backshifted verb.', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Jon asked me why I was dressed as a clown.',
        bad: 'Jon asked me why was I dressed as a clown?',
        note: 'End with a period—not a question mark—and put subject "I" before "was".',
      },
      {
        ok: "Mom asked if I'd done the dishes yet.",
        note: 'Closed yes/no questions add "if" or "whether".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The artist asked us what',
        after: 'of his new painting.',
        options: ['we thought', 'did we think', 'thought we'],
        answer: 'we thought',
        explain: 'Keep normal Subject + Verb order ("we thought") without "did".',
      },
      {
        kind: 'fix',
        buggy: 'Georges asked me did I ever travel to Paris.',
        highlight: 'did I',
        options: ['if I had', 'had I', 'whether did I'],
        answer: 'if I had',
        explain: 'Replace "did" inversion with "if/whether" + subject + backshifted verb.',
      },
      {
        kind: 'order',
        words: ['Dave', 'asked', 'if', 'we', 'wanted', 'tea.'],
        answer: 'Dave asked if we wanted tea.',
        explain: 'Closed reported question uses "asked if + subject + verb."',
      },
    ],
    chatPrompt: 'Report two questions a friend or teacher asked you this week.',
  },
  {
    num: 48,
    code: 'G048',
    chapterId: 'g_reported',
    cefr: 'B2',
    pdfPages: 'pp. 122–123',
    title: 'Reported speech review',
    subtitle: 'When to shift vs. when facts stay true right now',
    ruleSummary:
      'When forming reported speech, tense and time expressions shift when reporting an old context, or stay in the present when the reporting verb is present or the fact remains true.',
    formulaTiles: [
      { label: 'Past report -> Shift back', tone: 'aux' },
      { label: 'Present / Fact -> Often stays present', tone: 'time' },
    ],
    examples: [
      {
        ok: 'Rohan tells me he really doesn’t want to work this Saturday.',
        note: 'After present reporting verb "tells me", tenses stay in the present.',
      },
      {
        ok: 'Les told me Christine had paid for lunch the previous week.',
        note: '"last week" shifts naturally to "the previous week".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Steph told me that she really',
        after: 'her friends and family.',
        options: ['missed', 'missing', 'miss'],
        answer: 'missed',
        explain: '"told" in the past pairs naturally with "missed".',
      },
      {
        kind: 'choice',
        prompt: 'Which reported statement matches a general truth still valid today?',
        options: [
          'The teacher told us that water boils at 100°C.',
          'The teacher said us water boiled tomorrow.',
          'The teacher told that water boiling now.',
        ],
        answer: 'The teacher told us that water boils at 100°C.',
        explain: 'Timeless scientific truths do not have to backshift.',
      },
      {
        kind: 'order',
        words: ['Ali', 'said', 'the', 'museum', 'opens', 'daily.'],
        answer: 'Ali said the museum opens daily.',
        explain: 'Facts that remain currently true can stay in present simple.',
      },
    ],
    chatPrompt: 'Summarize a short conversation with a friend using 2 accurate reported sentences.',
  },
  {
    num: 49,
    code: 'G049',
    chapterId: 'g_verbs_modals',
    cefr: 'A2',
    pdfPages: 'pp. 124–125',
    title: 'Types of verbs',
    subtitle: 'Main lexical verbs vs. helping auxiliary verbs',
    ruleSummary:
      'Verbs can be described as main verbs or auxiliary verbs. Main verbs describe actions, occurrences, or states of being. Auxiliary verbs modify the tense, voice, or mood of main verbs.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'Auxiliary (do / be / have / modal)', tone: 'aux' },
      { label: 'Main verb', tone: 'verb' },
    ],
    examples: [
      {
        ok: "You should call your grandma. It's her birthday today.",
        note: 'Modal auxiliary "should" adds advice; main verb "call" carries the core action.',
      },
      {
        ok: 'We have been waiting outside since nine o’clock.',
        note: '"have" and "been" act as auxiliaries supporting main verb "waiting".',
      },
    ],
    drills: [
      {
        kind: 'choice',
        prompt: 'In "She DOES NOT eat meat", what role does "does" play?',
        options: ['Auxiliary verb', 'Main lexical verb', 'Object noun'],
        answer: 'Auxiliary verb',
        explain: '"does" helps build the negative; "eat" is the main action verb.',
      },
      {
        kind: 'gap',
        before: 'In "They have a huge garden", "have" is the',
        after: 'verb.',
        options: ['main', 'modal', 'participle'],
        answer: 'main',
        explain: 'Here "have" means "possess/own", so it functions as the main verb.',
      },
      {
        kind: 'order',
        words: ['You', 'should', 'call', 'your', 'grandma', 'today.'],
        answer: 'You should call your grandma today.',
        explain: 'Modal auxiliary "should" sits right before main verb "call".',
      },
    ],
    chatPrompt: 'Write one sentence where "have" is an auxiliary ("I have seen...") and one where it is the main verb ("I have two...").',
  },
  {
    num: 50,
    code: 'G050',
    chapterId: 'g_verbs_modals',
    cefr: 'B1',
    pdfPages: 'pp. 126–127',
    title: 'Action and state verbs',
    subtitle: 'Why stative verbs usually avoid continuous -ing forms',
    ruleSummary:
      'Verbs that describe physical actions or events are "action" (dynamic) verbs, whereas those describing thoughts, feelings, senses, or possession are "state" (stative) verbs.',
    formulaTiles: [
      { label: 'Action -> Simple or -ing', tone: 'verb' },
      { label: 'State (know/own/love) -> Simple', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'I know the answer to question four.',
        bad: 'I am knowing the answer right now.',
        note: 'Mental state verbs (know, believe, remember, understand) stay in simple forms.',
      },
      {
        ok: 'This soup smells delicious! / She is smelling the roses.',
        note: 'Some perception verbs take continuous ONLY when describing an active deliberate check.',
      },
    ],
    drills: [
      {
        kind: 'choice',
        prompt: 'Which verb stays stative in simple tenses (not -ing)?',
        options: ['own / belong', 'kick / throw', 'jog / paint'],
        answer: 'own / belong',
        explain: 'Possession verbs like "own" and "belong" describe unchanging states.',
      },
      {
        kind: 'fix',
        buggy: 'She is preferring green tea to black coffee every morning.',
        highlight: 'is preferring',
        options: ['prefers', 'prefer', 'has been prefer'],
        answer: 'prefers',
        explain: 'Preference verbs ("prefer", "like", "hate") stay in present simple.',
      },
      {
        kind: 'order',
        words: ['We', 'believe', 'this', 'plan', 'makes', 'sense.'],
        answer: 'We believe this plan makes sense.',
        explain: 'Use simple forms for stative mental verbs like "believe".',
      },
    ],
    chatPrompt: 'Name three things you own, believe, or prefer using clean state verbs.',
  },
  {
    num: 51,
    code: 'G051',
    chapterId: 'g_verbs_modals',
    cefr: 'B1',
    pdfPages: 'pp. 128–129',
    title: 'Infinitives and participles',
    subtitle: 'Base to-infinitives, -ing forms, and V3 past participles',
    ruleSummary:
      'Infinitives and participles are non-finite forms of verbs rarely used alone as main tense verbs, but essential for building tenses, passives, and verb chains.',
    formulaTiles: [
      { label: 'to + V1 (infinitive)', tone: 'mod' },
      { label: 'V + -ing (present part.)', tone: 'aux' },
      { label: 'V3 (past participle)', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'plan -> planning -> planned',
        note: 'Short one-syllable CVC verbs double the final consonant before -ing and -ed.',
      },
      {
        ok: 'find -> finding -> found  |  write -> writing -> written',
        note: 'Drop silent -e before adding -ing ("writing", not "writeing").',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The novel was',
        after: 'over three winters in a cabin.',
        options: ['written', 'writing been', 'wrote'],
        answer: 'written',
        explain: 'Passive sentences take the V3 past participle ("written").',
      },
      {
        kind: 'choice',
        prompt: 'Pick the clean spelling triad (base -> present part. -> past part.):',
        options: [
          'plan -> planning -> planned',
          'plan -> planing -> planed',
          'like -> likeing -> liked',
        ],
        answer: 'plan -> planning -> planned',
        explain: 'Single vowel + single consonant ("plan") doubles "n".',
      },
      {
        kind: 'order',
        words: ['Learning', 'to', 'cook', 'takes', 'real', 'patience.'],
        answer: 'Learning to cook takes real patience.',
        explain: 'Gerund subject ("Learning") + to-infinitive ("to cook").',
      },
    ],
    chatPrompt: 'Pick 2 irregular verbs and write their base, -ing, and V3 forms in chat.',
    linkedSceneCode: '37',
  },
  {
    num: 52,
    code: 'G052',
    chapterId: 'g_verbs_modals',
    cefr: 'B1',
    pdfPages: 'pp. 130–132',
    title: 'Verb patterns',
    subtitle: 'Verbs followed by -ing gerund vs. to-infinitive',
    ruleSummary:
      'Some verbs in English can only go with a gerund (-ing), others only with an infinitive (to + verb), and a smaller group can go with either.',
    formulaTiles: [
      { label: 'avoid / enjoy / consider -> + -ing', tone: 'verb' },
      { label: 'decide / manage / arrange -> + to V', tone: 'aux' },
    ],
    examples: [
      {
        ok: 'I finally managed to buy a house after saving for years.',
        bad: 'I managed buying a house.',
        note: 'Verbs of effort/plans (manage, decide, hope, arrange) take to + base verb.',
      },
      {
        ok: 'My brother considered buying a classic red bike.',
        note: 'Verbs like enjoy, avoid, consider, suggest, and finish take -ing.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'We arranged',
        after: 'for tea after the workshop.',
        options: ['to meet', 'meeting to', 'meet'],
        answer: 'to meet',
        explain: '"arrange" is always followed by to + infinitive ("arranged to meet").',
      },
      {
        kind: 'fix',
        buggy: 'Alberto has finished to paint the mountain landscape.',
        highlight: 'to paint',
        options: ['painting', 'paint', 'painted'],
        answer: 'painting',
        explain: '"finish" takes the -ing gerund ("finished painting").',
      },
      {
        kind: 'order',
        words: ['She', 'enjoys', 'cycling', 'along', 'the', 'coast.'],
        answer: 'She enjoys cycling along the coast.',
        explain: '"enjoy" always pairs with a gerund (-ing).',
      },
    ],
    chatPrompt: 'Share one hobby you enjoy doing and one goal you hope to achieve this year.',
    linkedSceneCode: 'L4-04',
  },
  {
    num: 53,
    code: 'G053',
    chapterId: 'g_verbs_modals',
    cefr: 'B2',
    pdfPages: 'pp. 133–134',
    title: 'Verb patterns with objects',
    subtitle: 'Placing people or objects between two verbs',
    ruleSummary:
      'Transitive verbs take direct objects. When followed by infinitives or participles, the object sits directly between the main verb and the second verb.',
    formulaTiles: [
      { label: 'Verb', tone: 'verb' },
      { label: 'Object person/thing', tone: 'obj' },
      { label: 'to + V / V-ing', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'My manager wants me to work more efficiently.',
        bad: 'My manager wants that I work more quickly.',
        note: 'Use "want + object + to + base verb" rather than a "that" clause.',
      },
      {
        ok: 'Janice watched the kids playing happily in the park.',
        note: 'Sense verbs (watch, hear, see) + object + -ing capture an action in progress.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Alfred spends a lot of time',
        after: 'tennis after work.',
        options: ['playing', 'to play', 'played'],
        answer: 'playing',
        explain: 'Pattern: spend + time/money + -ing participle.',
      },
      {
        kind: 'choice',
        prompt: 'Which structure naturally uses a personal object before the infinitive?',
        options: [
          'Marco tried to ask me to help him move.',
          'Marco asked to me helping him move.',
          'Marco wanted that I help him move.',
        ],
        answer: 'Marco tried to ask me to help him move.',
        explain: '"ask + object + to-infinitive" puts "me" between the two verbs.',
      },
      {
        kind: 'order',
        words: ['Helena', 'heard', 'people', 'talking', 'outside.'],
        answer: 'Helena heard people talking outside.',
        explain: 'Perception verb "heard" + object "people" + -ing.',
      },
    ],
    chatPrompt: 'Write one sentence with "want someone to..." and one with "spend time -ing".',
  },
  {
    num: 54,
    code: 'G054',
    chapterId: 'g_verbs_modals',
    cefr: 'B2',
    pdfPages: 'p. 135',
    title: 'Verb patterns with prepositions',
    subtitle: 'Why prepositions always require -ing gerunds',
    ruleSummary:
      'Some verb patterns include prepositions (about, in, from, to, of). Prepositions cannot be followed by bare verbs, so these patterns strictly use -ing gerunds.',
    formulaTiles: [
      { label: 'Verb (+ object)', tone: 'verb' },
      { label: 'Preposition', tone: 'aux' },
      { label: 'Verb + -ing', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'Emma is talking about quitting her stressful job.',
        bad: 'Emma is talking about to quit her job.',
        note: 'Follow any preposition ("about", "in", "of") with -ing.',
      },
      {
        ok: 'Anja finally admitted to taking the last slice of cake.',
        note: 'Here "to" is a preposition ("admit to", "look forward to"), so use -ing!',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Our company believes in',
        after: 'the very best job possible.',
        options: ['doing', 'to do', 'do'],
        answer: 'doing',
        explain: 'Preposition "in" requires gerund "doing".',
      },
      {
        kind: 'fix',
        buggy: 'My dad tried to prevent me from study art in college.',
        highlight: 'study',
        options: ['studying', 'to study', 'studied'],
        answer: 'studying',
        explain: '"prevent [someone] from + -ing" always uses a gerund.',
      },
      {
        kind: 'order',
        words: ["I'm", 'looking', 'forward', 'to', 'seeing', 'you.'],
        answer: "I'm looking forward to seeing you.",
        explain: '"look forward to" ends with preposition "to", so pair with -ing!',
      },
    ],
    chatPrompt: 'Send a quick message ending with "I look forward to + -ing...".',
  },
  {
    num: 55,
    code: 'G055',
    chapterId: 'g_verbs_modals',
    cefr: 'B1',
    pdfPages: 'pp. 136–139',
    title: 'Phrasal verbs',
    subtitle: 'Verb + particle pairs and pronoun splitting rules',
    ruleSummary:
      'Phrasal verbs combine a verb with one or two particles (adverbs/prepositions) to create a fresh meaning. Pronoun objects must split separable phrasal verbs.',
    formulaTiles: [
      { label: 'Verb', tone: 'verb' },
      { label: 'Object pronoun (it / them)', tone: 'obj' },
      { label: 'Particle (up / off / out)', tone: 'aux' },
    ],
    examples: [
      {
        ok: "It's taken me a long time to get over this cold.",
        note: 'Inseparable 2-word/3-word phrasal verbs ("get over", "take care of") keep the object at the end.',
      },
      {
        ok: 'Please turn it off before you leave.',
        bad: 'Please turn off it.',
        note: 'When a separable phrasal verb takes pronoun "it/him/them", put the pronoun in the middle!',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Tony works',
        after: 'at the local gym every evening.',
        options: ['out', 'up', 'away'],
        answer: 'out',
        explain: '"work out" means to exercise.',
      },
      {
        kind: 'choice',
        prompt: 'Pick the clean pronoun order for separable phrasal "pick up":',
        options: [
          'Your parcel arrived—please pick it up today.',
          'Your parcel arrived—please pick up it today.',
          'Your parcel arrived—pick up them.',
        ],
        answer: 'Your parcel arrived—please pick it up today.',
        explain: 'Pronoun "it" splits "pick ... up".',
      },
      {
        kind: 'order',
        words: ['We', 'checked', 'into', 'the', 'hotel', 'early.'],
        answer: 'We checked into the hotel early.',
        explain: '"check into + noun" registers at reception.',
      },
    ],
    chatPrompt: 'Use two everyday phrasal verbs ("work out", "look after", "pick up", "turn off") in chat.',
    linkedSceneCode: 'L3-03',
  },
  {
    num: 56,
    code: 'G056',
    chapterId: 'g_verbs_modals',
    cefr: 'A2',
    pdfPages: 'pp. 140–141',
    title: 'Modal verbs',
    subtitle: 'Core rules of modals: no -s, no to, instant inversion',
    ruleSummary:
      'Modal verbs are helping verbs used to show ability, possibility, obligation, or politeness. They never change ending for he/she/it and always take a bare base verb.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'Modal (can / should / must / could)', tone: 'mod' },
      { label: 'Bare base verb', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'My sister can speak four languages fluently.',
        bad: 'My sister cans speak / can to speak four languages.',
        note: 'Never add -s to a modal and never place "to" after core modals (can, should, must, might).',
      },
      {
        ok: 'You must not run inside the school corridor.',
        note: 'Add "not" straight after the modal without "don\'t".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Could you',
        after: 'me your pen for a second?',
        options: ['lend', 'to lend', 'lending'],
        answer: 'lend',
        explain: 'Always use the bare infinitive ("lend") after modals.',
      },
      {
        kind: 'fix',
        buggy: 'You should to learn how to stay organized.',
        highlight: 'to learn',
        options: ['learn', 'learning', 'learns'],
        answer: 'learn',
        explain: 'Drop "to" right after modal "should".',
      },
      {
        kind: 'order',
        words: ['Could', 'I', 'have', 'some', 'water', 'please?'],
        answer: 'Could I have some water please?',
        explain: 'Invert "Could" and subject "I" for polite requests.',
      },
    ],
    chatPrompt: 'Make one polite offer and one piece of helpful advice using modal verbs.',
  },
  {
    num: 57,
    code: 'G057',
    chapterId: 'g_verbs_modals',
    cefr: 'A2',
    pdfPages: 'pp. 142–143',
    title: 'Ability',
    subtitle: 'Can, could, and will be able to across all tenses',
    ruleSummary:
      '"Can" describes what someone is able to do now. For past ability use "could" or "was able to," and for future ability use "will be able to."',
    formulaTiles: [
      { label: 'Present: can / can’t', tone: 'mod' },
      { label: 'Past: could / was able to', tone: 'aux' },
      { label: 'Future: will be able to', tone: 'time' },
    ],
    examples: [
      {
        ok: "Jamie can't lift that heavy box alone—I'll help him.",
        note: 'Negative of "can" is one word "cannot" or contracted "can\'t".',
      },
      {
        ok: 'Emma could play piano when she was six years old.',
        note: '"could" expresses general past ability; "managed to / was able to" highlights a specific one-time success.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Next month I',
        after: 'swim 20 laps without stopping.',
        options: ['will be able to', 'will can', 'can will'],
        answer: 'will be able to',
        explain: '"will" cannot stand next to "can"; switch to "will be able to".',
      },
      {
        kind: 'choice',
        prompt: 'Which describes a general skill clearly?',
        options: [
          'Rita can cook the most amazing dishes.',
          'Rita cans cook amazing dishes.',
          'Rita is can cook amazing dishes.',
        ],
        answer: 'Rita can cook the most amazing dishes.',
        explain: '"can" stays unchanged for third-person subjects.',
      },
      {
        kind: 'order',
        words: ['Chris', 'can', 'repair', 'almost', 'any', 'bike.'],
        answer: 'Chris can repair almost any bike.',
        explain: 'Subject + "can" + bare verb + object.',
      },
    ],
    chatPrompt: 'Share one skill you can do well and one skill you will be able to do soon.',
    linkedSceneCode: '44',
  },
  {
    num: 58,
    code: 'G058',
    chapterId: 'g_verbs_modals',
    cefr: 'B1',
    pdfPages: 'pp. 144–145',
    title: 'Permission, requests, and offers',
    subtitle: 'Choosing Can, Could, or May by formality',
    ruleSummary:
      '"Can," "could," and "may" are used to ask permission, make polite requests, or offer assistance—moving from casual ("Can") to more formal ("Could" / "May").',
    formulaTiles: [
      { label: 'Casual: Can I / you...', tone: 'subj' },
      { label: 'Polite: Could I / Would you...', tone: 'mod' },
      { label: 'Formal: May I...', tone: 'aux' },
    ],
    examples: [
      {
        ok: 'May I open the window for a bit of fresh air?',
        note: 'Formal, respectful permission among colleagues or guests.',
      },
      {
        ok: 'Can I give you a hand with your heavy groceries?',
        note: 'Friendly offer using "Can I..." (don\'t use "May you" for requests!).',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: '',
        after: 'I sit here, if nobody is using this chair?',
        options: ['May', 'Do may', 'Will may'],
        answer: 'May',
        explain: '"May I..." is polite and formal when asking permission.',
      },
      {
        kind: 'choice',
        prompt: 'Which asks someone a polite favor in an office?',
        options: [
          'Could you please check these numbers before noon?',
          'May you check these numbers please?',
          'Could you to check these numbers please?',
        ],
        answer: 'Could you please check these numbers before noon?',
        explain: '"Could you..." is the polite request standard ("May" only pairs with I/we).',
      },
      {
        kind: 'order',
        words: ['Can', 'I', 'give', 'you', 'a', 'hand?'],
        answer: 'Can I give you a hand?',
        explain: '"give you a hand" is a warm idiomatic offer of help.',
      },
    ],
    chatPrompt: 'Practice asking one casual request with "Can..." and one formal one with "Could / May...".',
    linkedSceneCode: 'SIM-CAFE',
  },
  {
    num: 59,
    code: 'G059',
    chapterId: 'g_verbs_modals',
    cefr: 'B1',
    pdfPages: 'pp. 146–147',
    title: 'Suggestions and advice',
    subtitle: 'Should, ought to, had better, and gentle "could"',
    ruleSummary:
      '"Should" and "ought to" give clear advice, "could" communicates a gentler suggestion, and "had better" carries an urgent warning.',
    formulaTiles: [
      { label: 'Gentle idea: could', tone: 'mod' },
      { label: 'Advice: should / ought to', tone: 'aux' },
      { label: 'Urgent warning: had better', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'You could make a handmade card for her birthday.',
        note: 'Non-pushy option among several choices ("You could...").',
      },
      {
        ok: 'You should put on some sunscreen before heading out.',
        note: '"should" gives direct helpful guidance.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'You look exhausted—you',
        after: 'try to get some rest tonight.',
        options: ['ought to', 'ought', 'should to'],
        answer: 'ought to',
        explain: '"ought" always takes "to" ("ought to"), whereas "should" never does.',
      },
      {
        kind: 'choice',
        prompt: 'Which gives friendly advice for improving pronunciation?',
        options: [
          'You should try talking with a study partner daily.',
          'You must to try talking with a partner.',
          'You should trying to talk daily.',
        ],
        answer: 'You should try talking with a study partner daily.',
        explain: '"should + base verb" gives balanced advice.',
      },
      {
        kind: 'order',
        words: ["You'd", 'better', 'catch', 'the', 'early', 'bus.'],
        answer: "You'd better catch the early bus.",
        explain: 'Had better ("You\'d better") + bare verb warns of negative consequences if ignored.',
      },
    ],
    chatPrompt: 'Give a friend helpful advice for learning new vocabulary using "could" or "should".',
  },
  {
    num: 60,
    code: 'G060',
    chapterId: 'g_verbs_modals',
    cefr: 'B1',
    pdfPages: 'pp. 148–149',
    title: 'Obligations',
    subtitle: 'Must vs. have to vs. "don’t have to" (no need)',
    ruleSummary:
      '"Have to" and "must" express obligation or necessity. Watch the huge negative difference: "mustn’t" means forbidden, whereas "don’t have to" means optional!',
    formulaTiles: [
      { label: 'Rule: must / have to', tone: 'mod' },
      { label: 'Forbidden: mustn’t', tone: 'aux' },
      { label: 'Optional: don’t have to', tone: 'time' },
    ],
    examples: [
      {
        ok: "You won't have to do any homework once summer break starts!",
        note: '"don’t / won\'t have to" tells someone there is NO obligation (they are free to skip it).',
      },
      {
        ok: 'Visitors must not touch the paintings.',
        bad: "Visitors don't have to touch the paintings (sounds like a weird permission!).",
        note: 'Use "must not" / "mustn\'t" to strictly forbid an action.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The fever is gone, so you',
        after: 'take the medicine any longer.',
        options: ["don't have to", 'must not', 'have not to'],
        answer: "don't have to",
        explain: '"don\'t have to" means it is no longer necessary.',
      },
      {
        kind: 'choice',
        prompt: 'What does "You mustn\'t park by the fire hydrant" mean?',
        options: [
          'It is strictly against the rules to park there.',
          'You are free to park there if you want.',
          'You forgot to park your car today.',
        ],
        answer: 'It is strictly against the rules to park there.',
        explain: '"mustn\'t" always marks prohibition.',
      },
      {
        kind: 'order',
        words: ['You', 'must', 'call', 'her', 'right', 'away!'],
        answer: 'You must call her right away!',
        explain: 'Urgent internal obligation: Subject + "must" + base verb.',
      },
    ],
    chatPrompt: 'Share one daily chore you have to do and one thing you don\'t have to do on Sundays.',
  },
];
