import type { LocalizedPath120UnitHint } from '../../screens/games/GrammarLevelRunner';

/**
 * Curated Hindi localizations for all 120 Grammar Guide units (G001–G120).
 */
export const PATH120_HI: Record<string, LocalizedPath120UnitHint> = {
  G001: {
    title: 'सामान्य वर्तमान काल (Present Simple)',
    subtitle: 'तथ्य, आदतें और नियमित कार्य',
    ruleSummary: 'सामान्य वर्तमान काल का प्रयोग पक्के तथ्यों, आदतों और रोज़ दोहराए जाने वाले कार्यों को बताने के लिए होता है। एकवचन (he, she, it) के साथ क्रिया में -s या -es लगता है।',
    bridgeTitle: 'हिंदी से तुलना',
    bridgeNote: 'हिंदी में "वह जाता है" और "वह जा रहा है" अलग हैं; अंग्रेज़ी में रोज़ की आदत के लिए हमेशा I go / he goes बोलें, he going नहीं।',
  },
  G002: {
    title: 'सामान्य वर्तमान नकारात्मक (Negative)',
    subtitle: 'is/are not तथा do not / does not का प्रयोग',
    ruleSummary: '"be" (is/am/are) के बाद सीधा not जोड़ें। बाकी क्रियाओं के लिए subject से पहले/साथ do not (don’t) या एकवचन में does not (doesn’t) लगाकर मूल क्रिया (V1) रखें।',
    bridgeTitle: 'मुख्य नियम',
    bridgeNote: 'does not लगने के बाद मुख्य क्रिया से -s हट जाता है: "She doesn’t work" सही है, "doesn’t works" ग़लत।',
  },
  G003: {
    title: 'सामान्य वर्तमान प्रश्न (Questions)',
    subtitle: 'be का उलटफेर और Do / Does से सवाल',
    ruleSummary: 'is/am/are से बने वाक्यों में सहायक क्रिया को कर्ता से पहले लाएँ। सामान्य क्रियाओं के सवाल हमेशा Do या Does से शुरू होते हैं।',
  },
  G004: {
    title: 'वर्तमान अपूर्ण / सतत काल (Present Continuous)',
    subtitle: 'इस समय जारी कार्य',
    ruleSummary: 'जो काम ठीक अभी बोलते समय हो रहा है, उसके लिए am/is/are + क्रिया-ing लगाएँ।',
  },
  G005: {
    title: 'वर्तमान काल का सारांश (Overview)',
    subtitle: 'आदतों बनाम अभी हो रहे काम में अंतर',
    ruleSummary: 'नियमित दिनचर्या व स्थायी सच्चाई के लिए Present Simple चुनें; अभी जारी या अस्थायी काम के लिए Present Continuous चुनें।',
  },
  G006: {
    title: 'आज्ञार्थक वाक्य (Imperatives)',
    subtitle: 'आदेश, निर्देश, चेतावनी और अनुरोध',
    ruleSummary: 'बिना कर्ता (You) के सीधे क्रिया के मूल रूप (Open, Sit) से आदेश या निर्देश दें; विनम्रता के लिए please या मनाही के लिए Don’t लगाएँ।',
  },
  G007: {
    title: 'सामान्य भूतकाल (Past Simple)',
    subtitle: 'निश्चित बीते समय में पूरे हुए कार्य',
    ruleSummary: 'जो काम अतीत के तय समय पर पूरा हो गया, उसके लिए क्रिया का दूसरा रूप (V2: worked, went, saw) प्रयोग करें।',
  },
  G008: {
    title: 'सामान्य भूतकाल नकारात्मक',
    subtitle: 'बीते समय में जो नहीं हुआ (did not + V1)',
    ruleSummary: 'भूतकाल में मना करने के लिए was/were + not अथवा अन्य क्रियाओं के साथ did not (didn’t) + मूल क्रिया (V1) लगाएँ।',
    bridgeTitle: 'सामान्य ग़लती से बचें',
    bridgeNote: 'didn’t के साथ हमेशा V1 आता है: "I didn’t go" बोलें, "I didn’t went" कभी नहीं।',
  },
  G009: {
    title: 'सामान्य भूतकाल प्रश्न',
    subtitle: 'Did / Was / Were से बीते समय के सवाल',
    ruleSummary: 'बीती घटनाओं पर सवाल पूछने के लिए Did + subject + V1, या अवस्था के लिए Was / Were को पहले रखें।',
  },
  G010: {
    title: 'भूत सतत काल (Past Continuous)',
    subtitle: 'बीते समय में किसी पल जारी कार्य',
    ruleSummary: 'अतीत के किसी क्षण जो काम चल रहा था (या जब किसी दूसरी घटना ने उसे बीच में रोका), वहाँ was/were + verb-ing का प्रयोग करें।',
  },
  G011: {
    title: 'वर्तमान पूर्ण काल (Present Perfect Simple)',
    subtitle: 'बीते कार्य जिनका असर या नतीजा अभी मौजूद है',
    ruleSummary: 'जब काम तो पहले हुआ पर उसका परिणाम, अनुभव या प्रभाव अभी तक जुड़ा हो, तो have/has + V3 (past participle) प्रयोग करें।',
    bridgeTitle: 'Past Simple बनाम Present Perfect',
    bridgeNote: 'यदि वाक्य में yesterday या last week जैसा बंद बीता समय हो, तो Past Simple बोलें; "just / already / yet" हो तो Present Perfect चुनें।',
  },
  G012: {
    title: 'वर्तमान पूर्ण सतत (Present Perfect Continuous)',
    subtitle: 'हाल तक लगातार चला काम जिसका असर अभी दिखता है',
    ruleSummary: 'पहले शुरू होकर अभी तक या ठीक अभी खत्म हुई निरंतर गतिविधि के लिए have/has been + verb-ing (for / since के साथ) उपयोग करें।',
  },
  G013: {
    title: 'पूर्ण भूतकाल (Past Perfect Simple)',
    subtitle: 'दो बीती घटनाओं में से जो पहले घटी',
    ruleSummary: 'अतीत की दो घटनाओं में जो काम पहले पूरा हो चुका था, उसके लिए had + V3 और बाद वाली घटना के लिए Past Simple रखें।',
  },
  G014: {
    title: 'पूर्ण भूत सतत (Past Perfect Continuous)',
    subtitle: 'दूसरी बीती घटना से पहले तक लगातार चला कार्य',
    ruleSummary: 'भूतकाल के किसी दूसरे बिंदु तक कोई काम कितनी देर से चल रहा था, यह बताने के लिए had been + verb-ing लगाएँ।',
  },
  G015: {
    title: '“Used to” और “would”',
    subtitle: 'पुरानी दोहराई गई आदतें और बीती स्थितियाँ',
    ruleSummary: 'जो आदतें या हालात पहले हुआ करते थे पर अब नहीं हैं, उनके लिए "used to + V1" बोलें; केवल पुरानी दोहराई क्रियाओं के लिए "would" भी आता है।',
  },
  G016: {
    title: 'भूतकाल की समीक्षा (Review)',
    subtitle: 'कहानियों में सही Past रूप चुनना',
    ruleSummary: 'अतीत की घटना, पृष्ठभूमि, पहले घटे काम और पुरानी आदतों के अनुसार Simple, Continuous व Perfect रूपों का संतुलन बनाएँ।',
  },
  G017: {
    title: '“Going to” के साथ भविष्य',
    subtitle: 'तय योजनाएँ और साफ़ दिखते अनुमान',
    ruleSummary: 'पहले से सोची योजना या सामने मौजूद सबूत से दिखने वाले भविष्य के लिए am/is/are + going to + V1 लगाएँ।',
  },
  G018: {
    title: '“Will” के साथ भविष्य',
    subtitle: 'तुरंत लिए निर्णय, वादे, प्रस्ताव और सामान्य अनुमान',
    ruleSummary: 'बोलते समय तुरंत लिया गया फ़ैसला, मदद की पेशकश, वादा या भविष्यवाणी जताने के लिए will + V1 प्रयोग करें।',
  },
  G019: {
    title: 'भविष्य के लिए वर्तमान काल',
    subtitle: 'समय-सारणी और पक्की व्यक्तिगत योजनाएँ',
    ruleSummary: 'ट्रेन/फ़्लाइट की समय-सारणी के लिए Present Simple और तय मुलाक़ातों के लिए Present Continuous भविष्य का अर्थ देता है।',
  },
  G020: {
    title: 'भविष्य सतत काल (Future Continuous)',
    subtitle: 'भविष्य के किसी तय समय पर चल रहा कार्य',
    ruleSummary: 'भविष्य में किसी ख़ास समय जो काम जारी रहेगा, उसके लिए will be + verb-ing प्रयोग करें।',
  },
  G021: {
    title: 'भविष्य पूर्ण काल (Future Perfect)',
    subtitle: 'तय समयसीमा से पहले पूरा हो जाने वाला कार्य',
    ruleSummary: 'भविष्य के किसी समय तक (by tomorrow, by 5pm) जो कार्य समाप्त हो चुका होगा, उसके लिए will have + V3 लिखें।',
  },
  G022: {
    title: 'अतीत से देखा गया भविष्य (Future in the Past)',
    subtitle: 'पुरानी उम्मीदें और अधूरी योजनाएँ',
    ruleSummary: 'जब बताना हो कि पहले कोई काम होने वाला था (was going to, would), तो अतीत के नज़रिए से भविष्य का रूप चुनें।',
  },
  G023: {
    title: 'भविष्य काल की समीक्षा',
    subtitle: 'will, going to, वर्तमान व पूर्ण भविष्य में चयन',
    ruleSummary: 'योजना (going to), तत्काल इच्छा (will), समय-सारणी (simple) और समयसीमा (will have) के बीच सही चुनाव करें।',
  },
  G024: {
    title: 'कर्मवाच्य (Passive Voice)',
    subtitle: 'कर्ता के बजाय क्रिया या परिणाम पर ज़ोर',
    ruleSummary: 'जब काम करने वाले से ज़्यादा काम या प्रभावित वस्तु ज़रूरी हो, तो be + V3 रूप का उपयोग करें; कर्ता बताने के लिए by लगाएँ।',
  },
  G025: {
    title: 'भूतकाल में कर्मवाच्य',
    subtitle: 'was / were / had been + V3 रचनाएँ',
    ruleSummary: 'बीते समय में क्या किया गया या किस पर असर पड़ा, इसके लिए was/were + V3 या had been + V3 का उपयोग करें।',
  },
  G026: {
    title: 'भविष्य में कर्मवाच्य',
    subtitle: 'will be / is going to be + V3',
    ruleSummary: 'आगे चलकर किसी चीज़ के साथ क्या किया जाएगा, यह जताने के लिए will be + V3 या is going to be + V3 लिखें।',
  },
  G027: {
    title: 'मॉडल्स के साथ कर्मवाच्य',
    subtitle: 'Modal + be / have been + V3',
    ruleSummary: 'संभावना, सलाह या नियम के कर्मवाच्य बनाने के लिए must / can / should / might के बाद be + V3 या have been + V3 लगाएँ।',
  },
  G028: {
    title: 'अन्य कर्मवाच्य रचनाएँ',
    subtitle: 'रिपोर्टिंग कर्मवाच्य व "have/get something done"',
    ruleSummary: 'औपचारिक ख़बरों ("It is said that...") और किसी से सेवा/काम करवाने ("have my hair cut") की विशेष रचनाएँ सीखें।',
  },
  G029: {
    title: 'शर्तिया वाक्य (Conditionals)',
    subtitle: 'Zero, First, Second और Third कंडीशनल',
    ruleSummary: 'सामान्य नियम (Zero), संभावित भविष्य (First), काल्पनिक वर्तमान (Second) और अतीत के अफ़सोस/परिकल्पना (Third) की शर्तें।',
  },
  G030: {
    title: 'अन्य शर्तिया वाक्य',
    subtitle: 'मिश्रित मॉडल्स, unless और विशेष शर्तें',
    ruleSummary: 'unless ("यदि नहीं"), provided that और mixed conditionals के ज़रिए शर्तों में सूक्ष्म अंतर व्यक्त करें।',
  },
  G031: {
    title: 'शर्तिया वाक्यों की समीक्षा',
    subtitle: 'Zero, 1st, 2nd और 3rd प्रकार की पहचान',
    ruleSummary: 'वास्तविक सच्चाई (Zero), संभव परिणाम (1st), असंभव वर्तमान कल्पना (2nd) और बीती अनहोनी कल्पना (3rd) में अंतर साधें।',
  },
  G032: {
    title: 'भविष्य की संभावनाएँ',
    subtitle: 'what if, suppose, संभावित बनाम असंभावित स्थितियाँ',
    ruleSummary: 'संभावना अधिक है या कम — इसे सही काल और suppose / what if जैसे शब्दों से सटीकता से दर्शाएँ।',
  },
  G033: {
    title: 'इच्छाएँ और पछतावा (Wishes & Regrets)',
    subtitle: 'वर्तमान व अतीत की चाहतों के लिए wish और if only',
    ruleSummary: 'वर्तमान से जुड़ी इच्छा के लिए wish + Past Simple और बीते समय के पछतावे के लिए wish + had + V3 प्रयोग करें।',
  },
  G034: {
    title: 'प्रश्न बनाना (Forming Questions)',
    subtitle: 'सहायक उलटफेर व do / does / did जोड़ना',
    ruleSummary: 'यदि वाक्य में सहायक क्रिया है तो उसे subject से पहले लाएँ; वरना do / does / did का सहारा लें।',
  },
  G035: {
    title: 'प्रश्नवाचक शब्द (Question Words)',
    subtitle: 'What, Where, When, Why, Who, Which, Whose, How',
    ruleSummary: 'विस्तृत जानकारी माँगने के लिए प्रश्नवाचक शब्द को वाक्य की शुरुआत में सहायक क्रिया से ठीक पहले रखें।',
  },
  G036: {
    title: 'खुले प्रश्न (Open Questions)',
    subtitle: 'बहु-शब्दीय प्रश्न साफ़ क्रम में बनाना',
    ruleSummary: 'What time, How many, Which kind जैसे विस्तृत प्रश्न समूहों का सही शब्द-क्रम (Wh-phrase + auxiliary + subject) सीखें।',
  },
  G037: {
    title: 'Object और Subject प्रश्न',
    subtitle: 'कब Who/What कर्ता बनता है और कब कर्म',
    ruleSummary: 'Object प्रश्न में do/does/did लगता है ("Who did you call?"); जब Who/What स्वयं कर्ता हो तो सहायक क्रिया नहीं लगती ("Who called you?")।',
  },
  G038: {
    title: 'अप्रत्यक्ष प्रश्न (Indirect Questions)',
    subtitle: 'विनम्र शुरुआत के बाद सीधा वाक्य क्रम',
    ruleSummary: '"Could you tell me..." या "Do you know..." के बाद प्रश्न जैसा उलटफेर हटाकर सीधा subject + verb क्रम रखें।',
    bridgeTitle: 'महत्त्वपूर्ण क्रम',
    bridgeNote: '"Do you know where the station IS?" बोलें — "where is the station?" नहीं।',
  },
  G039: {
    title: 'Question Tags',
    subtitle: 'वाक्य के अंत में पुष्टि करने वाले छोटे सवाल',
    ruleSummary: 'सकारात्मक वाक्य के अंत में नकारात्मक टैग (isn’t it?) और नकारात्मक वाक्य के अंत में सकारात्मक टैग (do you?) जोड़ें।',
  },
  G040: {
    title: 'छोटे प्रतिक्रिया प्रश्न (Short Questions)',
    subtitle: 'बातचीत में आश्चर्य या दिलचस्पी दिखाना',
    ruleSummary: '"Really? Did you?" या "Is she?" जैसे संक्षिप्त टैग से सुनने वाला बातचीत में सक्रिय दिलचस्पी जताता है।',
  },
  G041: {
    title: 'संक्षिप्त उत्तर (Short Answers)',
    subtitle: 'स्वाभाविक हाँ / नहीं के छोटे जवाब',
    ruleSummary: 'पूरा वाक्य दोहराने के बजाय "Yes, I do." या "No, she hasn’t." जैसे सहायक क्रिया आधारित छोटे उत्तर दें।',
  },
  G042: {
    title: 'प्रश्नों का सारांश',
    subtitle: 'सीधे, खुले, subject, tag और विनम्र प्रश्न चुनना',
    ruleSummary: 'संदर्भ और विनम्रता के स्तर के मुताबिक़ पाँचों प्रश्न शैलियों का सही मिलान करें।',
  },
  G043: {
    title: 'परोक्ष कथन (Reported Speech)',
    subtitle: 'उद्धरण चिह्नों के बिना किसी की बात आगे कहना',
    ruleSummary: 'किसी के कहे शब्दों को अपने शब्दों में सुनाते समय उद्धरण चिह्न हटाकर say/tell + that वाक्य जोड़ें।',
  },
  G044: {
    title: 'परोक्ष कथन में काल परिवर्तन',
    subtitle: 'Tense backshift तथा समय व स्थान बदलाव',
    ruleSummary: 'बीते कथन को दोहराते समय वर्तमान काल एक कदम पीछे भूतकाल में चला जाता है, और today -> that day बन जाता है।',
  },
  G045: {
    title: 'रिपोर्टिंग क्रियाएँ (Reporting Verbs)',
    subtitle: 'advise, remind, explain, promise, warn से भाव जोड़ना',
    ruleSummary: 'हर बार "said" कहने के बजाय इरादा स्पष्ट करने के लिए advised someone to, promised to या warned against प्रयोग करें।',
  },
  G046: {
    title: 'नकारात्मक परोक्ष कथन',
    subtitle: 'मनाही वाले कथन व आदेश रिपोर्ट करना',
    ruleSummary: 'नकारात्मक आदेश व चेतावनी रिपोर्ट करने के लिए "told / warned someone not to + V1" का साफ़ ढाँचा अपनाएँ।',
  },
  G047: {
    title: 'परोक्ष प्रश्न (Reported Questions)',
    subtitle: 'प्रश्न क्रम हटाकर if / whether या Wh- जोड़ना',
    ruleSummary: 'सवाल आगे बताते समय asked के बाद प्रश्न चिह्न और उलटफेर हटा दें; हाँ/ना सवालों के लिए if / whether लगाएँ।',
  },
  G048: {
    title: 'परोक्ष कथन की समीक्षा',
    subtitle: 'कब काल बदलना है और कब वर्तमान सत्य वैसा ही रहे',
    ruleSummary: 'सार्वभौमिक सत्य या अभी भी जारी बात रिपोर्ट करते समय वर्तमान काल वैसा ही रह सकता है।',
  },
  G049: {
    title: 'क्रियाओं के प्रकार (Types of Verbs)',
    subtitle: 'मुख्य क्रिया बनाम सहायक क्रिया (Auxiliary)',
    ruleSummary: 'मुख्य क्रियाएँ कार्य या स्थिति बताती हैं, जबकि be, do और have काल व प्रश्न बनाने में उनकी मदद करती हैं।',
  },
  G050: {
    title: 'Action और State क्रियाएँ',
    subtitle: 'विचार व भावना वाली क्रियाओं में -ing क्यों नहीं लगता',
    ruleSummary: 'जानने, पसंद करने या मालिक होने जैसी अवस्था क्रियाएँ (know, love, own) सामान्यतः continuous -ing में नहीं आतीं।',
  },
  G051: {
    title: 'Infinitives और Participles',
    subtitle: 'to-infinitive, -ing रूप और V3 कृदंत',
    ruleSummary: 'to + V1 उद्देश्य बताता है, और -ing तथा V3 रूप विशेषण या संयुक्त क्रिया बनाने में मुख्य भूमिका निभाते हैं।',
  },
  G052: {
    title: 'क्रिया पैटर्न (-ing बनाम to-infinitive)',
    subtitle: 'कौन-सी क्रिया किस रूप के साथ जुड़ती है',
    ruleSummary: 'enjoy, avoid के साथ हमेशा verb-ing और decide, hope के साथ to + V1 आता है; कुछ क्रियाएँ अर्थ बदलती हैं।',
  },
  G053: {
    title: 'कर्म के साथ क्रिया पैटर्न',
    subtitle: 'दो क्रियाओं के बीच व्यक्ति या वस्तु रखना',
    ruleSummary: 'ask, allow, advise जैसी क्रियाओं में "verb + object + to-infinitive" क्रम का ध्यान रखें।',
  },
  G054: {
    title: 'पूर्वसर्ग के साथ क्रिया पैटर्न',
    subtitle: 'Preposition के बाद हमेशा -ing क्यों आता है',
    ruleSummary: 'in, about, at, without या "look forward to" जैसे पूर्वसर्गों के ठीक बाद आने वाली क्रिया हमेशा -ing रूप में रहती है।',
  },
  G055: {
    title: 'फ़्रेज़ल क्रियाएँ (Phrasal Verbs)',
    subtitle: 'Verb + Particle तथा सर्वनाम बीच में रखने का नियम',
    ruleSummary: 'कई दो-भाग की क्रियाएँ (turn on, look up) सर्वनाम (it/them) आने पर दोनों भागों के बीच सर्वनाम लेती हैं: "turn it on"।',
  },
  G056: {
    title: 'मॉडल क्रियाएँ (Modal Verbs)',
    subtitle: 'कोई -s नहीं, कोई to नहीं, सीधा प्रश्न उलटफेर',
    ruleSummary: 'can, could, may, might, must, should सभी कर्ताओं के साथ एक जैसी रहती हैं और सीधे V1 के साथ आती हैं।',
  },
  G057: {
    title: 'क्षमता (Ability)',
    subtitle: 'Can, could और will be able to हर काल में',
    ruleSummary: 'वर्तमान योग्यता के लिए can, सामान्य अतीत क्षमता के लिए could, ख़ास सफल प्रयास के लिए was able to और भविष्य में will be able to चुनें।',
  },
  G058: {
    title: 'अनुमति, अनुरोध और प्रस्ताव',
    subtitle: 'औपचारिकता के अनुसार Can, Could या May चुनना',
    ruleSummary: 'दोस्तों में can, ज़्यादा शिष्टता के लिए could और औपचारिक सम्मान या अनुमति के लिए may का उपयोग करें।',
  },
  G059: {
    title: 'सुझाव और सलाह (Advice)',
    subtitle: 'Should, ought to, had better और विनम्र could',
    ruleSummary: 'अच्छी सलाह के लिए should / ought to, सौम्य विकल्प के लिए could और चेतावनी भरी सलाह के लिए had better चुनें।',
  },
  G060: {
    title: 'अनिवार्यता व मनाही (Obligations)',
    subtitle: 'Must बनाम have to बनाम "don’t have to"',
    ruleSummary: '"mustn’t" का अर्थ सख़्त मनाही है, जबकि "don’t have to" का अर्थ है कि करना ज़रूरी नहीं (मर्ज़ी आपकी)।',
    bridgeTitle: 'सबसे बड़ा अंतर',
    bridgeNote: '"You mustn’t pay" = पैसे देना मना है; "You don’t have to pay" = यह मुफ़्त है, देना जरूरी नहीं।',
  },
  G061: {
    title: 'तार्किक अनुमान (Deductions)',
    subtitle: 'Must be, can’t be और must have + V3 प्रमाण',
    ruleSummary: 'पक्के सबूत पर "must be / must have been", असंभव लगने पर "can’t be" और शक होने पर "might / could be" बोलें।',
  },
  G062: {
    title: 'संभावना (Possibility)',
    subtitle: 'वर्तमान व अतीत की अनिश्चितता के लिए might, may, could',
    ruleSummary: 'जब कुछ होने या बीते समय में घटित होने की पक्की ख़बर न हो, तो may / might / could + V1 या have + V3 उपयोग करें।',
  },
  G063: {
    title: 'आर्टिकल्स (Articles)',
    subtitle: 'a, an, the या शून्य आर्टिकल का स्वाभाविक चयन',
    ruleSummary: 'सामान्य पहली बार की एकवचन वस्तु के लिए a/an (ध्वनि अनुसार), विशिष्ट या पहले से ज्ञात के लिए the और सामान्य बहुवचन में कुछ नहीं लगाएँ।',
  },
  G064: {
    title: 'आर्टिकल्स की समीक्षा',
    subtitle: 'एकवचन, बहुवचन, अगणनीय व विशेष मुहावरे',
    ruleSummary: 'अगले शब्दों (school, prison, bed, महाद्वीप बनाम नदियाँ) के साथ आर्टिकल लगेगा या नहीं, इसका सही अभ्यास करें।',
  },
  G065: {
    title: '“This / that / these / those”',
    subtitle: 'पास बनाम दूर तथा एकवचन बनाम बहुवचन संकेत',
    ruleSummary: 'पास की चीज़ों के लिए this/these और दूरी या बीते समय की चीज़ों के लिए that/those का प्रयोग करें।',
  },
  G066: {
    title: '“No / none”',
    subtitle: 'संज्ञा के साथ शून्य मात्रा बनाम अकेला सर्वनाम',
    ruleSummary: '"no" हमेशा संज्ञा से ठीक पहले आता है ("no time"), जबकि "none" बिना संज्ञा के या "none of the..." के साथ आता है।',
  },
  G067: {
    title: '“Each / every”',
    subtitle: 'प्रत्येक अलग इकाई बनाम संपूर्ण समूह',
    ruleSummary: 'दो या अधिक अलग-अलग सदस्यों पर ज़ोर देने के लिए each और बड़े पूरे समूह के लिए every + एकवचन संज्ञा रखें।',
  },
  G068: {
    title: '“Either / neither / both”',
    subtitle: 'दो विकल्पों की तुलना: दोनों, एक या कोई नहीं',
    ruleSummary: 'दोनों के लिए both + बहुवचन क्रिया; दो में से एक या कोई नहीं के लिए either / neither + एकवचन संज्ञा लगाएँ।',
  },
  G069: {
    title: 'एकवचन और बहुवचन संज्ञाएँ',
    subtitle: 'अनियमित बहुवचन व हमेशा बहुवचन रहने वाले शब्द',
    ruleSummary: 'child -> children, tooth -> teeth जैसे अनियमित रूप और glasses, scissors जैसे हमेशा बहुवचन शब्दों का प्रयोग सीखें।',
  },
  G070: {
    title: 'गणनीय और अगणनीय संज्ञाएँ',
    subtitle: 'अगणनीय चीज़ों को इकाइयों व पात्रों से गिनना',
    ruleSummary: 'water, advice, luggage, furniture जैसी अगणनीय संज्ञाओं में -s न लगाएँ; "a bottle of / a piece of" जोड़कर गिनें।',
  },
  G071: {
    title: 'कर्ता-क्रिया समझौता (Subject–Verb Agreement)',
    subtitle: '-s से खत्म होने वाले एकवचन शब्द व समूह संज्ञाएँ',
    ruleSummary: 'news, physics, mathematics दिखने में बहुवचन लगते हैं पर एकवचन क्रिया (is) लेते हैं; लोग (people/police) बहुवचन क्रिया लेते हैं।',
  },
  G072: {
    title: 'भाववाचक और मूर्त संज्ञाएँ',
    subtitle: 'कब अर्थ के साथ संज्ञा की गिनती बदलती है',
    ruleSummary: 'देखने-छूने योग्य मूर्त वस्तुओं व भावना/विचार वाली भाववाचक संज्ञाओं (beauty, experience -> an experience) में अंतर समझें।',
  },
  G073: {
    title: 'यौगिक संज्ञाएँ (Compound Nouns)',
    subtitle: 'दो संज्ञाओं को जोड़ना और सही बहुवचन बनाना',
    ruleSummary: 'जब दो संज्ञाएँ मिलकर एक नाम बनाती हैं (toothbrush, bus stop), तो पहली विशेषता बताती है और मुख्य आखिरी शब्द बहुवचन बनता है।',
  },
  G074: {
    title: 'संख्याएँ (Numbers)',
    subtitle: 'गणना संख्या, क्रमसूचक (ordinal), दशमलव व बड़े आँकड़े',
    ruleSummary: 'गिनती (one, twenty), क्रम (1st, 2nd, 3rd), दशमलव (point) और अंग्रेज़ी शब्दावली में सैकड़ों-हज़ारों बोलने के नियम सीखें।',
  },
  G075: {
    title: 'मात्रा (Quantity)',
    subtitle: 'Some, any, a lot of, (a) few बनाम (a) little',
    ruleSummary: 'गिनने योग्य संज्ञाओं के साथ many / few और अगणनीय के साथ much / little लगाएँ; "a few" पर्याप्त है, "few" न के बराबर।',
  },
  G076: {
    title: 'अनुमानित मात्रा',
    subtitle: 'Almost all, about half, most और भिन्न',
    ruleSummary: 'सटीक आँकड़े न होने पर most of, nearly all, half of और a third जैसे स्वाभाविक अनुमान शब्दों का उपयोग करें।',
  },
  G077: {
    title: 'पुरुषवाचक सर्वनाम (Personal Pronouns)',
    subtitle: 'कर्ता सर्वनाम (I, he, they) बनाम कर्म सर्वनाम (me, him, them)',
    ruleSummary: 'क्रिया से पहले कर्ता सर्वनाम और क्रिया या पूर्वसर्ग (for, to, with) के बाद हमेशा कर्म सर्वनाम (me, us, them) रखें।',
  },
  G078: {
    title: 'निजवाचक सर्वनाम (Reflexive Pronouns)',
    subtitle: 'Myself, yourself, ourselves — स्वयं का कार्य या ज़ोर',
    ruleSummary: 'जब काम करने वाला और उसका असर झेलने वाला एक ही व्यक्ति हो ("taught myself"), तो -self / -selves सर्वनाम लगाएँ।',
  },
  G079: {
    title: 'अनिश्चयवाचक सर्वनाम',
    subtitle: 'Someone, anyone, no one, everything और एकवचन क्रिया',
    ruleSummary: '-one, -body, -thing वाले सभी सर्वनाम अर्थ में सर्वव्यापी होने के बावजूद व्याकरण में हमेशा एकवचन क्रिया (is/has) लेते हैं।',
  },
  G080: {
    title: 'अधिकार सूचक रूप (Possession)',
    subtitle: 'my बनाम mine बनाम ’s संबंध चिह्न',
    ruleSummary: 'संज्ञा से पहले my/our/their, संज्ञा की जगह mine/ours/theirs और स्वामित्व दर्शाने के लिए संज्ञा में ’s जोड़ें।',
  },
  G081: {
    title: 'सीमित संबंध उपवाक्य (Defining Relative)',
    subtitle: 'Who, which, that से मुख्य पहचान बताना',
    ruleSummary: 'कौन-सा व्यक्ति या वस्तु? इसकी सटीक पहचान देने वाला उपवाक्य बिना अल्पविराम के सीधे संज्ञा के बाद जुड़ता है।',
  },
  G082: {
    title: 'अतिरिक्त संबंध उपवाक्य (Non-Defining)',
    subtitle: 'अल्पविराम के बीच अतिरिक्त जानकारी जोड़ना',
    ruleSummary: 'पहले से स्पष्ट व्यक्ति या जगह के बारे में अतिरिक्त रोचक तथ्य देने के लिए कॉमा के बीच who / which रखें ("that" यहाँ नहीं आता)।',
  },
  G083: {
    title: 'अन्य संबंधवाचक संरचनाएँ',
    subtitle: 'Whose, where, when, why और संज्ञात्मक "what"',
    ruleSummary: 'मालिकाना हक़ के लिए whose, जगह पर where, समय पर when, कारण पर why और "the thing which" की जगह what जोड़ें।',
  },
  G084: {
    title: '“-ever” वाले प्रश्न शब्द',
    subtitle: 'Whoever, whatever, whichever, whenever, however',
    ruleSummary: '"कोई भी / कभी भी / किसी भी तरह" का खुला भाव व्यक्त करने के लिए प्रश्नवाचक शब्दों में -ever जोड़ें।',
  },
  G085: {
    title: '“There” का परिचय',
    subtitle: 'हर काल में अस्तित्व बताना (There is / was / has been)',
    ruleSummary: 'किसी स्थान पर किसी वस्तु या व्यक्ति की उपस्थिति बताने के लिए हर काल में "There + be" से वाक्य आरंभ करें।',
  },
  G086: {
    title: 'प्रारंभिक “It” (Dummy Subject)',
    subtitle: 'मौसम, समय, दूरी और विचार व्यक्त करने वाला कर्ता',
    ruleSummary: 'मौसम, तारीख़, दूरी या अपनी राय ("It is important to...") बताने के लिए खाली कर्ता "It" वाक्य के आगे रखें।',
  },
  G087: {
    title: 'फ़ोकस बदलना (Cleft Sentences)',
    subtitle: '"It was X that..." और "What I need is..." से ज़ोर',
    ruleSummary: 'किसी ख़ास शब्द या हिस्से पर मुख्य ध्यान खींचने के लिए वाक्यों को "It is..." या "What..." से तोड़कर विशेष ज़ोर दें।',
  },
  G088: {
    title: 'शब्द-क्रम उलटफेर (Inversion)',
    subtitle: 'औपचारिक प्रभाव: Never, Seldom, Not only, No sooner',
    ruleSummary: 'नकारात्मक शब्दों को वाक्य की शुरुआत में रखने पर सवाल की तरह सहायक क्रिया को कर्ता से आगे ले आएँ।',
  },
  G089: {
    title: 'शब्द लोप (Ellipsis)',
    subtitle: 'दोहराव से बचने के लिए समझे गए शब्द छोड़ देना',
    ruleSummary: 'and, but या तुलना के बाद जो शब्द स्पष्ट हों उन्हें छोड़कर भाषा को चुस्त और स्वाभाविक बनाएँ।',
  },
  G090: {
    title: 'Infinitive को संक्षिप्त करना',
    subtitle: 'अंत में "...to" रखकर विनम्र उत्तर (I’d love to)',
    ruleSummary: 'पूरी क्रिया दोहराने के बजाय केवल "to" पर रोककर ("wanted to", "used to") विनम्र और तेज़ संवाद बोलें।',
  },
  G091: {
    title: 'प्रतिस्थापन (Substitution)',
    subtitle: 'one, ones, so और do से पुराने शब्दों को बदलना',
    ruleSummary: 'एक ही संज्ञा बार-बार बोलने के बजाय "a red one / new ones", तथा पूरे कथन के लिए "I think so / Yes, I do" प्रयोग करें।',
  },
  G092: {
    title: 'विशेषण और उनका सही क्रम',
    subtitle: 'राय -> आकार -> उम्र -> रंग -> सामग्री क्रम',
    ruleSummary: 'अंग्रेज़ी में एक से अधिक विशेषण हमेशा तय क्रम (Opinion, Size, Age, Color, Origin, Material) में संज्ञा से पहले सजते हैं।',
  },
  G093: {
    title: 'तीव्रता मापनीय बनाम चरम विशेषण',
    subtitle: '"very tired" बनाम "absolutely exhausted"',
    ruleSummary: 'सामान्य विशेषणों से पहले very/quite और चरम विशेषणों (freezing, fantastic) से पहले absolutely/completely लगाएँ।',
  },
  G094: {
    title: 'तुलनात्मक विशेषण (Comparatives)',
    subtitle: 'दो चीज़ों की तुलना के लिए -er या more / less',
    ruleSummary: 'छोटे विशेषणों में -er + than (taller than) और लंबे शब्दों से पहले more / less + than (more interesting than) प्रयोग करें।',
  },
  G095: {
    title: 'दो तुलनात्मक एक साथ',
    subtitle: 'अनुपातिक बदलाव: "The faster..., the more..."',
    ruleSummary: 'जब एक बदलाव दूसरे बदलाव को सीधे बढ़ाए या घटाए, तो दोनों भागों की शुरुआत "The + comparative" से करें।',
  },
  G096: {
    title: '“As... as” तुलनाएँ',
    subtitle: 'बराबरी, अंतर और गुना तुलना बताना',
    ruleSummary: 'दो चीज़ों के बराबर होने पर "as + गुण + as" और कम होने पर "not as + गुण + as" बोलें।',
  },
  G097: {
    title: 'सर्वोत्तम विशेषण (Superlatives)',
    subtitle: 'समूह में सबसे ऊपर: the tallest, the best, the most',
    ruleSummary: 'तीन या अधिक में सर्वोच्च या निम्नतम स्तर बताने के लिए हमेशा "the" + -est / the most लगाएँ।',
  },
  G098: {
    title: 'रीतिवाचक क्रिया-विशेषण (Adverbs of Manner)',
    subtitle: 'काम कैसे हुआ (quietly, happily, well)',
    ruleSummary: 'क्रिया किस ढंग से की गई, यह बताने के लिए विशेषण में -ly जोड़ें; अनियमित रूप fast, hard और good -> well याद रखें।',
  },
  G099: {
    title: 'क्रिया-विशेषण की तुलना',
    subtitle: 'More fluently, harder व the most carefully',
    ruleSummary: '-ly से बने क्रिया-विशेषण more/most से तुलना करते हैं, जबकि छोटे रूप (fast, early, hard) -er/-est लेते हैं।',
  },
  G100: {
    title: 'मात्रा/तीव्रता वाले क्रिया-विशेषण',
    subtitle: 'तीव्रता बढ़ाना या घटाना (slightly, fairly, extremely)',
    ruleSummary: 'विशेषण या अन्य क्रिया-विशेषण के ठीक पहले थोड़ा (a bit), काफ़ी (fairly/very) या अत्यंत (extremely) रखकर सटीकता बढ़ाएँ।',
  },
  G101: {
    title: 'समय के क्रिया-विशेषण',
    subtitle: 'Just, already, yet, still और about to का सही स्थान',
    ruleSummary: 'अभी-अभी (just), पहले ही (already), अब तक नहीं (yet वाक्य के अंत में) और अब तक जारी (still) के ठीक नियम समझें।',
  },
  G102: {
    title: 'आवृत्ति क्रिया-विशेषण (Frequency)',
    subtitle: 'Always, usually, rarely, never की जगह',
    ruleSummary: 'एक-शब्दीय आवृत्ति शब्द मुख्य क्रिया से ठीक पहले, पर "be" (is/am/are) और सहायक क्रिया के ठीक बाद बैठते हैं।',
  },
  G103: {
    title: '“So” और “such”',
    subtitle: 'बिना संज्ञा बनाम संज्ञा सहित तीव्र ज़ोर देना',
    ruleSummary: '"so + विशेषण/क्रिया-विशेषण" ("so cold") और "such + (a/an) + विशेषण + संज्ञा" ("such a cold day") का फ़र्क़ पहचानें।',
  },
  G104: {
    title: '“Enough” और “too”',
    subtitle: 'संज्ञा से पहले बनाम विशेषण के बाद क्रम अंतर',
    ruleSummary: '"too" अधिकता बताकर विशेषण से पहले आता है; जबकि "enough" विशेषण के बाद और संज्ञा से पहले आता है ("old enough", "enough time")।',
  },
  G105: {
    title: 'पूर्वसर्ग (Prepositions)',
    subtitle: 'स्थान, समय, दिशा और साधन को साफ़ जोड़ना',
    ruleSummary: 'संज्ञा या सर्वनाम से ठीक पहले लगकर वाक्य के हिस्से को बाकी वाक्य से जोड़ने वाले छोटे महत्वपूर्ण शब्द।',
  },
  G106: {
    title: 'स्थान के पूर्वसर्ग (Place)',
    subtitle: 'in (घेरे के अंदर), on (सतह पर) और at (तय बिंदु) में अंतर',
    ruleSummary: 'बंद जगह/शहर के लिए in, सतह/सड़क/मंज़िल के लिए on और सटीक स्थान या पते पर होने के लिए at चुनें।',
  },
  G107: {
    title: 'समय के पूर्वसर्ग (Time)',
    subtitle: 'At (घड़ी समय), On (दिन/तारीख़), In (महीने/साल), Since/For',
    ruleSummary: 'घड़ी व त्योहार के लिए at, दिन व तारीख़ पर on, महीने/साल में in, शुरुआती बिंदु से since और अवधि के लिए for उपयोग करें।',
  },
  G108: {
    title: 'अन्य उपयोगी पूर्वसर्ग',
    subtitle: 'साधन (by), साथ (with), विषय (about) और अपवाद',
    ruleSummary: 'यात्रा के साधन (by train), उपकरण (with a key), विषय (about) और अपवाद (except) के सही पूर्वसर्ग प्रयोग।',
  },
  G109: {
    title: 'निश्चित आश्रित पूर्वसर्ग (Dependent Prepositions)',
    subtitle: 'क्रिया, विशेषण व संज्ञा से पक्के जुड़े पूर्वसर्ग',
    ruleSummary: 'interested in, depend on, good at, afraid of जैसे पक्के जोड़े अभ्यास के साथ स्वाभाविक रूप से याद करें।',
  },
  G110: {
    title: 'समान संयोजक (Coordinating Conjunctions)',
    subtitle: 'and, but, or, so, yet से बराबर उपवाक्य जोड़ना',
    ruleSummary: 'दो बराबर दर्जे के वाक्यों या शब्दों को जोड़, विरोध, विकल्प या नतीजे के आधार पर सरलता से जोड़ें।',
  },
  G111: {
    title: 'आश्रित संयोजक (Subordinating)',
    subtitle: 'Because, although, while, until, as soon as जोड़ना',
    ruleSummary: 'कारण, शर्त, विपरीत परिस्थिति या समय बताने वाला आश्रित उपवाक्य वाक्य के शुरू या अंत दोनों में लग सकता है।',
  },
  G112: {
    title: 'अतिरिक्त संयोजक शब्द',
    subtitle: 'Whereas, therefore, despite, in spite of, moreover',
    ruleSummary: 'तुलना और विपरीत स्थिति जताते समय "despite / in spite of + संज्ञा/-ing" और "although + पूरा वाक्य" में साफ़ अंतर रखें।',
  },
  G113: {
    title: 'संयोजकों की समीक्षा',
    subtitle: 'दोहरे संयोजक से बचना और सही विराम-चिह्न',
    ruleSummary: '"Although he ran fast, BUT he lost" जैसी दोहरे संयोजक वाली सामान्य त्रुटि से बचें — एक ही संयोजक काफ़ी है।',
  },
  G114: {
    title: 'उपसर्ग (Prefixes)',
    subtitle: 'un-, dis-, im-, re-, co-, non- से तुरंत अर्थ समझना',
    ruleSummary: 'शब्द के आगे जुड़कर विलोम (unhappy, impossible) या दोबारा (rewrite) का अर्थ बनाने वाले उपसर्ग पहचानें।',
  },
  G115: {
    title: 'प्रत्यय (Suffixes)',
    subtitle: '-ful, -less, -tion, -ness से शब्द-प्रकार बदलना',
    ruleSummary: 'अंत में जुड़कर क्रिया को संज्ञा (-tion, -ment) या संज्ञा को विशेषण (-ful, -less) में बदलने की कला सीखें।',
  },
  G116: {
    title: 'भ्रमित करने वाले वाक्यांश',
    subtitle: 'Used to vs be used to, make vs do, have sth done',
    ruleSummary: 'एक जैसे दिखने वाले पर अलग व्याकरण नियम वाले प्रमुख अंग्रेज़ी वाक्यांशों का सटीक उपयोग समझें।',
  },
  G117: {
    title: 'क्रम और तर्क व्यवस्थित करना',
    subtitle: 'To begin with, Moreover, Finally से सधा हुआ वर्णन',
    ruleSummary: 'कहानी या निबंध सुनाते समय श्रोता को साफ़ दिशा देने वाले प्रारंभिक, संवर्धक और समापन संकेतक शब्द प्रयोग करें।',
  },
  G118: {
    title: 'बात सुधारना और विषय बदलना',
    subtitle: 'विनम्र असहमति, "actually" और "By the way" से मोड़',
    ruleSummary: 'संवाद में किसी की बात सम्मान से सुधारने ("Actually...") या नया विषय छेड़ने ("By the way...") की कला।',
  },
  G119: {
    title: 'निर्णय और विनम्र संतुलन (Hedging)',
    subtitle: 'C1 संवाद में संतुलित और सोची-समझी राय रखना',
    ruleSummary: 'किसी बात को कठोर दावे के बजाय "It seems that", "tend to", "generally" जैसे संतुलित शब्दों में कहना सीखें।',
  },
  G120: {
    title: 'स्वाभाविक बातचीत (Making Conversation)',
    subtitle: 'रोचक प्रतिक्रियाएँ, सोचने के अंतराल व सहज प्रवाह',
    ruleSummary: '"I see", "That makes sense", "Let me think" जैसे स्वाभाविक जुड़ाव शब्दों से बातचीत को जीवंत और धाराप्रवाह रखें।',
  },
};
