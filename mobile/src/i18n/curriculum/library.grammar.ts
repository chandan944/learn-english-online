import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import {
  ZH_GRAMMAR_BLUEPRINTS,
  ZH_GRAMMAR_SECTIONS,
  ZH_GRAMMAR_UI,
} from './library.grammar.zh';
import {
  ES_GRAMMAR_BLUEPRINTS,
  ES_GRAMMAR_SECTIONS,
  ES_GRAMMAR_UI,
} from './library.grammar.es';
import {
  AR_GRAMMAR_BLUEPRINTS,
  AR_GRAMMAR_SECTIONS,
  AR_GRAMMAR_UI,
} from './library.grammar.ar';
import {
  FR_GRAMMAR_BLUEPRINTS,
  FR_GRAMMAR_SECTIONS,
  FR_GRAMMAR_UI,
} from './library.grammar.fr';

export interface LocalizedGrammarBlueprint {
  title: string;
  tip: string;
  exampleNative: string;
}

export interface LocalizedGrammarSection {
  title: string;
  summary: string;
}

export interface GrammarStudioLocale {
  cardsTabFmt: (solved: number, total: number) => string;
  mapTabFmt: (count: number) => string;
  allBlueprintsFmt: (count: number) => string;
  deductionTitle: string;
  deductionModes: {
    cant: string;
    might: string;
    must: string;
  };
  deductionHints: {
    cant: string;
    might: string;
    must: string;
  };
  checkPrefix: string;
}

export const EN_GRAMMAR_UI: GrammarStudioLocale = {
  cardsTabFmt: (solved, total) => `Grammar Cards (${solved}/${total})`,
  mapTabFmt: (count) => `All Topics (${count})`,
  allBlueprintsFmt: (count) => `All Blueprints (${count})`,
  deductionTitle: 'How Sure Are You?',
  deductionModes: {
    cant: "0% Can't be",
    might: '50% Might be',
    must: '99% Must be',
  },
  deductionHints: {
    cant: "0% IMPOSSIBLE: That can't be Sam (he is in Tokyo!).",
    might: '50% UNSURE: She might be on the train right now.',
    must: '99% CERTAIN: He must be at work (desk lights are on).',
  },
  checkPrefix: 'Check:',
};

export const HI_GRAMMAR_UI: GrammarStudioLocale = {
  cardsTabFmt: (solved, total) => `व्याकरण कार्ड (${solved}/${total})`,
  mapTabFmt: (count) => `सभी विषय (${count})`,
  allBlueprintsFmt: (count) => `सभी नियम (${count})`,
  deductionTitle: 'आप कितने निश्चित हैं?',
  deductionModes: {
    cant: "0% Can't be",
    might: '50% Might be',
    must: '99% Must be',
  },
  deductionHints: {
    cant: '0% असंभव: वह सैम नहीं हो सकता (वह तो टोक्यो में है!) — logic के लिए "can\'t be" बोलें, "mustn\'t be" नहीं।',
    might: '50% अनिश्चित: हो सकता है वह अभी ट्रेन में हो ("might be")।',
    must: '99% पक्का अनुमान: मेज़ की बत्ती जली है, तो वह ज़रूर काम पर होगा ("must be")।',
  },
  checkPrefix: 'जाँचें:',
};

export const DE_GRAMMAR_UI: GrammarStudioLocale = {
  cardsTabFmt: (solved, total) => `Grammatikkarten (${solved}/${total})`,
  mapTabFmt: (count) => `Alle Themen (${count})`,
  allBlueprintsFmt: (count) => `Alle Regeln (${count})`,
  deductionTitle: 'Wie sicher bist du?',
  deductionModes: {
    cant: "0% Can't be",
    might: '50% Might be',
    must: '99% Must be',
  },
  deductionHints: {
    cant: '0% UNMÖGLICH: Das kann nicht Sam sein (er ist in Tokio!) — logisches Gegenteil ist „can\'t be“, nie „mustn\'t“!',
    might: '50% UNSICHER: Sie sitzt vielleicht gerade im Zug („might be“).',
    must: '99% SICHER: Das Licht brennt — er muss im Büro sein („must be“).',
  },
  checkPrefix: 'Test:',
};

export const HI_GRAMMAR_BLUEPRINTS: Record<string, LocalizedGrammarBlueprint> = {
  g1: {
    title: 'अपूर्ण वर्तमान (Present Continuous)',
    tip: 'इस समय चल रहे काम या अस्थायी स्थिति के लिए प्रयोग करें (am/is/are + verb-ing)।',
    exampleNative: 'वह आज एक चमकीला पीला कोट पहने हुए है।',
  },
  g2: {
    title: 'तुलनात्मक विशेषण (-er / more)',
    tip: 'छोटे शब्दों में -er (faster) और लंबे शब्दों में आगे more (more comfortable) लगाएँ — दोनों एक साथ कभी न लगाएँ!',
    exampleNative: 'ट्रेन बस की तुलना में ज़्यादा तेज़ और आरामदायक होती है।',
  },
  g3: {
    title: 'भूतकाल के प्रश्न (Past Simple Questions)',
    tip: '"Did" पहले ही भूतकाल दिखा देता है, इसलिए उसके बाद हमेशा मूल क्रिया (visit, न कि visited) आती है।',
    exampleNative: 'क्या तुमने कल विज्ञान संग्रहालय देखा?',
  },
  g4: {
    title: 'भविष्य "Going to" बनाम "Will"',
    tip: 'पहले से सोची योजना -> going to; बातचीत में तुरंत लिया गया फ़ैसला -> will (\'ll)।',
    exampleNative: 'मैं शुक्रवार को रोम जाने वाला हूँ। रुको — मैं अभी अपना कोट ले आता हूँ!',
  },
  g5: {
    title: 'प्रथम शर्त वाक्य (First Conditional)',
    tip: 'संभावित भविष्य के लिए "If + Present" और मुख्य भाग में "will + क्रिया" रखें; "if" वाले हिस्से में कभी "will" न लगाएँ!',
    exampleNative: 'अगर कल बारिश हुई, तो हम कला संग्रहालय जाएँगे।',
  },
  g6: {
    title: 'पूर्ण वर्तमान — अनुभव (Present Perfect)',
    tip: 'बिना समय बताए जीवन के अनुभवों को अब से जोड़ता है ("ever" / "three times"); जाने और लौट आने के लिए "been" लगाएँ।',
    exampleNative: 'क्या तुमने कभी पनडुब्बी से यात्रा की है?',
  },
  g7: {
    title: 'कर्मवाच्य (Passive Voice Focus)',
    tip: 'जब काम करने वाले से ज़्यादा काम या परिणाम महत्वपूर्ण हो (be + V3), तब Passive प्रयोग करें।',
    exampleNative: 'ये लकड़ी की कुर्सियाँ क्योटो में हाथ से बनाई गई थीं।',
  },
  g8: {
    title: 'दूसरी शर्त व व्युत्क्रम (Inversion)',
    tip: 'काल्पनिक स्थिति के लिए "If + Past... would"; और "Rarely/Seldom" से शुरू होने पर सहायक क्रिया कर्ता से पहले आती है!',
    exampleNative: 'अगर मैं पाँच भाषाएँ धाराप्रवाह बोल पाता, तो संयुक्त राष्ट्र में काम करता।',
  },
  g9: {
    title: 'पुरानी आदत (Used to)',
    tip: 'बीते समय की वह आदत जो अब छूट चुकी है; नकारात्मक वाक्य में "didn\'t use to" (बिना -d) लिखें।',
    exampleNative: 'मैं पहले हर शाम वीडियो गेम खेलता था, पर अब पढ़ाई करता हूँ।',
  },
  g10: {
    title: 'तर्क और निश्चितता के मॉडल (Deduction)',
    tip: 'तार्किक निष्कर्ष में "must be" (99% पक्का) का उल्टा हमेशा "can\'t be" होता है, न कि "mustn\'t be"।',
    exampleNative: 'दरवाज़े पर सैम नहीं हो सकता — वह आज क्योटो में है!',
  },
  g11: {
    title: 'संबंधवाचक उपवाक्य (Who / Which / Where)',
    tip: 'व्यक्तियों के लिए who, चीज़ों के लिए which/that, और जहाँ कोई काम होता है उन जगहों के लिए where लगाएँ।',
    exampleNative: 'यह वही बेकरी है जहाँ से हमने ताज़ा क्रोइसैन खरीदे थे।',
  },
  g12: {
    title: 'परोक्ष कथन (Reported Speech Backshift)',
    tip: '"Tell" के बाद सुनने वाला (told me) ज़रूरी है, पर "said" के सीधे बाद "me" नहीं आता (said to me / said that)।',
    exampleNative: '"मैं व्यस्त हूँ" -> उसने मुझे बताया कि वह व्यस्त था।',
  },
  g13: {
    title: 'तीसरी शर्त — अतीत का पछतावा (Third Conditional)',
    tip: 'बीते समय की बदली न जा सकने वाली घटना के काल्पनिक परिणाम के लिए: If + had + V3 ... would have + V3।',
    exampleNative: 'अगर हम जल्दी निकलते, तो हमने फ़ेरी पकड़ ली होती।',
  },
  g14: {
    title: 'विशेष ज़ोर वाले वाक्य (Cleft Sentences)',
    tip: '"What ... is/was" से वाक्य शुरू कर मुख्य बात पर ख़ास रोशनी डालें (U87)।',
    exampleNative: 'जो चीज़ दृश्य शिक्षण को तेज़ बनाती है, वह है तुरंत संदर्भ दिखना।',
  },
  g15: {
    title: 'भविष्य पूर्ण काल (Future Perfect)',
    tip: 'भविष्य के किसी निश्चित समय ("by Friday") से पहले पूरा हो जाने वाला कार्य: will have + V3।',
    exampleNative: 'शुक्रवार शाम तक हम हर स्तर पूरा कर चुके होंगे।',
  },
  g16: {
    title: 'इच्छा और पछतावा (Wish + Past / had + V3)',
    tip: 'वर्तमान की अनहोनी इच्छा के लिए Wish + Past Simple, और बीते कल के पछतावे के लिए had + V3 लगाएँ।',
    exampleNative: 'काश मैं धाराप्रवाह जापानी बोल पाता! कल मुझे लगा काश मैं छाता लाया होता।',
  },
  g17: {
    title: 'पुष्टि प्रश्न (Question Tags)',
    tip: 'सकारात्मक वाक्य के पीछे नकारात्मक टैग और नकारात्मक के पीछे सकारात्मक टैग लगाएँ — सहायक क्रिया वही रहेगी!',
    exampleNative: 'आप पहले लंदन जा चुके हैं, है न?',
  },
  g18: {
    title: 'विभाज्य वाक्यांश क्रियाएँ (Separable Phrasals)',
    tip: 'यदि कर्म सर्वनाम (it / them) हो, तो वह हमेशा क्रिया और उपसर्ग के बीच में आएगा ("Turn it off", न कि "Turn off it")!',
    exampleNative: 'सोने से पहले लाइट बंद कर दें या "Turn it off" कहें।',
  },
  g19: {
    title: 'बराबरी की तुलना (as ... as)',
    tip: '"as ... as" के बीच हमेशा विशेषण का मूल रूप (cold, clear) आता है — कभी -er न जोड़ें।',
    exampleNative: 'यह ऑडियो ट्रैक स्टूडियो रिकॉर्डिंग जितना ही साफ़ है।',
  },
  g20: {
    title: 'Too बनाम Enough का सही क्रम',
    tip: 'Enough हमेशा विशेषण के बाद ("warm enough") और संज्ञा के पहले ("enough time") आता है!',
    exampleNative: 'बैग बहुत भारी है, पर हम काफ़ी मज़बूत हैं और हमारे पास पर्याप्त समय है।',
  },
  g21: {
    title: 'कर्मवाच्य — वर्तमान व भूतकाल',
    tip: 'U24: कर्मवाच्य में कर्ता से ज़्यादा ध्यान उस वस्तु पर होता है जिस पर काम हुआ है (Object + is/was + V3)।',
    exampleNative: 'ये चित्र हाथ से बनाए गए थे और कल अपलोड किए गए थे।',
  },
  g22: {
    title: 'पुरानी आदत — प्रश्न और नकारात्मक (Used to)',
    tip: 'U15: "Did she use to...?" और "didn\'t use to" दोनों में "use" बिना -d के आता है।',
    exampleNative: 'मैं हर बारिश वाली सुबह पैदल स्कूल जाया करता था।',
  },
  g23: {
    title: 'निष्कर्ष के मॉडल (Must / Might / Can\'t)',
    tip: 'U61: पक्के सबूत पर "must be", शक पर "might be", और असंभव बात पर हमेशा "can\'t be" बोलें।',
    exampleNative: 'उसका छाता टपक रहा है — बाहर ज़रूर बारिश हो रही होगी!',
  },
  g24: {
    title: 'संबंधवाचक वाक्य (U81 Relatives)',
    tip: 'जगह का नाम हो पर अंदर कोई कार्य घटित हो रहा हो तो "which" की जगह "where" लगाएँ।',
    exampleNative: 'यह वह शांत पुस्तकालय है जहाँ मैंने 1,500 शब्द सीखे।',
  },
  g25: {
    title: 'परोक्ष विनम्र प्रश्न (Indirect Questions)',
    tip: 'U38: "Could you tell me..." के बाद सीधे "कर्ता + क्रिया" (where the station is) रखें — प्रश्न उलट न करें!',
    exampleNative: 'क्या आप बता सकते हैं कि स्टेशन कहाँ है?',
  },
  g26: {
    title: 'भविष्य की समय-सीमा (Future Perfect Milestones)',
    tip: 'U21: तय समय ("by 5 PM") से पहले काम पूरा होने के लिए हमेशा "will have + V3" (न कि "will has")।',
    exampleNative: 'दिसंबर तक हम 1,500 से ज़्यादा अंग्रेज़ी शब्द सीख चुके होंगे।',
  },
};

export const DE_GRAMMAR_BLUEPRINTS: Record<string, LocalizedGrammarBlueprint> = {
  g1: {
    title: 'Verlaufsform Gegenwart (Present Continuous)',
    tip: 'Anders als im Deutschen braucht das Englische für Handlungen JETZT zwingend „am/is/are + -ing“.',
    exampleNative: 'Sie trägt heute (gerade) einen leuchtend gelben Mantel.',
  },
  g2: {
    title: 'Steigerung / Komparativ (-er / more)',
    tip: 'Kurze Adjektive erhalten -er (faster), lange „more“ (more comfortable); Vergleichswort ist immer „than“ (nicht als/then)!',
    exampleNative: 'Ein Zug ist schneller und bequemer als ein Bus.',
  },
  g3: {
    title: 'Fragen in der Vergangenheit (Did + Grundform)',
    tip: 'Nach „Did“ steht immer der reine Infinitiv (visit, NIE visited), da „Did“ schon die Vergangenheit trägt.',
    exampleNative: 'Hast du gestern das Wissenschaftsmuseum besucht?',
  },
  g4: {
    title: 'Zukunft: „Going to“ vs. „Will“',
    tip: 'Fest geplante Absicht -> going to; spontane Entscheidung im Moment -> will (\'ll).',
    exampleNative: 'Ich werde am Freitag nach Rom fliegen. Moment — ich hole schnell meinen Mantel!',
  },
  g5: {
    title: 'Bedingungssatz Typ 1 (First Conditional)',
    tip: 'Im „if“-Satz steht NIEMALS „will“ — immer Simple Present im Nebensatz, „will“ nur im Hauptsatz.',
    exampleNative: 'Wenn es morgen regnet, besuchen wir das Kunstmuseum.',
  },
  g6: {
    title: 'Gegenwartsbezogene Vergangenheit (Present Perfect)',
    tip: 'Verbindet Lebenserfahrungen ohne festen Zeitpunkt mit dem Jetzt; „been“ = dort gewesen und zurück.',
    exampleNative: 'Bist du jemals mit einem U-Boot gefahren?',
  },
  g7: {
    title: 'Passiv-Fokus (Passive Voice)',
    tip: 'Nutze „be + 3. Verbform“, wenn das Ergebnis wichtiger ist als die handelnde Person.',
    exampleNative: 'Diese Holzstühle wurden in Kyoto von Hand gebaut.',
  },
  g8: {
    title: 'Typ 2 & Inversion (Rarely have we...)',
    tip: 'Nach verneinenden Ausdrücken am Satzanfang („Rarely“, „Seldom“) rückt das Hilfsverb vor das Subjekt.',
    exampleNative: 'Wenn ich fünf Sprachen fließend spräche, würde ich bei der UNO arbeiten.',
  },
  g9: {
    title: 'Vergangene Gewohnheiten (Used to)',
    tip: 'Für Routinen von früher, die heute vorbei sind; in Verneinung und Frage fällt das -d weg („didn\'t use to“).',
    exampleNative: 'Früher habe ich jeden Abend Videospiele gespielt, aber jetzt lerne ich.',
  },
  g10: {
    title: 'Logische Schlussfolgerung (Deduction)',
    tip: 'Logisches Gegenteil von „must be“ (99 % sicher) ist im Englischen immer „can\'t be“ — NIE „mustn\'t be“!',
    exampleNative: 'Das kann unmöglich Sam an der Tür sein — er ist heute in Kyoto!',
  },
  g11: {
    title: 'Relativsätze (Who / Which / Where)',
    tip: 'Für Personen „who“, für Dinge „which/that“, und für Orte mit Handlung darin „where“.',
    exampleNative: 'Das ist die Bäckerei, wo wir frische Croissants gekauft haben.',
  },
  g12: {
    title: 'Indirekte Rede (Say vs. Tell & Zeitverschiebung)',
    tip: 'Nach „tell“ folgt immer ein Objekt („told me“), nach „say“ nie direkt („said that...“).',
    exampleNative: '„Ich bin beschäftigt“ -> Er sagte mir, dass er beschäftigt sei / war.',
  },
  g13: {
    title: 'Bedingungssatz Typ 3 (Bedauern)',
    tip: 'Für unveränderliche Vergangenheit: If + had + V3 ... would have + V3 (nie „would“ im if-Satz!).',
    exampleNative: 'Wenn wir früher losgegangen wären, hätten wir die Fähre noch erwischt.',
  },
  g14: {
    title: 'Spaltsätze zur Betonung (What-Clefts)',
    tip: 'U87: „What + Nebensatz + is/was...“ hebt den wichtigsten Gedanken am Satzende besonders hervor.',
    exampleNative: 'Was visuelles Lernen schnell macht, ist der sofortige Kontext.',
  },
  g15: {
    title: 'Vollendete Zukunft (Future Perfect)',
    tip: 'U21: Für etwas, das bis zu einem zukünftigen Zeitpunkt („by Friday“) abgeschlossen sein wird (will have + V3).',
    exampleNative: 'Bis Freitagabend werden wir jedes Level abgeschlossen haben.',
  },
  g16: {
    title: 'Wünsche & Bedauern (I wish...)',
    tip: 'U33: Gehe für irreale Gegenwartswünsche einen Schritt zurück ins Past Simple, für Vergangenes in „had + V3“.',
    exampleNative: 'Ich wünschte, ich spräche fließend Japanisch! Gestern wünschte ich, ich hätte einen Schirm mitgebracht.',
  },
  g17: {
    title: 'Bestätigungsfragen (Question Tags)',
    tip: 'U39: Positiver Satz + verneintes Anhängsel (und umgekehrt) mit demselben Hilfsverb — nicht pauschal „oder?“!',
    exampleNative: 'Du warst schon einmal in London, nicht wahr?',
  },
  g18: {
    title: 'Trennbare Phrasal Verbs (Turn it off)',
    tip: 'U55: Pronomen („it“, „them“) MÜSSEN zwischen Verb und Partikel stehen („put it on“, NIE „put on it“).',
    exampleNative: 'Mach das Licht aus oder „Turn it off“ vor dem Schlafengehen.',
  },
  g19: {
    title: 'Gleichheitsvergleich (as ... as)',
    tip: 'U96: Zwischen „as ... as“ steht immer die Grundform des Adjektivs (nie -er!).',
    exampleNative: 'Diese Audiospur ist genauso klar wie die Studioaufnahme.',
  },
  g20: {
    title: 'Wortstellung: Too vs. Enough',
    tip: 'U104: „enough“ steht HINTER Adjektiven („warm enough“), aber VOR Substantiven („enough time“)!',
    exampleNative: 'Die Tasche ist zu schwer, aber wir sind stark genug und haben genug Zeit.',
  },
  g21: {
    title: 'Passiv in Gegenwart & Vergangenheit',
    tip: 'U24: Objekt rückt nach vorn („is/was/were + V3“), ähnlich dem deutschen Vorgangspassiv mit „werden“.',
    exampleNative: 'Diese Bilder wurden von Hand gezeichnet und gestern hochgeladen.',
  },
  g22: {
    title: 'Fragen & Verneinung mit „used to“',
    tip: 'U15: Bei „Did she use to...?“ entfällt das -d am Ende von „use“.',
    exampleNative: 'Früher bin ich jeden regnerischen Morgen zu Fuß zur Grundschule gegangen.',
  },
  g23: {
    title: 'Logische Vermutungen (Must / Can’t)',
    tip: 'U61: Starke Beweise -> „must be“, unmöglich -> „can\'t be“ (Verwechslungsgefahr mit deutschem „muss nicht“!).',
    exampleNative: 'Sein Schirm tropft — draußen muss es gerade regnen!',
  },
  g24: {
    title: 'Relativsätze (Who / Which / Where)',
    tip: 'U81: Für einen Handlungsort immer „where“, nicht „which“ (außer bei Präposition am Ende).',
    exampleNative: 'Das ist die ruhige Bibliothek, in der ich 1.500 Wörter gelernt habe.',
  },
  g25: {
    title: 'Indirekte höfliche Fragen (Keine Inversion!)',
    tip: 'U38: Nach „Could you tell me...“ bleibt die normale Aussagereihenfolge Subjekt + Verb („where the station is“)!',
    exampleNative: 'Könnten Sie mir sagen, wo der Bahnhof ist?',
  },
  g26: {
    title: 'Meilensteine in der Zukunft (Future Perfect)',
    tip: 'U21: Mit „will have + V3“ bleibt „have“ bei jedem Subjekt unverändert (nie „will has“).',
    exampleNative: 'Bis Dezember werden wir über 1.500 englische Wörter gelernt haben.',
  },
};

export const HI_GRAMMAR_SECTIONS: LocalizedGrammarSection[] = [
  { title: 'वर्तमान और भूतकाल की नींव', summary: 'साधारण वर्तमान, अपूर्ण, आज्ञावाचक, भूतकाल और पुरानी आदतें।' },
  { title: 'भविष्य, कर्मवाच्य और शर्त वाक्य', summary: 'Going to/Will, Passive निर्माण और तीनों Conditionals।' },
  { title: 'प्रश्न रचना और परोक्ष कथन', summary: 'Object/Subject प्रश्न, विनम्र सवाल और Question Tags।' },
  { title: 'क्रिया रूप, Phrasals और मॉडल', summary: 'Action/State क्रियाएँ, विभाज्य Phrasals और अनुमान के मॉडल।' },
  { title: 'निर्धारक, उपवाक्य और उच्च वाक्य रचना', summary: 'Articles, मात्राएँ, Relative उपवाक्य, Clefts और Inversion।' },
  { title: 'विशेषण, संयोजक और संवाद प्रवाह', summary: 'तुलना, क्रिया-विशेषण, पूर्वसर्ग और विनम्र चर्चा।' },
];

export const DE_GRAMMAR_SECTIONS: LocalizedGrammarSection[] = [
  { title: 'Grundlagen: Gegenwart & Vergangenheit', summary: 'Simple/Continuous, Imperativ, Simple Past, Perfekt und „used to“.' },
  { title: 'Zukunft, Passiv & Bedingungssätze', summary: 'Going to/Will, Future Perfect, Passiv und Konditionalsätze.' },
  { title: 'Frageformen & Indirekte Rede', summary: 'Objekt-/Subjektfragen, Question Tags und Zeitverschiebung.' },
  { title: 'Verbmuster, Phrasal Verbs & Modalverben', summary: 'Zustandsverben, trennbare Phrasals und Vermutungsmodale.' },
  { title: 'Begleiter, Nebensätze & Fortgeschrittene Syntax', summary: 'Artikel, Mengenwörter, Relativsätze, Spaltsätze und Inversion.' },
  { title: 'Adjektive, Verknüpfungen & Gesprächsfluss', summary: 'Vergleiche, Adverbien, Präpositionen und Gesprächsführung.' },
];

export const GRAMMAR_UI_BUNDLES: Partial<Record<SourceLanguage, GrammarStudioLocale>> = {
  en: EN_GRAMMAR_UI,
  hi: HI_GRAMMAR_UI,
  de: DE_GRAMMAR_UI,
  zh: ZH_GRAMMAR_UI,
  es: ES_GRAMMAR_UI,
  ar: AR_GRAMMAR_UI,
  fr: FR_GRAMMAR_UI,
};

export function useGrammarStudioLocale(): GrammarStudioLocale {
  const { sourceLang } = useI18n();
  return GRAMMAR_UI_BUNDLES[sourceLang] ?? EN_GRAMMAR_UI;
}

export function getGrammarBlueprintGloss(
  id: string,
  lang: SourceLanguage
): LocalizedGrammarBlueprint | null {
  if (lang === 'hi') return HI_GRAMMAR_BLUEPRINTS[id] ?? null;
  if (lang === 'de') return DE_GRAMMAR_BLUEPRINTS[id] ?? null;
  if (lang === 'zh') return ZH_GRAMMAR_BLUEPRINTS[id] ?? null;
  if (lang === 'es') return ES_GRAMMAR_BLUEPRINTS[id] ?? null;
  if (lang === 'ar') return AR_GRAMMAR_BLUEPRINTS[id] ?? null;
  if (lang === 'fr') return FR_GRAMMAR_BLUEPRINTS[id] ?? null;
  return null;
}

export function getGrammarSectionGloss(
  idx: number,
  lang: SourceLanguage
): LocalizedGrammarSection | null {
  if (lang === 'hi') return HI_GRAMMAR_SECTIONS[idx] ?? null;
  if (lang === 'de') return DE_GRAMMAR_SECTIONS[idx] ?? null;
  if (lang === 'zh') return ZH_GRAMMAR_SECTIONS[idx] ?? null;
  if (lang === 'es') return ES_GRAMMAR_SECTIONS[idx] ?? null;
  if (lang === 'ar') return AR_GRAMMAR_SECTIONS[idx] ?? null;
  if (lang === 'fr') return FR_GRAMMAR_SECTIONS[idx] ?? null;
  return null;
}
