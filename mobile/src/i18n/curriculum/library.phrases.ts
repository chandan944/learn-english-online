import type { RouteMode } from '../../components/PhrasesGrammarVisuals';
import type { PhraseCard } from '../../data/multiBooks';
import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import {
  ZH_IDIOMS_LIST,
  ZH_PHRASES_MAP,
  ZH_PHRASES_UI,
} from './library.phrases.zh';
import {
  ES_IDIOMS_LIST,
  ES_PHRASES_MAP,
  ES_PHRASES_UI,
} from './library.phrases.es';
import {
  AR_IDIOMS_LIST,
  AR_PHRASES_MAP,
  AR_PHRASES_UI,
} from './library.phrases.ar';
import {
  FR_IDIOMS_LIST,
  FR_PHRASES_MAP,
  FR_PHRASES_UI,
} from './library.phrases.fr';

export type PhraseScenarioKey = 'All' | PhraseCard['scenario'] | 'Idioms';

export interface LocalizedPhraseGloss {
  casual: string;
  polite: string;
  note: string;
}

export interface LocalizedIdiomGloss {
  meaning: string;
  note: string;
}

export interface PhrasesStudioLocale {
  polite: string;
  casual: string;
  allCountFmt: (count: number) => string;
  scenarios: Record<Exclude<PhraseScenarioKey, 'All'>, string>;
  idiomsHeadingFmt: (count: number) => string;
  fixPrefix: string;
  directionsMapTitle: string;
  routes: Record<RouteMode, string>;
  routeHints: Record<RouteMode, string>;
  scenarioEyebrowFmt: (scenarioLabel: string) => string;
  speakBtn: string;
  sendToFriendBtn: string;
}

export const EN_PHRASES_UI: PhrasesStudioLocale = {
  polite: 'Polite',
  casual: 'Casual',
  allCountFmt: (count) => `All (${count})`,
  scenarios: {
    Cafe: 'Cafe',
    Travel: 'Travel',
    Shopping: 'Shopping',
    Clinic: 'Clinic',
    Directions: 'Directions',
    Work: 'Work',
    Weekend: 'Weekend',
    Opinions: 'Opinions',
    Idioms: 'Idioms',
  },
  idiomsHeadingFmt: (count) => `Everyday & Workplace Idioms (${count} Visual Fixes)`,
  fixPrefix: 'FIX:',
  directionsMapTitle: 'Directions Map',
  routes: {
    straight: 'Straight On',
    left: 'Turn Left',
    right: 'Turn Right',
    second_right: '2nd Right',
  },
  routeHints: {
    straight: 'Go straight ahead (US) / straight on (UK) past the cafe.',
    left: 'Take the first left past the corner cafe.',
    right: 'Turn right at the crossroads by the bank.',
    second_right: 'Go past the first street and take the second right.',
  },
  scenarioEyebrowFmt: (scenarioLabel) => `${scenarioLabel.toUpperCase()} SCENARIO`,
  speakBtn: 'Speak',
  sendToFriendBtn: 'Send to Friend',
};

export const HI_PHRASES_UI: PhrasesStudioLocale = {
  polite: 'विनम्र (Polite)',
  casual: 'अनौपचारिक (Casual)',
  allCountFmt: (count) => `सभी (${count})`,
  scenarios: {
    Cafe: 'कैफ़े',
    Travel: 'यात्रा',
    Shopping: 'खरीदारी',
    Clinic: 'क्लिनिक',
    Directions: 'दिशाएँ',
    Work: 'कार्यालय',
    Weekend: 'सप्ताहांत',
    Opinions: 'राय व विचार',
    Idioms: 'मुहावरे',
  },
  idiomsHeadingFmt: (count) => `दैनिक और कार्यस्थल मुहावरे (${count} दृश्य सुधार)`,
  fixPrefix: 'सुधारें:',
  directionsMapTitle: 'दिशा-निर्देश मानचित्र',
  routes: {
    straight: 'सीधे चलें',
    left: 'बाएँ मुड़ें',
    right: 'दाएँ मुड़ें',
    second_right: 'दूसरा दायाँ',
  },
  routeHints: {
    straight: 'कैफ़े के पास से बिल्कुल सीधे आगे बढ़ें।',
    left: 'कोने वाले कैफ़े के बाद पहली बाईं गली लें।',
    right: 'बैंक वाले चौराहे पर दाईं ओर मुड़ें।',
    second_right: 'पहली सड़क पार करें और दूसरे मोड़ से दाएँ मुड़ें।',
  },
  scenarioEyebrowFmt: (scenarioLabel) => `${scenarioLabel} परिस्थिति`,
  speakBtn: 'सुनें',
  sendToFriendBtn: 'मित्र को भेजें',
};

export const DE_PHRASES_UI: PhrasesStudioLocale = {
  polite: 'Höflich (Polite)',
  casual: 'Locker (Casual)',
  allCountFmt: (count) => `Alle (${count})`,
  scenarios: {
    Cafe: 'Café',
    Travel: 'Reisen',
    Shopping: 'Einkaufen',
    Clinic: 'Arzt & Klinik',
    Directions: 'Wegbeschreibung',
    Work: 'Arbeit & Büro',
    Weekend: 'Wochenende',
    Opinions: 'Meinungen',
    Idioms: 'Redewendungen',
  },
  idiomsHeadingFmt: (count) => `Alltags- & Berufsredewendungen (${count} Übungen)`,
  fixPrefix: 'KORREKTUR:',
  directionsMapTitle: 'Wegbeschreibungskarte',
  routes: {
    straight: 'Geradeaus',
    left: 'Links abbiegen',
    right: 'Rechts abbiegen',
    second_right: '2. rechts',
  },
  routeHints: {
    straight: 'Gehen Sie geradeaus (US: straight ahead / UK: straight on) am Café vorbei.',
    left: 'Nehmen Sie die erste Straße links nach dem Eckcafé.',
    right: 'Biegen Sie an der Kreuzung bei der Bank rechts ab.',
    second_right: 'Gehen Sie an der ersten Straße vorbei und biegen Sie die zweite rechts ab.',
  },
  scenarioEyebrowFmt: (scenarioLabel) => `${scenarioLabel.toUpperCase()}-SZENARIO`,
  speakBtn: 'Anhören',
  sendToFriendBtn: 'An Freund senden',
};

export const HI_PHRASES_MAP: Record<string, LocalizedPhraseGloss> = {
  p1: {
    casual: 'क्या मुझे एक आइस्ड लाटे और क्रोइसैन मिल सकता है?',
    polite: 'कृपया क्या आप मुझे एक आइस्ड लाटे और क्रोइसैन दे सकते हैं?',
    note: 'कैफ़े काउंटर पर स्वाभाविक तरीक़े से ऑर्डर करने का वाक्य।',
  },
  p2: {
    casual: 'बाक़ी छुट्टे आप रख लीजिए!',
    polite: 'जब समय हो, तो क्या हम बिल देख सकते हैं?',
    note: 'अमरीकी अंग्रेज़ी में bill को "check" और ब्रिटिश में "bill" कहते हैं।',
  },
  p3: {
    casual: 'लंदन जाने वाली फ्लाइट किस गेट से जाती है?',
    polite: 'क्षमा करें, क्या आप बता सकते हैं कि सामान लेने की जगह कहाँ है?',
    note: 'एयरपोर्ट चेक-इन और सामान (baggage claim) के लिए ज़रूरी वाक्य।',
  },
  p4: {
    casual: 'क्या यह जैकेट मीडियम साइज़ में मिलेगी?',
    polite: 'क्या आपके पास ये स्नीकर्स थोड़े छोटे नंबर में हैं?',
    note: 'रंग या साइज़ पूछने के लिए "Does it come in..." बोलें।',
  },
  p5: {
    casual: 'मंगलवार से मेरे गले में खराश है।',
    polite: 'मेरे सिर में दर्द है और हल्का बुखार है।',
    note: 'लक्षणों के साथ समय बताने के लिए "since" (से) जोड़ें।',
  },
  p6: {
    casual: 'बैंक से आगे सीधे जाइए और बाएँ मुड़ जाइए।',
    polite: 'माफ़ कीजिए, क्या यहाँ पैदल दूरी पर कोई दवा की दुकान है?',
    note: 'बैंक या पार्क जैसे पक्के निशान बताने से रास्ता समझना आसान होता है।',
  },
  p7: {
    casual: 'मैं अपनी स्क्रीन शेयर करता हूँ ताकि आप ड्राफ़्ट देख सकें।',
    polite: 'क्या हम गुरुवार की कॉल शुक्रवार सुबह कर सकते हैं?',
    note: 'ऑनलाइन मीटिंग में विनम्र और साफ़ बातचीत के वाक्यांश।',
  },
  p8: {
    casual: 'सच कहूँ तो मैं आपसे पूरी तरह सहमत हूँ।',
    polite: 'आपकी बात सही है, हालाँकि मैं इसे थोड़ा अलग नज़रिए से देखता हूँ।',
    note: 'असहमति को नरमी और सम्मान के साथ रखने का तरीक़ा।',
  },
  p9: {
    casual: 'क्या कॉफ़ी के लिए ओट मिल्क है?',
    polite: 'क्या मैं एक ब्लूबेरी मफ़िन पैक करवा कर ले जा सकता हूँ?',
    note: 'साथ ले जाने को ब्रिटिश अंग्रेज़ी में "Takeaway" और अमरीकी में "To go" कहते हैं।',
  },
  p10: {
    casual: 'शहर के बीच जाने के लिए टैक्सी कहाँ मिलेगी?',
    polite: 'क्या आप देख सकते हैं कि मेरी खिड़की वाली सीट पक्की है?',
    note: 'ट्रैवल काउंटर पर स्पष्ट सवाल पूछने के लिए।',
  },
  p11: {
    casual: 'क्या आज इस चमड़े के बैग पर छूट है?',
    polite: 'माफ़ कीजिए, अगर यह फ़िट न आए तो क्या मैं इसे वापस कर सकता हूँ?',
    note: 'सामान बदलते समय रसीद (receipt) हमेशा संभाल कर रखें।',
  },
  p12: {
    casual: 'दौड़ने के बाद मेरे घुटने में दर्द शुरू हुआ।',
    polite: 'क्या मुझे ये गोलियाँ खाने से पहले या बाद में लेनी चाहिए?',
    note: 'डॉक्टर और दवा निर्देश साफ़ समझने के लिए।',
  },
  p13: {
    casual: 'यह डाकघर के बिल्कुल सामने है।',
    polite: 'यहाँ से पैदल जाना तेज़ रहेगा या मेट्रो लेना?',
    note: 'आने-जाने के दो विकल्पों की तुलना करने का सही तरीक़ा।',
  },
  p14: {
    casual: 'प्रस्तुति के बाद थोड़ी देर बात करते हैं (touch base)।',
    polite: 'क्या आप मीटिंग के एजेंडे में हमारे तिमाही आँकड़े जोड़ देंगे?',
    note: '"Touch base" यानी किसी विषय पर जल्दी दोबारा संपर्क करना।',
  },
  p15: {
    casual: 'क्या शनिवार को हाइकिंग पर चलने का मन है?',
    polite: 'क्या आप झील किनारे कैफ़े में लंच करना पसंद करेंगे?',
    note: 'वीकेंड के लिए दोस्ताना आमंत्रण।',
  },
  p16: {
    casual: 'आज रात तो बस घर पर आराम करूँगा।',
    polite: 'बहुत अच्छा विचार है, चलिए रविवार दोपहर की योजना बनाते हैं।',
    note: 'आरामदेह बनाम औपचारिक विनम्र जवाब।',
  },
  p17: {
    casual: 'यह बात मुझे बिल्कुल समझ आ गई!',
    polite: 'मेरी राय में रोज़ ज़ोर से बोलकर अभ्यास करना सबसे कारगर है।',
    note: 'बातचीत में अपनी सहमति व अनुभव जोड़ने का सुंदर ढंग।',
  },
  p18: {
    casual: 'माफ़ करना, मेरी फ्लाइट एक घंटे लेट थी।',
    polite: 'क्या फ़ेरी (नौका) से जाने के लिए पासपोर्ट ज़रूरी है?',
    note: 'यात्रा में देरी और सीमा जाँच से जुड़े वाक्य।',
  },
  p19: {
    casual: 'चलिए अब समेटते हैं और अगले कदम लिख लेते हैं।',
    polite: 'संक्षेप में, डिज़ाइन पर सभी की आम सहमति बन गई है।',
    note: 'मीटिंग को प्रभावशाली ढंग से समाप्त करने वाले वाक्यांश।',
  },
  p20: {
    casual: 'क्या यहाँ कॉन्टैक्टलेस कार्ड से भुगतान हो जाएगा?',
    polite: 'क्या आप इस लकड़ी के डिब्बे को गिफ़्ट पैक कर देंगे?',
    note: 'काउंटर भुगतान और पैकिंग से जुड़े वाक्य।',
  },
  p21: {
    casual: 'बैंक से आगे सीधे जाइए और दूसरे मोड़ से दाएँ मुड़िए।',
    polite: 'माफ़ करें, क्या स्टेशन तक जाने के लिए कोई पैदल रास्ता है?',
    note: 'पैदल रास्ते को ब्रिटिश में "footpath" और अमरीकी में "sidewalk" कहते हैं।',
  },
  p22: {
    casual: 'टाउन हॉल के ठीक बाद बाएँ मुड़ जाएँ।',
    polite: 'क्या आप इस नक़्शे पर दिखा सकते हैं कि पुल कहाँ है?',
    note: 'रास्ते के प्रमुख स्थानों (landmarks) की मदद से रास्ता पूछना।',
  },
  p23: {
    casual: 'क्या डिस्प्ले बोर्ड पर हमारा गेट बदल गया है?',
    polite: 'क्या आप बता सकते हैं कि एक्सप्रेस ट्रेन किस प्लेटफ़ॉर्म से छूटेगी?',
    note: 'रेलवे के लिए अमरीकी में "track" और ब्रिटिश में "platform" चलता है।',
  },
  p24: {
    casual: 'क्या मैं चेक-इन से पहले सूटकेस रिसेप्शन पर रख सकता हूँ?',
    polite: 'मैं होटल में अपना प्रवास एक रात और बढ़ाना चाहूँगा।',
    note: 'होटल बुकिंग और रिसेप्शन बातचीत के काम के वाक्य।',
  },
  p25: {
    casual: 'मैं अभी काम में बहुत व्यस्त (snowed under) हूँ — क्या तीन बजे कॉल करूँ?',
    polite: 'क्या हम लंच से पहले प्रगति पर एक छोटी चर्चा रख सकते हैं?',
    note: '"Snowed under" एक मुहावरा है जिसका अर्थ है काम से पूरी तरह दबा होना।',
  },
  p26: {
    casual: 'क्या आप पाँच बजे तक एक मोटा अनुमान (ballpark figure) दे सकते हैं?',
    polite: 'संक्षेप में (in a nutshell), हमारे उत्पाद लॉन्च की समय-सीमा तय है।',
    note: 'ऑफ़िस में समय और अनुमान से जुड़े लोकप्रिय अंग्रेज़ी मुहावरे।',
  },
  p27: {
    casual: 'कृपया खिड़की के पास दो लोगों की मेज़ मिलेगी?',
    polite: 'क्या हम मिठाई (डेज़र्ट) का मेन्यू भी देख सकते हैं?',
    note: 'रेस्तराँ में सीट माँगने और ऑर्डर बढ़ाने का विनम्र तरीक़ा।',
  },
  p28: {
    casual: 'अभी तो मैं बस देख रहा हूँ, धन्यवाद।',
    polite: 'क्या तीस दिनों के भीतर मुफ़्त एक्सचेंज की सुविधा मिलती है?',
    note: 'दुकान में सामान देखते समय विक्रेता से सहज जवाब।',
  },
  p29: {
    casual: 'क्या अगले हफ़्ते दोबारा जाँच के लिए आना होगा?',
    polite: 'क्या आप इन गोलियों की रोज़ की सही मात्रा बता सकते हैं?',
    note: 'क्लिनिक व दवा दुकान में सुरक्षा और ख़ुराक की पुष्टि के लिए।',
  },
  p30: {
    casual: 'ठीक बात है — तो फिर प्लान बी के साथ चलते हैं।',
    polite: 'आपके सारांश से मैं इससे ज़्यादा सहमत नहीं हो सकता।',
    note: '"I couldn\'t agree more" यानी पूरी तरह सहमत होना!',
  },
  p31: {
    casual: 'क्या खिड़की के पास वाली यह सीट खाली है?',
    polite: 'क्या आप शहर के केंद्र तक जाने वाली सीधी ट्रेन बता सकते हैं?',
    note: 'यात्रा के दौरान सीट और रूट पूछने के आसान वाक्य।',
  },
  p32: {
    casual: 'हमने माया लिन के नाम से कमरा बुक किया है।',
    polite: 'क्या आज हम तय समय से थोड़ा पहले चेक-इन कर सकते हैं?',
    note: 'होटल फ्रंट डेस्क पर विनम्र अनुरोध।',
  },
  p33: {
    casual: 'मेरी कॉफ़ी में चीनी मत डालिए, शुक्रिया!',
    polite: 'क्या मुझे यह दूध की जगह ओट मिल्क के साथ मिल सकती है?',
    note: 'अपनी पसंद के अनुसार पेय में बदलाव बोलना।',
  },
  p34: {
    casual: 'क्या खिड़की के पास कोई खाली मेज़ है?',
    polite: 'क्षमा करें, क्या हम केक का एक और टुकड़ा मँगवा सकते हैं?',
    note: 'रेस्तराँ में अतिरिक्त ऑर्डर देने का शिष्ट रूप।',
  },
  p35: {
    casual: 'क्या मैं कार्ड या फ़ोन टैप से पेमेंट कर सकता हूँ?',
    polite: 'कृपया क्या आप इन चीज़ों को अलग-अलग पैक कर सकते हैं?',
    note: 'बिलिंग और गिफ़्ट पैकिंग के व्यावहारिक वाक्य।',
  },
  p36: {
    casual: 'यह शर्ट मुझे थोड़ी तंग लग रही है।',
    polite: 'मैं अपनी रसीद के साथ इसका साइज़ बदलवाना चाहूँगा।',
    note: 'कपड़ों की फिटिंग और एक्सचेंज करने की सही अंग्रेज़ी।',
  },
  p37: {
    casual: 'निगलते समय मेरे गले में दर्द महसूस हो रहा है।',
    polite: 'क्या यह दवाई भोजन से पहले लेनी है या बाद में?',
    note: 'डॉक्टर को लक्षण और दवा का समय साफ़ बताना।',
  },
  p38: {
    casual: 'बस लाइब्रेरी से आगे सीधे जाएँ और बाएँ मुड़ें।',
    polite: 'क्या आप मुझे पास के सबवे प्रवेश की दिशा बता सकते हैं?',
    note: 'सरल स्थानीय चिह्नों से दिशा समझाना।',
  },
  p39: {
    casual: 'आप पाँच मिनट में पैदल पार्क पहुँच सकते हैं।',
    polite: 'क्या मैं सिटी हॉल के लिए सही दिशा में जा रहा हूँ?',
    note: 'पैदल समय और अपनी दिशा की पक्की पुष्टि करना।',
  },
  p40: {
    casual: 'क्या हम आज की मीटिंग तीन बजे कर सकते हैं?',
    polite: 'मैं अपनी स्क्रीन शेयर करता हूँ ताकि सबको स्लाइड दिखे।',
    note: 'रोज़मर्रा की ऑनलाइन कॉल और समय तालमेल के वाक्य।',
  },
  p41: {
    casual: 'फ़ाइल जल्दी भेजने के लिए बहुत-बहुत धन्यवाद!',
    polite: 'कृपया रिपोर्ट देखने के बाद मुझे ज़रूर बताएँ।',
    note: 'काम में आभार और फॉलो-अप जताने के विनम्र तरीके।',
  },
  p42: {
    casual: 'शुक्रवार को काम के बाद डिनर पर चलोगे?',
    polite: 'क्या आप रविवार सुबह हमारे साथ हाइक पर चलने के लिए खाली हैं?',
    note: 'दोस्तों के साथ वीकेंड कार्यक्रम तय करने के वाक्य।',
  },
  p43: {
    casual: 'मज़ेदार लग रहा है! मुझे भी शामिल समझो (Count me in)।',
    polite: 'बहुत अच्छा लग रहा है, मुझे बुलाने के लिए धन्यवाद!',
    note: 'निमंत्रण ख़ुशी से स्वीकार करने के दो प्राकृतिक तरीके।',
  },
  p44: {
    casual: 'ईमानदारी से कहूँ तो मुझे सरल डिज़ाइन ज़्यादा पसंद है।',
    polite: 'मेरे दृष्टिकोण से, साफ़ चित्र शुरुआती विद्यार्थियों की सबसे तेज़ मदद करते हैं।',
    note: 'अपनी पसंद व तर्क को सरल और स्पष्ट शब्दों में रखना।',
  },
  p45: {
    casual: 'एक सेकंड रुकें — आपका इससे क्या मतलब था?',
    polite: 'क्या आप एक छोटा उदाहरण दे सकते हैं ताकि मैं बेहतर समझ सकूँ?',
    note: 'अंग्रेज़ी सीखते समय बात न समझ आने पर विनम्रता से दोबारा पूछना।',
  },
};

export const DE_PHRASES_MAP: Record<string, LocalizedPhraseGloss> = {
  p1: {
    casual: 'Kann ich bitte einen Iced Latte und ein Croissant bekommen?',
    polite: 'Hätten Sie bitte einen Iced Latte und ein Croissant für mich?',
    note: 'Natürliche Bestellung an der Café-Theke.',
  },
  p2: {
    casual: 'Stimmt so! (Der Rest ist für Sie!)',
    polite: 'Könnten wir bitte die Rechnung haben, wenn Sie kurz Zeit haben?',
    note: 'US: check · UK: bill.',
  },
  p3: {
    casual: 'Von welchem Gate fliegt die Maschine nach London ab?',
    polite: 'Entschuldigung, könnten Sie mir sagen, wo die Gepäckausgabe ist?',
    note: 'Wichtige Sätze für Check-in und Flughafen.',
  },
  p4: {
    casual: 'Gibt es diese Jacke auch in Größe M?',
    polite: 'Haben Sie diese Turnschuhe auch eine Nummer kleiner?',
    note: 'Nutze „Does it come in...“ für Größen und Farben.',
  },
  p5: {
    casual: 'Ich habe seit Dienstag Halsschmerzen.',
    polite: 'Mein Kopf tut weh und ich habe leichtes Fieber.',
    note: 'Kombiniere Zeitdauer („since“) klar mit Beschwerden.',
  },
  p6: {
    casual: 'Geh geradeaus an der Bank vorbei und dann links.',
    polite: 'Entschuldigung, gibt es hier eine Apotheke in Laufnähe?',
    note: 'Klare Orientierungspunkte erleichtern die Wegbeschreibung.',
  },
  p7: {
    casual: 'Ich teile mal meinen Bildschirm, damit du den Entwurf siehst.',
    polite: 'Könnten wir den Termin am Donnerstag auf Freitagmorgen verschieben?',
    note: 'Höfliche Sätze für Online-Meetings.',
  },
  p8: {
    casual: 'Ehrlich gesagt stimme ich dir voll und ganz zu.',
    polite: 'Das ist ein guter Punkt, auch wenn ich es etwas anders sehe.',
    note: 'Höfliches Abschwächen bei anderer Meinung.',
  },
  p9: {
    casual: 'Haben Sie Hafermilch für den Kaffee?',
    polite: 'Könnte ich bitte einen Blaubeer-Muffin zum Mitnehmen haben?',
    note: 'Britisch: takeaway · Amerikanisch: to go.',
  },
  p10: {
    casual: 'Wo bekomme ich hier ein Taxi ins Zentrum?',
    polite: 'Könnten Sie prüfen, ob mein Fensterplatz bestätigt ist?',
    note: 'Klare Nachfrage am Reiseschalter.',
  },
  p11: {
    casual: 'Ist diese Ledertasche heute reduziert?',
    polite: 'Entschuldigung, kann ich das zurückgeben, falls es nicht passt?',
    note: 'Beim Umtausch immer den Kassenbon (receipt) aufbewahren.',
  },
  p12: {
    casual: 'Mein Knie hat nach dem Laufen angefangen wehzutun.',
    polite: 'Soll ich diese Tabletten vor oder nach dem Essen einnehmen?',
    note: 'Einnahmehinweise beim Arzt oder in der Apotheke klären.',
  },
  p13: {
    casual: 'Das ist direkt gegenüber von der Post.',
    polite: 'Geht es von hier aus schneller zu Fuß oder mit der U-Bahn?',
    note: 'Verkehrsmittel klar vergleichen.',
  },
  p14: {
    casual: 'Lass uns nach der Präsentation kurz abstimmen.',
    polite: 'Könnten Sie unsere Q4-Zahlen auf die Tagesordnung setzen?',
    note: '„Touch base“ heißt im Büroalltag: sich kurz abstimmen.',
  },
  p15: {
    casual: 'Hast du Lust, am Samstag wandern zu gehen?',
    polite: 'Hätten Sie Lust auf ein Mittagessen im Café am Wasser?',
    note: 'Freundliche Einladung fürs Wochenende.',
  },
  p16: {
    casual: 'Ich entspanne heute Abend einfach zu Hause.',
    polite: 'Das klingt wunderbar, lass uns Sonntagnachmittag anpeilen.',
    note: 'Locker vs. höflich auf eine Einladung antworten.',
  },
  p17: {
    casual: 'Das leuchtet mir total ein!',
    polite: 'Meiner Meinung nach hilft tägliches lautes Üben am meisten.',
    note: 'Natürliche Zustimmung und Meinungsäußerung.',
  },
  p18: {
    casual: 'Sorry, mein Flug hatte eine Stunde Verspätung.',
    polite: 'Brauchen wir einen Reisepass für die Überfahrt mit der Fähre?',
    note: 'Verspätungen und Grenzkontrollen unterwegs.',
  },
  p19: {
    casual: 'Lass uns abschließen und die nächsten Schritte notieren.',
    polite: 'Zusammenfassend haben alle dem Entwurf zugestimmt.',
    note: 'Souveräne Schlusssätze fürs Meeting.',
  },
  p20: {
    casual: 'Kann ich hier kontaktlos mit Karte zahlen?',
    polite: 'Würde es Ihnen etwas ausmachen, die Holzbox als Geschenk einzupacken?',
    note: 'Bezahlen an der Kasse und Geschenkservice.',
  },
  p21: {
    casual: 'Geh an der Bank vorbei und nimm die zweite Straße rechts.',
    polite: 'Entschuldigung, gibt es einen Fußweg zum Bahnhof?',
    note: 'UK: footpath · US: sidewalk.',
  },
  p22: {
    casual: 'Biege direkt nach dem Rathaus links ab.',
    polite: 'Könnten Sie mir auf dieser Karte zeigen, wo die Brücke ist?',
    note: 'Nach Orientierungspunkten fragen.',
  },
  p23: {
    casual: 'Hat sich unser Gate auf der Abflugtafel geändert?',
    polite: 'Könnten Sie mir sagen, von welchem Gleis der Schnellzug abfährt?',
    note: 'US: track · UK: platform.',
  },
  p24: {
    casual: 'Kann ich meinen Koffer vor dem Check-in an der Rezeption lassen?',
    polite: 'Ich möchte meinen Hotelaufenthalt gern um eine Nacht verlängern.',
    note: 'Nützliche Sätze am Hotelempfang.',
  },
  p25: {
    casual: 'Ich bin gerade total eingespannt (snowed under) — kann ich um drei zurückrufen?',
    polite: 'Könnten wir vor dem Mittagessen kurz den aktuellen Stand besprechen?',
    note: '„Snowed under“ = bis über beide Ohren in Arbeit stecken.',
  },
  p26: {
    casual: 'Kannst du mir bis fünf Uhr eine grobe Schätzung nennen?',
    polite: 'Kurz gesagt bleibt unser Zeitplan für den Produktstart stabil.',
    note: 'Geschäftsredewendungen im Arbeitsalltag.',
  },
  p27: {
    casual: 'Einen Tisch für zwei am Fenster, bitte?',
    polite: 'Könnten wir bitte auch die Dessertkarte sehen?',
    note: 'Tischwunsch und höfliche Bestellung im Restaurant.',
  },
  p28: {
    casual: 'Ich schaue mich erst mal nur um, danke.',
    polite: 'Bieten Sie innerhalb von dreißig Tagen einen kostenlosen Umtausch an?',
    note: 'Souveräne Sätze beim Stöbern und Umtauschen.',
  },
  p29: {
    casual: 'Muss ich nächste Woche noch einmal zur Kontrolle kommen?',
    polite: 'Könnten Sie mir die Tagesdosis für diese Tabletten bestätigen?',
    note: 'Klare Nachfragen in Klinik und Apotheke.',
  },
  p30: {
    casual: 'Einverstanden — nehmen wir dann also Plan B.',
    polite: 'Ich könnte Ihrer Zusammenfassung nicht noch stärker zustimmen.',
    note: '„I couldn\'t agree more“ = volle Zustimmung.',
  },
  p31: {
    casual: 'Ist dieser Platz am Fenster noch frei?',
    polite: 'Könnten Sie mir einen direkten Zug ins Zentrum empfehlen?',
    note: 'Platz- und Verbindungsfragen unterwegs.',
  },
  p32: {
    casual: 'Wir haben ein Zimmer auf den Namen Maya Lin gebucht.',
    polite: 'Dürfen wir heute schon etwas früher einchecken?',
    note: 'Höflicher Check-in am Hotelempfang.',
  },
  p33: {
    casual: 'Meinen bitte ohne Zucker, danke!',
    polite: 'Könnte ich das bitte mit Hafermilch statt Kuhmilch bekommen?',
    note: 'Getränkewünsche und Alternativen bestellen.',
  },
  p34: {
    casual: 'Ist am Fenster noch ein Tisch frei?',
    polite: 'Entschuldigung, könnten wir noch ein Stück Kuchen bestellen?',
    note: 'Nach freien Plätzen und Nachbestellung fragen.',
  },
  p35: {
    casual: 'Kann ich mit Karte oder Handy zahlen?',
    polite: 'Könnten Sie diese Artikel bitte getrennt einpacken?',
    note: 'Bezahlarten und Einpackwünsche.',
  },
  p36: {
    casual: 'Dieses Hemd fühlt sich bei mir etwas eng an.',
    polite: 'Ich möchte diese Größe mit meinem Kassenbon umtauschen.',
    note: 'Passform ansprechen und problemlos umtauschen.',
  },
  p37: {
    casual: 'Beim Schlucken tut mein Hals weh.',
    polite: 'Soll ich dieses Medikament vor oder nach dem Essen einnehmen?',
    note: 'Symptome und Einnahmezeit genau abklären.',
  },
  p38: {
    casual: 'Geh einfach an der Bibliothek vorbei und dann links.',
    polite: 'Könnten Sie mir den Weg zum nächsten U-Bahn-Eingang zeigen?',
    note: 'Einfache Orientierung an Gebäuden.',
  },
  p39: {
    casual: 'Du erreichst den Park zu Fuß in fünf Minuten.',
    polite: 'Laufe ich so richtig in Richtung Rathaus?',
    note: 'Gehzeit und Laufrichtung rückversichern.',
  },
  p40: {
    casual: 'Können wir das heutige Meeting auf drei Uhr verschieben?',
    polite: 'Ich teile meinen Bildschirm, damit alle die Folie sehen.',
    note: 'Alltagssätze für Online-Calls und Kalenderplanung.',
  },
  p41: {
    casual: 'Vielen Dank für die schnelle Zusendung der Datei!',
    polite: 'Bitte geben Sie mir Bescheid, sobald Sie den Bericht geprüft haben.',
    note: 'Freundlicher Dank und professionelles Nachfassen.',
  },
  p42: {
    casual: 'Lust auf ein Abendessen nach der Arbeit am Freitag?',
    polite: 'Hätten Sie Zeit, am Sonntagmorgen mit uns wandern zu gehen?',
    note: 'Lockere und höfliche Einladungen fürs Wochenende.',
  },
  p43: {
    casual: 'Klingt super! Ich bin dabei (Count me in).',
    polite: 'Das klingt wunderschön, vielen Dank für die Einladung!',
    note: 'Freundliche Wege, eine Einladung anzunehmen.',
  },
  p44: {
    casual: 'Ehrlich gesagt gefällt mir das schlichtere Design besser.',
    polite: 'Aus meiner Sicht helfen klare Bilder Anfängern am schnellsten.',
    note: 'Vorlieben ruhig und verständlich ausdrücken.',
  },
  p45: {
    casual: 'Moment mal — wie meintest du das genau?',
    polite: 'Könnten Sie mir ein kurzes Beispiel geben, damit ich es besser verstehe?',
    note: 'Höfliches Nachfragen beim Englischlernen.',
  },
};

export const HI_IDIOMS_LIST: LocalizedIdiomGloss[] = [
  { meaning: 'नियमों के अनुसार बिल्कुल सटीक काम करना', note: 'हर नियम का सख़्ती से पालन करना।' },
  { meaning: 'एक ही मत या समझ पर होना', note: 'जब पूरी टीम एक बात पर सहमत हो (Unit 41)।' },
  { meaning: 'तय शर्तें या लक्ष्य बीच में बदल देना', note: 'तय किए गए नियम या लक्ष्य बदलना।' },
  { meaning: 'अतिरिक्त कागज़ी कार्रवाई या सरकारी देरी', note: 'धीमी कागज़ी प्रक्रिया या जटिल नियम।' },
  { meaning: 'समय की कमी के ख़िलाफ़ दौड़ना', note: 'बहुत कम समय के दबाव में काम करना (Unit 08)।' },
  { meaning: 'दुविधा में रहना (दोनों पक्षों के बीच)', note: 'किसी एक पक्ष का फ़ैसला न कर पाना (Unit 08)।' },
  { meaning: 'लीक से हटकर नया सोचना', note: 'रचनात्मक तरीक़े से समस्या हल करना (Unit 41)।' },
  { meaning: 'अब आपकी बारी है कदम उठाने की', note: 'अब अगला निर्णय या काम आपको करना है (Unit 41)।' },
  { meaning: 'काम के बोझ तले दबा होना', note: 'अत्यधिक काम से घिरा होना (Unit 39.5)।' },
  { meaning: 'उम्मीद से बढ़कर मेहनत करना', note: 'अतिरिक्त प्रयास और सेवा देना (Unit 39.5)।' },
  { meaning: 'ताज़ा जानकारी से अवगत कराना', note: 'किसी साथी को ताज़ा तथ्य समझा देना।' },
  { meaning: 'शुरू करने की मंज़ूरी मिलना', note: 'किसी प्रोजेक्ट के लिए हरी झंडी मिलना।' },
  { meaning: 'आज का काम ख़त्म करना', note: 'दिन का काम यहीं समाप्त करना।' },
  { meaning: 'फिर से बिल्कुल शुरुआत पर लौटना', note: 'शुरू से सावधानीपूर्वक दोबारा प्रारंभ करना।' },
];

export const DE_IDIOMS_LIST: LocalizedIdiomGloss[] = [
  { meaning: 'genau nach Vorschrift handeln', note: 'Sich strikt an alle Regeln halten.' },
  { meaning: 'auf demselben Stand / einer Meinung sein', note: 'Alle sind sich einig (Unit 41).' },
  { meaning: 'die Spielregeln / Ziele nachträglich ändern', note: 'Vereinbarte Ziele plötzlich verschieben.' },
  { meaning: 'unnötige Bürokratie', note: 'Langsamer Papierkram und strenge Vorschriften.' },
  { meaning: 'gegen die Zeit arbeiten', note: 'Unter starkem Zeitdruck arbeiten (Unit 08).' },
  { meaning: 'unentschlossen zwischen zwei Seiten stehen', note: 'Sich nicht für eine Seite entscheiden wollen (Unit 08).' },
  { meaning: 'unkonventionell / kreativ denken', note: 'Probleme originell und kreativ lösen (Unit 41).' },
  { meaning: 'jetzt liegt der Ball bei dir / bist du dran', note: 'Jetzt liegt der nächste Schritt bei dir (Unit 41).' },
  { meaning: 'mit Arbeit völlig überhäuft sein', note: 'Bis über beide Ohren im Stress stecken (Unit 39.5).' },
  { meaning: 'die Extrameile gehen', note: 'Mehr Einsatz zeigen als erwartet (Unit 39.5).' },
  { meaning: 'jemanden auf den neuesten Stand bringen', note: 'Einem Kollegen alle aktuellen Fakten mitteilen.' },
  { meaning: 'grünes Licht bekommen', note: 'Die Freigabe für den Projektstart erhalten.' },
  { meaning: 'Feierabend machen', note: 'Die Arbeit für heute beenden.' },
  { meaning: 'wieder ganz von vorn anfangen', note: 'Noch einmal sorgfältig am Anfang starten.' },
];

export const PHRASES_UI_BUNDLES: Partial<Record<SourceLanguage, PhrasesStudioLocale>> = {
  en: EN_PHRASES_UI,
  hi: HI_PHRASES_UI,
  de: DE_PHRASES_UI,
  zh: ZH_PHRASES_UI,
  es: ES_PHRASES_UI,
  ar: AR_PHRASES_UI,
  fr: FR_PHRASES_UI,
};

export function usePhrasesStudioLocale(): PhrasesStudioLocale {
  const { sourceLang } = useI18n();
  return PHRASES_UI_BUNDLES[sourceLang] ?? EN_PHRASES_UI;
}

export function getPhraseGloss(id: string, lang: SourceLanguage): LocalizedPhraseGloss | null {
  if (lang === 'hi') return HI_PHRASES_MAP[id] ?? null;
  if (lang === 'de') return DE_PHRASES_MAP[id] ?? null;
  if (lang === 'zh') return ZH_PHRASES_MAP[id] ?? null;
  if (lang === 'es') return ES_PHRASES_MAP[id] ?? null;
  if (lang === 'ar') return AR_PHRASES_MAP[id] ?? null;
  if (lang === 'fr') return FR_PHRASES_MAP[id] ?? null;
  return null;
}

export function getIdiomGloss(index: number, lang: SourceLanguage): LocalizedIdiomGloss | null {
  if (lang === 'hi') return HI_IDIOMS_LIST[index] ?? null;
  if (lang === 'de') return DE_IDIOMS_LIST[index] ?? null;
  if (lang === 'zh') return ZH_IDIOMS_LIST[index] ?? null;
  if (lang === 'es') return ES_IDIOMS_LIST[index] ?? null;
  if (lang === 'ar') return AR_IDIOMS_LIST[index] ?? null;
  if (lang === 'fr') return FR_IDIOMS_LIST[index] ?? null;
  return null;
}
