import type { GrammarLevelUnit } from './types';

export const UNITS_G021_040: GrammarLevelUnit[] = [
  {
    num: 21,
    code: 'G021',
    chapterId: 'g_future',
    cefr: 'B2',
    pdfPages: 'pp. 60–61',
    title: 'The future perfect',
    subtitle: 'Actions completed before a future deadline',
    ruleSummary:
      'The future perfect is used to talk about an event that will overlap with, finish, or happen before another event in the future.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'will have', tone: 'aux' },
      { label: 'Past participle (V3)', tone: 'verb' },
      { label: 'by + future time', tone: 'time' },
    ],
    examples: [
      {
        ok: 'The paint will have dried by morning.',
        bad: 'The paint will dried by morning.',
        note: 'Always include "have" + past participle after "will".',
      },
      {
        ok: 'By the end of this year, we will have been living here for 25 years.',
        note: 'Use future perfect continuous (will have been + -ing) to measure duration up to a future date.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Will Pedro',
        after: 'the painting by the time we return?',
        options: ['have finished', 'finished', 'be finish'],
        answer: 'have finished',
        explain: 'Future perfect questions use "Will + subject + have + V3".',
      },
      {
        kind: 'fix',
        buggy: 'By 4pm, we will have wait here for two hours.',
        highlight: 'wait',
        options: ['been waiting', 'waited been', 'to wait'],
        answer: 'been waiting',
        explain: 'For ongoing duration up to 4pm, use "will have been waiting".',
      },
      {
        kind: 'order',
        words: ['We', 'will', 'have', 'finished', 'by', 'sunset.'],
        answer: 'We will have finished by sunset.',
        explain: '"by sunset" signals a deadline before which completion occurs.',
      },
    ],
    chatPrompt: 'Share one milestone you will have reached by the end of this year.',
    linkedSceneCode: 'L4-02',
  },
  {
    num: 22,
    code: 'G022',
    chapterId: 'g_future',
    cefr: 'B2',
    pdfPages: 'pp. 62–63',
    title: 'The future in the past',
    subtitle: 'Expectations and unfulfilled plans from an earlier viewpoint',
    ruleSummary:
      'There are a number of constructions in English that you can use to describe thoughts about the future that someone had at some point in the past.',
    formulaTiles: [
      { label: 'Subject', tone: 'subj' },
      { label: 'would / was going to', tone: 'aux' },
      { label: 'Base verb', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'I thought Sam would pass the final English exam.',
        note: '"will" shifts to "would" when telling a past thought.',
      },
      {
        ok: 'Penny was going to clean her house, but she got called to work.',
        note: '"was/were going to" often shows a past plan that changed.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Mari',
        after: 'buy a kitten for her daughter, until she heard about the allergy.',
        options: ['was going to', 'is going to', 'will be'],
        answer: 'was going to',
        explain: '"was going to" shows an earlier plan in the past.',
      },
      {
        kind: 'choice',
        prompt: 'Which shows an expectation held earlier in the past?',
        options: [
          'I thought Hugo would be promoted by December.',
          'I thought Hugo will promoted by December.',
          'I think Hugo was would promote by December.',
        ],
        answer: 'I thought Hugo would be promoted by December.',
        explain: '"thought" puts the viewpoint in the past, turning "will" into "would".',
      },
      {
        kind: 'order',
        words: ['Did', 'you', 'think', "you'd", 'still', 'stay?'],
        answer: "Did you think you'd still stay?",
        explain: 'Notice "you\'d" (you would) inside a past question.',
      },
    ],
    chatPrompt: 'Tell a friend something you were going to do last week that changed.',
  },
  {
    num: 23,
    code: 'G023',
    chapterId: 'g_future',
    cefr: 'B1',
    pdfPages: 'pp. 64–67',
    title: 'Future review',
    subtitle: 'Choosing between will, going to, present, and perfect future',
    ruleSummary:
      'English uses different constructions to talk about the future. These are mostly formed with the auxiliary verb "will" or a form of "be" with "going to."',
    formulaTiles: [
      { label: 'Diary -> is/are -ing', tone: 'time' },
      { label: 'Deadline -> will have V3', tone: 'aux' },
      { label: 'Instant -> will + V', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Are you meeting my sister for dinner this evening?',
        note: 'Fixed appointment between people -> present continuous.',
      },
      {
        ok: 'They will have finished the stadium by December.',
        note: 'Completed before a set point in future -> future perfect.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'By August, I',
        after: 'working here for one whole year.',
        options: ['will have been', 'am going to been', 'have will'],
        answer: 'will have been',
        explain: '"By August" + "for one year" takes future perfect continuous.',
      },
      {
        kind: 'choice',
        prompt: "Select the sentence about clear evidence we can see now:",
        options: [
          "It's clear that Petra isn't going to win this set.",
          "It's clear that Petra won't going to win.",
          "It's clear Petra not winning.",
        ],
        answer: "It's clear that Petra isn't going to win this set.",
        explain: 'Use "be going to" for present-evidence predictions.',
      },
      {
        kind: 'order',
        words: ['Are', 'you', 'flying', 'to', 'Rome', 'tonight?'],
        answer: 'Are you flying to Rome tonight?',
        explain: 'Booked itinerary -> present continuous with future marker.',
      },
    ],
    chatPrompt: 'Combine one instant "I\'ll" promise and one "by next month I\'ll have..." goal.',
  },
  {
    num: 24,
    code: 'G024',
    chapterId: 'g_passive',
    cefr: 'B1',
    pdfPages: 'pp. 68–70',
    title: 'The passive',
    subtitle: 'Focusing on the action or receiver instead of the doer',
    ruleSummary:
      'In most sentences, the subject carries out an action and the object receives it. In passive sentences, this is reversed: the subject receives the action.',
    formulaTiles: [
      { label: 'Receiver', tone: 'subj' },
      { label: 'am / is / are (+ being)', tone: 'aux' },
      { label: 'Past participle (V3)', tone: 'verb' },
      { label: '(by + doer)', tone: 'mod' },
    ],
    examples: [
      {
        ok: 'The Eiffel Tower is visited by millions of tourists each year.',
        bad: 'The Eiffel Tower is visit by tourists.',
        note: 'Present simple passive always uses am / is / are + V3.',
      },
      {
        ok: 'A new shopping mall is being built near the park.',
        note: 'Present continuous passive puts "being" before V3.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The fire alarm',
        after: 'once a month at my workplace.',
        options: ['is tested', 'tests', 'is testing'],
        answer: 'is tested',
        explain: 'The alarm receives the action, so use present passive: is tested.',
      },
      {
        kind: 'fix',
        buggy: 'My computer is being repair at the moment.',
        highlight: 'repair',
        options: ['repaired', 'repairing', 'repairs'],
        answer: 'repaired',
        explain: 'Continuous passive ends with the past participle: "is being repaired".',
      },
      {
        kind: 'order',
        words: ['Our', 'apartments', 'are', 'cleaned', 'every', 'Thursday.'],
        answer: 'Our apartments are cleaned every Thursday.',
        explain: 'Plural receiver + "are" + V3 participle.',
      },
    ],
    chatPrompt: 'Describe how tea or coffee is made in passive voice ("Leaves are picked...").',
    linkedSceneCode: 'L3-03',
  },
  {
    num: 25,
    code: 'G025',
    chapterId: 'g_passive',
    cefr: 'B1',
    pdfPages: 'pp. 71–73',
    title: 'The passive in the past',
    subtitle: 'Was / were / had been + past participle',
    ruleSummary:
      'English uses the passive voice in the past to stress the effect of a past action rather than who caused it.',
    formulaTiles: [
      { label: 'Receiver', tone: 'subj' },
      { label: 'was / were (+ being)', tone: 'aux' },
      { label: 'Past participle (V3)', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'The temple in my town was built in 1482.',
        note: 'Use was/were + V3 for finished historical passives.',
      },
      {
        ok: "We couldn't use the kitchen because it was being painted.",
        bad: 'It was painted right at that moment while we watched.',
        note: '"was being + V3" captures an unfinished past passive in progress.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'I',
        after: 'how to drive by my aunt.',
        options: ['was taught', 'taught', 'was teach'],
        answer: 'was taught',
        explain: '"I" received the teaching -> past passive "was taught".',
      },
      {
        kind: 'choice',
        prompt: 'Pick the sentence with past continuous passive:',
        options: [
          'The roof was being repaired when the storm hit.',
          'The roof was been repaired when the storm hit.',
          'The roof repaired when the storm hit.',
        ],
        answer: 'The roof was being repaired when the storm hit.',
        explain: 'Past continuous passive = was/were + being + V3.',
      },
      {
        kind: 'order',
        words: ["John's", 'birthday', 'cake', 'was', 'baked', 'yesterday.'],
        answer: "John's birthday cake was baked yesterday.",
        explain: 'Receiver + "was" + V3 + past marker.',
      },
    ],
    chatPrompt: 'Mention an old building or invention and when it was built or discovered.',
  },
  {
    num: 26,
    code: 'G026',
    chapterId: 'g_passive',
    cefr: 'B1',
    pdfPages: 'pp. 74–75',
    title: 'The passive in the future',
    subtitle: 'Will be / is going to be + past participle',
    ruleSummary:
      'English uses the future passive to talk about future events by highlighting their effects or results rather than the agent.',
    formulaTiles: [
      { label: 'Receiver', tone: 'subj' },
      { label: 'will be / won’t be', tone: 'aux' },
      { label: 'Past participle (V3)', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'The new stadium will be opened by the president.',
        note: 'Add "be" between "will" and the V3 past participle.',
      },
      {
        ok: "Our house won't be finished before the end of the year.",
        note: 'Negatives replace "will" with "will not / won’t".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'All the food',
        after: 'by our new chef, Luigi.',
        options: ['will be cooked', 'will cooked', 'will be cook'],
        answer: 'will be cooked',
        explain: 'Future passive requires both "will be" and past participle "cooked".',
      },
      {
        kind: 'fix',
        buggy: 'Will the show presented by a new host tonight?',
        highlight: 'presented',
        options: ['be presented', 'to present', 'presenting'],
        answer: 'be presented',
        explain: 'Passive questions still keep "be" before the V3 participle.',
      },
      {
        kind: 'order',
        words: ['The', 'tickets', 'will', 'be', 'emailed', 'tomorrow.'],
        answer: 'The tickets will be emailed tomorrow.',
        explain: 'Subject + "will be" + V3 + future time.',
      },
    ],
    chatPrompt: 'Predict two changes in your city that will be completed in the next five years.',
  },
  {
    num: 27,
    code: 'G027',
    chapterId: 'g_passive',
    cefr: 'B2',
    pdfPages: 'pp. 76–77',
    title: 'The passive with modals',
    subtitle: 'Modal + be / have been + past participle',
    ruleSummary:
      'Modal verbs in English can be used in passive forms. As with other passive constructions, the emphasis changes to the object that receives the action.',
    formulaTiles: [
      { label: 'Receiver', tone: 'subj' },
      { label: 'must / should / can', tone: 'mod' },
      { label: 'be / have been', tone: 'aux' },
      { label: 'Past participle (V3)', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Protective glasses must be worn at all times in the lab.',
        bad: 'Protective glasses must worn at all times.',
        note: 'Put "be" directly after the modal verb, followed by V3.',
      },
      {
        ok: 'We should have been told about the room change earlier.',
        note: 'For past missed obligations/criticism, use modal + have been + V3.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'All computers should',
        after: 'off before leaving the office.',
        options: ['be turned', 'turned', 'to turn'],
        answer: 'be turned',
        explain: 'Modal + "be" + V3 ("should be turned").',
      },
      {
        kind: 'choice',
        prompt: 'Which asks politely to reschedule a meeting?',
        options: [
          'Can the meeting be postponed until Friday?',
          'Can the meeting postponed until Friday?',
          'Be the meeting can postponed?',
        ],
        answer: 'Can the meeting be postponed until Friday?',
        explain: 'Keep "be + V3" together after the subject in modal questions.',
      },
      {
        kind: 'order',
        words: ['Tourists', 'should', 'be', 'given', 'a', 'map.'],
        answer: 'Tourists should be given a map.',
        explain: 'Subject + "should" + "be" + V3 + object.',
      },
    ],
    chatPrompt: 'Write two safety rules for a kitchen or gym using "must be" or "should be".',
  },
  {
    num: 28,
    code: 'G028',
    chapterId: 'g_passive',
    cefr: 'B2',
    pdfPages: 'pp. 78–79',
    title: 'Other passive constructions',
    subtitle: 'Impersonal reporting & "have/get something done"',
    ruleSummary:
      'Many idioms and formal reports in English use passive forms such as "It is said that...", "is reported to...", or causative "have/get something done."',
    formulaTiles: [
      { label: 'It has been reported / is said to', tone: 'aux' },
      { label: 'Statement / Infinitive', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'That old house across the road is said to be haunted.',
        note: 'Formal distance: Subject + is said/known/reported + to + infinitive.',
      },
      {
        ok: 'It has been revealed that the company is expanding abroad.',
        note: 'Impersonal news style starts with "It is / has been + V3 + that...".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'The new gallery',
        after: 'to contain over 200 modern paintings.',
        options: ['is reported', 'reports being', 'is reporting that'],
        answer: 'is reported',
        explain: 'Personal reporting passive: "Subject + is reported + to-infinitive".',
      },
      {
        kind: 'choice',
        prompt: 'Which sentence sounds like a formal news bulletin?',
        options: [
          'It is believed that the bridge will reopen in May.',
          'It believes that the bridge will reopen in May.',
          'That is believed the bridge to reopen.',
        ],
        answer: 'It is believed that the bridge will reopen in May.',
        explain: '"It is + V3 + that..." creates formal impersonal reporting.',
      },
      {
        kind: 'order',
        words: ['We', 'had', 'our', 'roof', 'fixed', 'today.'],
        answer: 'We had our roof fixed today.',
        explain: 'Causative passive ("have + object + V3") when hiring someone else.',
      },
    ],
    chatPrompt: 'Share a rumour or news headline starting with "It is said that..." or "is known to...".',
    linkedSceneCode: 'L4-05',
  },
  {
    num: 29,
    code: 'G029',
    chapterId: 'g_conditionals',
    cefr: 'B1',
    pdfPages: 'pp. 80–85',
    title: 'Conditional sentences',
    subtitle: 'Zero, first, second, and third conditionals',
    ruleSummary:
      'Conditional sentences are used to describe real or hypothetical results of real or hypothetical situations. They can use many different verb forms.',
    formulaTiles: [
      { label: 'If + Condition clause', tone: 'subj' },
      { label: 'Main result clause', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Water boils if you heat it to 100 degrees.',
        note: 'Zero conditional (present + present) describes scientific truths.',
      },
      {
        ok: 'If you squeeze a balloon hard enough, it explodes.',
        bad: 'If you will squeeze a balloon, it explodes.',
        note: 'Keep "will" out of the "if"-clause in standard real conditionals.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'When it gets too cold, we always',
        after: 'the fireplace.',
        options: ['light', 'would light', 'had lit'],
        answer: 'light',
        explain: 'Zero conditional habits pair present simple with present simple.',
      },
      {
        kind: 'choice',
        prompt: 'Pick the natural First Conditional promise:',
        options: [
          'If it rains tomorrow, we will visit the aquarium.',
          'If it will rain tomorrow, we visit the aquarium.',
          'If it rained tomorrow, we will visit.',
        ],
        answer: 'If it rains tomorrow, we will visit the aquarium.',
        explain: 'First conditional = If + present simple, ... will + base verb.',
      },
      {
        kind: 'order',
        words: ['Eggs', 'usually', 'break', 'when', 'you', 'drop', 'them.'],
        answer: 'Eggs usually break when you drop them.',
        explain: 'General rule works cleanly with "when" instead of "if".',
      },
    ],
    chatPrompt: 'Tell a friend one real First Conditional plan for this weekend ("If it\'s sunny, I\'ll...").',
  },
  {
    num: 30,
    code: 'G030',
    chapterId: 'g_conditionals',
    cefr: 'B2',
    pdfPages: 'pp. 86–87',
    title: 'Other conditional sentences',
    subtitle: 'Mixed modals, unless, and subtle conditional variations',
    ruleSummary:
      'English allows for some variations in conditional sentence structures. These give more information about the context, permission, or certainty of the conditional.',
    formulaTiles: [
      { label: 'If / Unless + clause', tone: 'aux' },
      { label: 'can / may / might / could', tone: 'mod' },
      { label: 'Main verb', tone: 'verb' },
    ],
    examples: [
      {
        ok: "You can have an ice cream if you're really good.",
        note: 'Replace "will" with "can", "may", or an imperative for rules and permission.',
      },
      {
        ok: 'If she had practiced more, Helena could have been a great singer.',
        note: 'Replace "would have" with "could have" or "might have" to soften past speculation.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'We',
        after: 'go camping if I take a few days off work.',
        options: ['could', 'would have', 'could be to'],
        answer: 'could',
        explain: '"could + base verb" shows a real option in first/second conditionals.',
      },
      {
        kind: 'choice',
        prompt: 'What does "Unless you leave now, you will miss the train" mean?',
        options: [
          'If you do not leave now, you will miss the train.',
          'Because you left now, you missed the train.',
          'Even if you leave now, you always miss it.',
        ],
        answer: 'If you do not leave now, you will miss the train.',
        explain: '"Unless" means "if ... not" — never pair it with a second negative.',
      },
      {
        kind: 'order',
        words: ["She'd", 'say', 'yes', 'if', 'you', 'asked.'],
        answer: "She'd say yes if you asked.",
        explain: '"would" + base verb pairs with past simple in hypotheticals.',
      },
    ],
    chatPrompt: 'Send a rule or tip using "unless" or "if ... you can...".',
  },
  {
    num: 31,
    code: 'G031',
    chapterId: 'g_conditionals',
    cefr: 'B2',
    pdfPages: 'pp. 88–89',
    title: 'Conditional sentences review',
    subtitle: 'Distinguishing Zero, 1st, 2nd, and 3rd types',
    ruleSummary:
      'There are four main types of conditional sentences. The zero conditional refers to real general situations, while the first, second, and third focus on future or hypothetical scenarios.',
    formulaTiles: [
      { label: '0: Pres + Pres', tone: 'subj' },
      { label: '1: Pres + Will', tone: 'aux' },
      { label: '2: Past + Would', tone: 'verb' },
      { label: '3: Had V3 + Would have V3', tone: 'mod' },
    ],
    examples: [
      {
        ok: "If I had more time, I'd travel across Italy.",
        note: 'Second conditional imagines an unreal present/future.',
      },
      {
        ok: 'If we had left earlier, we wouldn’t have missed the ferry.',
        note: 'Third conditional reflects on an unchangeable past.',
      },
    ],
    drills: [
      {
        kind: 'choice',
        prompt: 'Which conditional imagines an unreal present situation (2nd)?',
        options: [
          "If I spoke Japanese, I'd move to Kyoto.",
          "If I speak Japanese, I'd move to Kyoto.",
          'If I had spoken Japanese, I will move to Kyoto.',
        ],
        answer: "If I spoke Japanese, I'd move to Kyoto.",
        explain: 'Second conditional pairs past form ("spoke") with "would + base verb".',
      },
      {
        kind: 'gap',
        before: 'If Priya had checked her bag, she',
        after: 'her passport.',
        options: ["wouldn't have forgotten", "won't forget", "didn't forget"],
        answer: "wouldn't have forgotten",
        explain: 'Past unreal result matches "would(n\'t) have + V3".',
      },
      {
        kind: 'order',
        words: ['If', 'I', 'were', 'you,', "I'd", 'call.'],
        answer: "If I were you, I'd call.",
        explain: '"If I were you" uses formal subjunctive "were" for advice.',
      },
    ],
    chatPrompt: 'Write one dream "If I had..." sentence to practice the Second Conditional.',
    linkedSceneCode: 'L3-01',
  },
  {
    num: 32,
    code: 'G032',
    chapterId: 'g_conditionals',
    cefr: 'B2',
    pdfPages: 'pp. 90–91',
    title: 'Future possibilities',
    subtitle: 'What if, suppose, likely vs. unlikely scenarios',
    ruleSummary:
      'There are many ways to talk about imaginary or real future situations. Different structures show whether a situation is likely, unlikely, or impossible.',
    formulaTiles: [
      { label: 'What if / Suppose', tone: 'aux' },
      { label: 'Present (likely) vs. Past (unlikely)', tone: 'verb' },
    ],
    examples: [
      {
        ok: "What if we take the earlier bus? We'll arrive by noon.",
        note: 'Present simple after "What if" signals a realistic option.',
      },
      {
        ok: 'Suppose you won a million dollars—what would you build?',
        note: 'Past tense after "Suppose" signals an exciting daydream.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Just in case it',
        after: 'chilly tonight, pack a wool sweater.',
        options: ['gets', 'got will', 'would get'],
        answer: 'gets',
        explain: 'Precautions with "in case" use present simple for future possibilities.',
      },
      {
        kind: 'choice',
        prompt: 'Which introduces an unlikely hypothetical test?',
        options: [
          'What if the electricity went out during the show?',
          'What if the electricity going out during the show?',
          'What if the electricity will gone out?',
        ],
        answer: 'What if the electricity went out during the show?',
        explain: 'Past tense "went" frames the scenario as less likely.',
      },
      {
        kind: 'order',
        words: ['Take', 'a', 'coat', 'in', 'case', 'it', 'rains.'],
        answer: 'Take a coat in case it rains.',
        explain: '"in case + present simple" explains a precaution.',
      },
    ],
    chatPrompt: 'Ask a friend a creative "Suppose you could..." question in chat.',
  },
  {
    num: 33,
    code: 'G033',
    chapterId: 'g_conditionals',
    cefr: 'B2',
    pdfPages: 'pp. 92–93',
    title: 'Wishes and regrets',
    subtitle: 'Using wish and if only for present and past',
    ruleSummary:
      'English uses the verb "wish" to talk about present and past regrets. The tense of the verb that follows "wish" shows whether it is about now or the past.',
    formulaTiles: [
      { label: 'Present wish -> wish + past simple', tone: 'verb' },
      { label: 'Past regret -> wish + had V3', tone: 'aux' },
    ],
    examples: [
      {
        ok: 'Martin wishes he knew how to ski.',
        bad: 'Martin wishes he knows how to ski.',
        note: 'Wishes about the present step back one tense to past simple.',
      },
      {
        ok: "Ronaldo wishes he hadn't broken his favorite guitar.",
        note: 'Past regrets step back further to past perfect (had / hadn’t + V3).',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Pete wishes he',
        after: 'a quieter apartment near the park.',
        options: ['had', 'has', 'will have'],
        answer: 'had',
        explain: 'Desire to change your present situation uses past simple ("had").',
      },
      {
        kind: 'fix',
        buggy: 'Simone wishes she remembered to bring her camera yesterday.',
        highlight: 'remembered',
        options: ['had remembered', 'remembers', 'would remembered'],
        answer: 'had remembered',
        explain: '"Yesterday" makes it a past regret -> use "had remembered".',
      },
      {
        kind: 'order',
        words: ['We', 'wish', 'it', 'were', 'sunny', 'today.'],
        answer: 'We wish it were sunny today.',
        explain: '"were" (or "was") follows "wish" for a present change.',
      },
    ],
    chatPrompt: 'Share one light wish about right now using "I wish I..." or "If only...".',
    linkedSceneCode: 'L3-05',
  },
  {
    num: 34,
    code: 'G034',
    chapterId: 'g_questions',
    cefr: 'A2',
    pdfPages: 'pp. 94–96',
    title: 'Forming questions',
    subtitle: 'Inverting auxiliaries and adding do / does / did',
    ruleSummary:
      'If a statement uses "be" or an auxiliary verb, its question form is made by inverting that verb and the subject. Any other question adds "do", "does", or "did."',
    formulaTiles: [
      { label: 'Aux / Be / Modal', tone: 'aux' },
      { label: 'Subject', tone: 'subj' },
      { label: 'Main verb?', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Can Fu speak fluent French?',
        bad: 'Does Fu can speak fluent French?',
        note: 'Never combine do/does with modal verbs like can or should—simply invert!',
      },
      {
        ok: 'Did Anthony start his new job at the bank?',
        note: 'Full lexical verbs without auxiliaries bring in do / does / did.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: '',
        after: 'Peter tell Amy about the surprise party?',
        options: ['Should', 'Does should', 'Is should'],
        answer: 'Should',
        explain: 'Modals invert directly ahead of the subject without "do/does".',
      },
      {
        kind: 'choice',
        prompt: 'Which question is grammatically clean?',
        options: [
          'Has Kelly bought a gift for her dad?',
          'Did Kelly bought a gift for her dad?',
          'Does Kelly has bought a gift?',
        ],
        answer: 'Has Kelly bought a gift for her dad?',
        explain: 'Invert auxiliary "Has" directly with subject "Kelly".',
      },
      {
        kind: 'order',
        words: ['Are', 'the', 'children', 'waiting', 'outside?'],
        answer: 'Are the children waiting outside?',
        explain: 'Invert "Are" and plural subject "the children".',
      },
    ],
    chatPrompt: 'Ask two different yes/no questions using a modal ("Can you...?") and an auxiliary ("Have you...?").',
  },
  {
    num: 35,
    code: 'G035',
    chapterId: 'g_questions',
    cefr: 'A2',
    pdfPages: 'pp. 97–99',
    title: 'Question words',
    subtitle: 'What, Where, When, Why, Who, Which, Whose, and How',
    ruleSummary:
      'Open questions are questions that do not have simple "yes" or "no" answers. In English, they are formed by placing a question word at the start.',
    formulaTiles: [
      { label: 'Wh- word', tone: 'mod' },
      { label: 'Aux / Be', tone: 'aux' },
      { label: 'Subject + Verb?', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'Whose car is parked outside the gate?',
        note: '"Whose" asks about possession or ownership; "Who\'s" means "Who is".',
      },
      {
        ok: 'How quickly can you finish the report?',
        note: 'Pair "How" with adjectives/adverbs (how long, how often, how quickly).',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: '',
        after: 'of these three suitcases is yours?',
        options: ['Which', 'What', 'Whose'],
        answer: 'Which',
        explain: 'Use "Which" when picking from a small, known set of choices.',
      },
      {
        kind: 'fix',
        buggy: "Who's keys are lying on the kitchen counter?",
        highlight: "Who's",
        options: ['Whose', 'Who', 'Whom'],
        answer: 'Whose',
        explain: '"Whose + noun" asks who owns an item.',
      },
      {
        kind: 'order',
        words: ['Why', 'is', 'Lena', 'laughing', 'so', 'much?'],
        answer: 'Why is Lena laughing so much?',
        explain: 'Question word + "is" + subject + -ing participle.',
      },
    ],
    chatPrompt: 'Start a friendly chat with three open Wh- questions ("Which...", "How often...", "Where...").',
    linkedSceneCode: '19',
  },
  {
    num: 36,
    code: 'G036',
    chapterId: 'g_questions',
    cefr: 'A2',
    pdfPages: 'pp. 100–101',
    title: 'Open questions',
    subtitle: 'Building multi-word open questions cleanly',
    ruleSummary:
      'Open questions cannot be answered with "yes" or "no." Their structure changes slightly depending on whether the main verb is "be," an auxiliary, or another verb.',
    formulaTiles: [
      { label: 'Wh- phrase', tone: 'mod' },
      { label: 'do / does / did / is', tone: 'aux' },
      { label: 'Subject + Base verb?', tone: 'verb' },
    ],
    examples: [
      {
        ok: 'How often do you water your balcony plants?',
        note: 'Remember "do / does / did" before action verbs even with Wh- phrases.',
      },
      {
        ok: 'What time does the morning train leave?',
        bad: 'What time leaves the morning train?',
        note: 'Insert auxiliary "does" before "the morning train".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Why',
        after: 'both look so cheerful this morning?',
        options: ['do you', 'you', 'are you'],
        answer: 'do you',
        explain: 'Action/sense verb "look" needs auxiliary "do" before subject "you".',
      },
      {
        kind: 'choice',
        prompt: 'Which open question has natural word order?',
        options: [
          'What would you do if you found a lost wallet?',
          'What you would do if you found a wallet?',
          'What did you would do if you found it?',
        ],
        answer: 'What would you do if you found a lost wallet?',
        explain: 'Modal "would" precedes subject "you" in direct open questions.',
      },
      {
        kind: 'order',
        words: ['How', 'did', 'you', 'feel', 'after', 'running?'],
        answer: 'How did you feel after running?',
        explain: 'Wh- word + "did" + subject + base verb "feel".',
      },
    ],
    chatPrompt: 'Ask your partner a "What would you do if..." open question.',
  },
  {
    num: 37,
    code: 'G037',
    chapterId: 'g_questions',
    cefr: 'B1',
    pdfPages: 'pp. 102–103',
    title: 'Object and subject questions',
    subtitle: 'When Who/What replaces the subject vs. asks about the object',
    ruleSummary:
      'There are two kinds of question: object questions and subject questions. Object questions add do/does/did; subject questions omit do/does/did because Who or What is the doer.',
    formulaTiles: [
      { label: 'Subject Q: Who/What + Verb?', tone: 'subj' },
      { label: 'Object Q: Who/What + do/did + Subj + Verb?', tone: 'aux' },
    ],
    examples: [
      {
        ok: 'Who painted this landscape? — An artist from Australia painted it.',
        bad: 'Who did paint this landscape?',
        note: 'Subject question: "Who" replaces the painter, so drop "did" and keep past tense "painted".',
      },
      {
        ok: 'Who did you meet at the museum? — I met an old friend from school.',
        note: 'Object question: "you" is the subject, so bring in "did".',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'What',
        after: 'that sudden loud crash outside?',
        options: ['caused', 'did cause', 'did caused'],
        answer: 'caused',
        explain: '"What" asks for the subject that triggered the crash, so no "did" is needed.',
      },
      {
        kind: 'choice',
        prompt: 'Which is a clean OBJECT question ("Shakespeare wrote Hamlet")?',
        options: [
          'What did William Shakespeare write?',
          'What wrote William Shakespeare?',
          'Who did write Hamlet?',
        ],
        answer: 'What did William Shakespeare write?',
        explain: '"Shakespeare" is the known subject, so asking about the object needs "did".',
      },
      {
        kind: 'order',
        words: ['Who', 'invented', 'the', 'electric', 'light', 'bulb?'],
        answer: 'Who invented the electric light bulb?',
        explain: 'Asking who did it omits auxiliary "did".',
      },
    ],
    chatPrompt: 'Write one Subject question ("Who makes dinner...?") and one Object question ("What do you cook...?").',
  },
  {
    num: 38,
    code: 'G038',
    chapterId: 'g_questions',
    cefr: 'B1',
    pdfPages: 'pp. 104–105',
    title: 'Indirect questions',
    subtitle: 'Polite openings with statement word order',
    ruleSummary:
      'Indirect questions are more polite than direct questions. After openers like "Do you know..." or "Could you tell me...", the second half keeps statement word order (subject before verb).',
    formulaTiles: [
      { label: 'Polite opener', tone: 'mod' },
      { label: 'Wh- / if', tone: 'aux' },
      { label: 'Subject + Verb', tone: 'subj' },
    ],
    examples: [
      {
        ok: 'Do you know where the bus station is?',
        bad: 'Do you know where is the bus station?',
        note: 'Put subject ("the bus station") BEFORE verb ("is") in the second half.',
      },
      {
        ok: 'Could you tell me if breakfast is still served?',
        note: 'Use "if" or "whether" when turning a yes/no question into an indirect one.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Do you know what time',
        after: '?',
        options: ['the lesson begins', 'does the lesson begin', 'begins the lesson'],
        answer: 'the lesson begins',
        explain: 'Drop "does" and keep statement order: subject ("the lesson") + verb ("begins").',
      },
      {
        kind: 'fix',
        buggy: 'Could you tell me why is this jacket so expensive?',
        highlight: 'is this jacket',
        options: ['this jacket is', 'does this jacket be', 'this jacket'],
        answer: 'this jacket is',
        explain: 'In indirect questions, swap back to Subject + Verb order ("this jacket is").',
      },
      {
        kind: 'order',
        words: ['Do', 'you', 'know', 'how', 'much', 'this', 'costs?'],
        answer: 'Do you know how much this costs?',
        explain: 'Opener + "how much" + subject ("this") + verb ("costs").',
      },
    ],
    chatPrompt: 'Politely ask someone for directions or opening hours starting with "Could you tell me...".',
  },
  {
    num: 39,
    code: 'G039',
    chapterId: 'g_questions',
    cefr: 'B1',
    pdfPages: 'pp. 106–107',
    title: 'Question tags',
    subtitle: 'Checking agreement at the end of sentences',
    ruleSummary:
      'In spoken English, small questions called question tags are added to the ends of statements. A positive statement takes a negative tag, and a negative statement takes a positive tag.',
    formulaTiles: [
      { label: 'Positive statement (+)', tone: 'subj' },
      { label: 'Negative tag (-)?', tone: 'aux' },
    ],
    examples: [
      {
        ok: "That was such an exciting movie, wasn't it?",
        note: 'Match the auxiliary verb ("was" -> "wasn\'t") and pronoun ("it").',
      },
      {
        ok: "Your grandmother likes tea, doesn't she?",
        bad: "Your grandmother likes tea, isn't she?",
        note: 'Simple verbs without "be" borrow do/does/did for the tag.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Gerald has finished the gardening,',
        after: '?',
        options: ["hasn't he", "doesn't he", "isn't he"],
        answer: "hasn't he",
        explain: 'Mirror auxiliary "has" positively -> negative tag "hasn\'t he".',
      },
      {
        kind: 'choice',
        prompt: 'Add the right positive tag after a negative sentence:',
        options: [
          "There aren't any tickets left, are there?",
          "There aren't any tickets left, aren't there?",
          "There aren't any tickets left, is it?",
        ],
        answer: "There aren't any tickets left, are there?",
        explain: 'Negative "aren\'t there" pairs with positive "are there".',
      },
      {
        kind: 'order',
        words: ["It's", 'a', 'lovely', 'day,', "isn't", 'it?'],
        answer: "It's a lovely day, isn't it?",
        explain: 'Positive "It\'s" takes tag "isn\'t it?".',
      },
    ],
    chatPrompt: 'Say two opinions about today’s weather or a movie using a question tag at the end!',
  },
  {
    num: 40,
    code: 'G040',
    chapterId: 'g_questions',
    cefr: 'B1',
    pdfPages: 'p. 108',
    title: 'Short questions',
    subtitle: 'Showing surprise or interest in natural conversation',
    ruleSummary:
      'Short questions like "Did you?" or "Is she?" are a conversational way of showing interest or surprise. They keep the conversation moving rather than asking for brand-new facts.',
    formulaTiles: [
      { label: 'Match tense auxiliary', tone: 'aux' },
      { label: '+ Pronoun?', tone: 'subj' },
    ],
    examples: [
      {
        ok: '— "I met a famous chef yesterday." — "Did you? How exciting!"',
        note: 'Unlike question tags, keep the polarity positive ("Did you?", not "Didn\'t you?") to show interest.',
      },
      {
        ok: '— "My brother speaks five languages." — "Does he? That is amazing."',
        note: 'Reuse "do/does/did/is/are/have" matching the speaker’s verb.',
      },
    ],
    drills: [
      {
        kind: 'gap',
        before: 'Friend: "Lena is moving to Berlin." You: "',
        after: 'When does she leave?"',
        options: ['Is she?', 'Does she?', "Isn't she?"],
        answer: 'Is she?',
        explain: 'Echo "is moving" positively with "Is she?".',
      },
      {
        kind: 'choice',
        prompt: 'Pick the natural echo reply: "We have adopted a puppy!"',
        options: ['Have you?', 'Did you?', 'Are you?'],
        answer: 'Have you?',
        explain: 'Present perfect ("have adopted") echoes with "Have you?".',
      },
      {
        kind: 'order',
        words: ['Was', 'it', 'really', 'that', 'loud?'],
        answer: 'Was it really that loud?',
        explain: 'Respond naturally to a story with a short question.',
      },
    ],
    chatPrompt: 'Reply enthusiastically to a friend\'s news with a 2-word echo question like "Really? Did you?".',
    linkedSceneCode: '18',
  },
];
