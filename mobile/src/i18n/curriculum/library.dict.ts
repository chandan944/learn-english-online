import type { SourceLanguage } from '../types';
import { ZH_VISUAL_DICT } from './library.dict.zh';
import { ES_VISUAL_DICT } from './library.dict.es';
import { AR_VISUAL_DICT } from './library.dict.ar';
import { FR_VISUAL_DICT } from './library.dict.fr';

export interface VisualDictGloss {
  native: string;
  hint: string;
}

export const HI_VISUAL_DICT: Record<string, VisualDictGloss> = {
  // Body & Health
  Eye: { native: 'आँख', hint: 'आप अपनी दो आँखों से देखते हैं।' },
  Ear: { native: 'कान', hint: 'अपने कानों से ध्यान से सुनें।' },
  Tooth: { native: 'दाँत', hint: 'इसका बहुवचन अनियमित होता है: teeth (दाँत)।' },
  Hand: { native: 'हाथ', hint: 'चार उँगलियाँ और एक अँगूठा।' },
  Heart: { native: 'दिल (हृदय)', hint: 'यह पूरे शरीर में रक्त पंप करता है।' },
  Headache: { native: 'सिरदर्द', hint: 'अंग्रेज़ी में "have a headache" बोलें।' },

  // Weather & Earth
  Sun: { native: 'सूरज (सूर्य)', hint: 'विशेषण रूप: sunny (धूप वाला)।' },
  Cloud: { native: 'बादल', hint: 'विशेषण रूप: cloudy (बादलों से भरा)।' },
  Rain: { native: 'बारिश', hint: 'अभी बाहर बारिश हो रही है: It is raining.' },
  Snow: { native: 'बर्फ़', hint: 'सर्दियों में गिरने वाले ठंडे सफ़ेद कण।' },
  Storm: { native: 'तूफ़ान', hint: 'गरज और बिजली के साथ तेज़ हवा।' },
  Wind: { native: 'हवा (पवन)', hint: 'तेज़ हवा -> windy (हवादार)।' },
  Rainbow: { native: 'इंद्रधनुष', hint: 'बारिश और धूप के बाद आकाश में दिखता है।' },
  Tornado: { native: 'बवंडर', hint: 'हवा का तेज़ घूमता हुआ स्तंभ।' },
  Thermometer: { native: 'थर्मामीटर (तापमापी)', hint: 'यह तापमान मापने के काम आता है।' },
  Volcano: { native: 'ज्वालामुखी', hint: 'गर्म लावा उगलने वाला पर्वत।' },

  // Animals
  Lion: { native: 'शेर', hint: 'सवाना के मैदानों में दहाड़ता है।' },
  Elephant: { native: 'हाथी', hint: 'इसकी सूँड़, दाँत और पूँछ होती है।' },
  Whale: { native: 'व्हेल', hint: 'समुद्र का सबसे बड़ा स्तनधारी जीव।' },
  Octopus: { native: 'ऑक्टोपस (अष्टभुज)', hint: 'आठ भुजाओं वाला समुद्री जीव।' },
  Owl: { native: 'उल्लू', hint: 'रात में जागने वाला पक्षी।' },
  Butterfly: { native: 'तितली', hint: 'बगीचों में उड़ने वाले रंग-बिरंगे पंख।' },
  Turtle: { native: 'कछुआ', hint: 'सख़्त खोल वाला धीमा रेंगने वाला जीव।' },
  Penguin: { native: 'पेंगुइन', hint: 'न उड़ पाने वाला पर बढ़िया तैरने वाला पक्षी।' },
  Bee: { native: 'मधुमक्खी', hint: 'शहद बनाती है और परागण करती है।' },

  // Space & Travel
  Rocket: { native: 'रॉकेट', hint: 'उपग्रहों को कक्षा में भेजता है।' },
  Helicopter: { native: 'हेलीकॉप्टर', hint: 'ऊपर लगे रोटर से हवा में उड़ता है।' },
  'Cruise ship': { native: 'क्रूज़ जहाज़', hint: 'महासागरों के पार जाने वाला बड़ा यात्री जहाज़।' },
  Submarine: { native: 'पनडुब्बी', hint: 'पानी के काफ़ी नीचे गहराई में चलती है।' },
  Planet: { native: 'ग्रह', hint: 'शनि (Saturn) ग्रह के चारों ओर सुंदर छल्ले हैं।' },
  Compass: { native: 'दिशा-सूचक (कम्पास)', hint: 'इसकी सुई हमेशा उत्तर दिशा दिखाती है।' },
  Airport: { native: 'हवाई अड्डा', hint: 'यहाँ से अंतरराष्ट्रीय उड़ानें पकड़ते हैं।' },
  'Train station': { native: 'रेलवे स्टेशन', hint: 'तेज़ एक्सप्रेस ट्रेन यहाँ से मिलती हैं।' },

  // Home & Food
  Refrigerator: { native: 'रेफ़्रिजरेटर (फ़्रिज)', hint: 'दूध और पनीर को ठंडा रखता है (ब्रिटिश: Fridge)।' },
  Toaster: { native: 'टोस्टर', hint: 'ब्रेड के स्लाइस को कुरकुरा सेकता है।' },
  Kettle: { native: 'केतली', hint: 'चाय या कॉफ़ी के लिए पानी उबालती है।' },
  Couch: { native: 'सोफ़ा', hint: 'बैठक कक्ष की आरामदायक गद्देदार सीट (UK: Sofa)।' },
  Strawberry: { native: 'स्ट्रॉबेरी', hint: 'मीठा लाल रसीला फल।' },
  Cookie: { native: 'कुकी (बिस्कुट)', hint: 'ओवन में पका मीठा चॉकलेट नाश्ता (UK: Biscuit)।' },
  Carton: { native: 'कार्टन (डिब्बा)', hint: 'जैसे: दूध या जूस का एक पैक (a carton of milk)।' },
  Jar: { native: 'मर्तबान (जार)', hint: 'जैसे: जैम या कॉफ़ी की शीशी (a jar of jam)।' },

  // Clothes & Hobbies
  Raincoat: { native: 'बरसाती कोट', hint: 'बारिश वाले दिनों के लिए वॉटरप्रूफ़ कोट।' },
  Sneakers: { native: 'स्नीकर्स (खेल के जूते)', hint: 'दौड़ने के आरामदायक जूते (UK: Trainers)।' },
  Saxophone: { native: 'सैक्सोफ़ोन', hint: 'पीतल से बना जैज़ संगीत वाद्य।' },
  Surfing: { native: 'सर्फ़िंग', hint: 'अंग्रेज़ी में हमेशा "go surfing" (न कि play) बोलें।' },
  Badminton: { native: 'बैडमिंटन', hint: 'रैकेट खेलों के साथ हमेशा "play badminton" बोलें।' },
  Knitting: { native: 'बुनाई', hint: 'ऊन से मफ़लर या स्वेटर बुनना।' },

  // Tech & School
  Laptop: { native: 'लैपटॉप', hint: 'साथ ले जाने योग्य पर्सनल कंप्यूटर।' },
  Robot: { native: 'रोबोट', hint: 'प्रोग्राम की हुई स्वचालित मशीन।' },
  Microscope: { native: 'सूक्ष्मदर्शी', hint: 'जीवविज्ञान में सूक्ष्म कोशिकाओं को देखने का यंत्र।' },
  Lightbulb: { native: 'बिजली का बल्ब', hint: 'उजाला देने वाला विद्युत लैंप आविष्कार।' },
  Camera: { native: 'कैमरा', hint: 'सुंदर दृश्यों की साफ़ तस्वीरें खींचें।' },
  Chemistry: { native: 'रसायन विज्ञान', hint: 'पढ़ाई के विषयों के पहले "the" नहीं लगाते!' },

  // Fruit & Veg
  Pineapple: { native: 'अनानास', hint: 'काँटेदार छिलके वाला पीला उष्णकटिबंधीय फल।' },
  Watermelon: { native: 'तरबूज', hint: 'हरे छिलके और लाल रसीले गूदे वाला फल।' },
  Cherries: { native: 'चेरी', hint: 'चमकदार लाल रंग के छोटे गुठलीदार फल।' },
  Grapes: { native: 'अंगूर', hint: 'बेल पर लगने वाला मीठे बैंगनी फलों का गुच्छा।' },
  Pear: { native: 'नाशपाती', hint: 'बाग़ का मीठा और कुरकुरा हरा फल।' },
  Lemon: { native: 'नींबू', hint: 'खट्टा चमकदार पीला रसदार फल।' },
  Peach: { native: 'आड़ू', hint: 'मुलायम रोएँदार छिलके वाला गर्मी का फल।' },
  Coconut: { native: 'नारियल', hint: 'सख़्त खोल और अंदर सफ़ेद गरी व पानी।' },
  'Kiwi fruit': { native: 'कीवी फल', hint: 'बाहर भूरा छिलका और अंदर हरा गूदा।' },
  Avocado: { native: 'एवोकाडो', hint: 'बड़ी गुठली वाला मलाईदार हरा फल।' },
  Carrot: { native: 'गाजर', hint: 'जमीन के नीचे उगने वाली कुरकुरी नारंगी जड़।' },
  Tomato: { native: 'टमाटर', hint: 'सलाद और सब्ज़ी में डलने वाला लाल रसीला फल।' },
  Broccoli: { native: 'ब्रोकली', hint: 'मोटे डंठल पर हरी फूलगोभी जैसा गुच्छा।' },
  Mushroom: { native: 'मशरूम (ख़ुंबी)', hint: 'चटनी और व्यंजनों में पकाई जाने वाली छतरीनुमा सब्ज़ी।' },
  Sweetcorn: { native: 'मीठा मक्का (भुट्टा)', hint: 'भुट्टे पर पीले दाने (अमरीकी: Corn)।' },
  Pepper: { native: 'शिमला मिर्च', hint: 'मीठी लाल या हरी मिर्च।' },
  Eggplant: { native: 'बैंगन', hint: 'चमकदार गहरे बैंगनी रंग की सब्ज़ी (UK: Aubergine)।' },
  Onion: { native: 'प्याज़', hint: 'खाना पकाने में काम आने वाला तीखा कंद।' },
  Garlic: { native: 'लहसुन', hint: 'ख़ुशबूदार सफ़ेद कलियों वाला मसाला।' },
  Cucumber: { native: 'खीरा', hint: 'सलाद में ठंडा और कुरकुरा हरा टुकड़ा।' },

  // Snacks, Medicine & Tech
  Pizza: { native: 'पिज़्ज़ा', hint: 'चीज़ और टमाटर सॉस के साथ पकी रोटी।' },
  'Hot dog': { native: 'हॉट डॉग', hint: 'गर्म बन के बीच में परोसा गया सॉसेज।' },
  Soup: { native: 'सूप', hint: 'कटोरे में परोसा जाने वाला गर्म पतला व्यंजन।' },
  Chips: { native: 'चिप्स', hint: 'पैकेट में आने वाला कुरकुरा आलू स्नैक (UK: Crisps)।' },
  Pill: { native: 'दवा की गोली', hint: 'पानी के साथ ली जाने वाली दवाई की खुराक (UK: Tablet)।' },
  Syringe: { native: 'सुई (सिरिंज)', hint: 'क्लिनिक में इंजेक्शन लगाने का उपकरण।' },
  Bandage: { native: 'पट्टी (बैंडेज)', hint: 'त्वचा के छोटे घाव को ढक कर बचाती है (UK: Plaster)।' },
  Stethoscope: { native: 'स्टेथोस्कोप (आला)', hint: 'दिल की धड़कन और फेफड़ों की आवाज़ सुनता है।' },
  Wheelchair: { native: 'पहिया कुर्सी (व्हीलचेयर)', hint: 'चलने-फिरने में मदद करने वाली पहियों वाली कुर्सी।' },
  'X-ray': { native: 'एक्स-रे', hint: 'शरीर के भीतर की हड्डियों की तस्वीर दिखाता है।' },
  Printer: { native: 'प्रिंटर', hint: 'कंप्यूटर से कागज़ पर पेज छापता है।' },
  Keyboard: { native: 'कीबोर्ड', hint: 'तेज़ टाइपिंग के लिए अक्षरों वाले बटन।' },
  'Wi-Fi': { native: 'वाई-फ़ाई', hint: 'बिना तार का इंटरनेट कनेक्शन।' },
  Magnet: { native: 'चुंबक', hint: 'लोहे और स्टील की चीज़ों को खींचता है।' },
  'Test tube': { native: 'परखनली', hint: 'रसायन विज्ञान के प्रयोगों की काँच की नली।' },
  Atom: { native: 'परमाणु', hint: 'पदार्थ का सबसे छोटा मूल कण।' },

  // Chores, Media, Garden & Tools
  Broom: { native: 'झाड़ू', hint: 'रसोई का फ़र्श साफ़ करने के लिए।' },
  Vacuum: { native: 'वैक्यूम क्लीनर', hint: 'कालीन से धूल साफ़ करता है (UK: Hoover)।' },
  Bucket: { native: 'बाल्टी', hint: 'पोंछा लगाने के लिए साबुन का पानी भरते हैं।' },
  Iron: { native: 'इस्त्री (आयरन)', hint: 'कमीज़ की सिलवटें सीधी करती है।' },
  'Trash can': { native: 'कूड़ेदान', hint: 'कचरा बाहर फेंकने का डिब्बा (UK: Rubbish bin)।' },
  Sponge: { native: 'स्पंज', hint: 'सिंक में बर्तन धोने के काम आता है।' },
  Newspaper: { native: 'अख़बार (समाचार पत्र)', hint: 'रोज़ दुनिया की प्रमुख ख़बरें पढ़ें।' },
  Television: { native: 'टेलीविज़न (टीवी)', hint: 'लाइव प्रसारण और कार्यक्रम देखें।' },
  Film: { native: 'फ़िल्म', hint: 'सिनेमा की फ़ीचर फ़िल्म या वृत्तचित्र (US: Movie)।' },
  Theater: { native: 'रंगमंच (थिएटर)', hint: 'लाइव नाटक और मंचन की जगह (UK: Theatre)।' },
  Anchor: { native: 'लंगर', hint: 'बंदरगाह में जहाज़ को सुरक्षित बाँध कर रखता है।' },
  Ladder: { native: 'सीढ़ी', hint: 'ऊँची अलमारी तक पहुँचने या छत रंगने के लिए।' },
  Toolbox: { native: 'औज़ार बक्सा', hint: 'हाथ के सभी औज़ार एक डिब्बे में सहेजता है।' },
  Wheelbarrow: { native: 'एक पहिए की ठेलागाड़ी', hint: 'बगीचे में मिट्टी और खाद ले जाने वाली गाड़ी।' },
  Hose: { native: 'पानी का पाइप (होज़)', hint: 'पौधों को पानी देने वाला लचीला पाइप (UK: Hosepipe)।' },
  'Lawn Mower': { native: 'घास काटने की मशीन', hint: 'बगीचे की घास को बराबर काटती है।' },
  Rake: { native: 'पाँचा (रेक)', hint: 'गिरे हुए पत्ते बटोरता और मिट्टी समतल करता है।' },
  Shears: { native: 'बाग़वानी की बड़ी कैंची', hint: 'झाड़ियों और ऊँची बाड़ की छँटाई करती है।' },
  Paintbrush: { native: 'पेंट ब्रश', hint: 'लकड़ी या दीवार के किनारों पर चिकना रंग लगाता है।' },
  'Paint Roller': { native: 'पेंट रोलर', hint: 'कमरे की चौड़ी दीवारों को जल्दी रंगता है।' },
  'Nail & Bolt': { native: 'कील और बोल्ट', hint: 'लकड़ी या ढाँचे को जोड़ने वाले धातु के फ़ास्टनर।' },
  'Watering Can': { native: 'फुहारे वाला डिब्बा', hint: 'गमले के पौधों को हल्के फव्वारे से पानी देता है।' },
  Ax: { native: 'कुल्हाड़ी', hint: 'तेज़ धार से लकड़ी के लट्ठे चीरती है (UK: Axe)।' },
};

export const DE_VISUAL_DICT: Record<string, VisualDictGloss> = {
  // Body & Health
  Eye: { native: 'das Auge', hint: 'Du siehst mit zwei Augen (Plural: eyes).' },
  Ear: { native: 'das Ohr', hint: 'Hör genau mit dem Ohr hin.' },
  Tooth: { native: 'der Zahn', hint: 'Unregelmäßiger Plural: teeth (die Zähne).' },
  Hand: { native: 'die Hand', hint: 'Vier Finger und ein Daumen.' },
  Heart: { native: 'das Herz', hint: 'Pumpt Blut durch den ganzen Körper.' },
  Headache: { native: 'die Kopfschmerzen', hint: 'Englisch immer mit Artikel: „have a headache“.' },

  // Weather & Earth
  Sun: { native: 'die Sonne', hint: 'Adjektiv: sunny (sonnig).' },
  Cloud: { native: 'die Wolke', hint: 'Adjektiv: cloudy (bewölkt).' },
  Rain: { native: 'der Regen', hint: 'Gerade regnet es: „It is raining right now.“' },
  Snow: { native: 'der Schnee', hint: 'Kalte weiße Flocken im Winter.' },
  Storm: { native: 'der Sturm / das Gewitter', hint: 'Starker Wind mit Donner und Blitz.' },
  Wind: { native: 'der Wind', hint: 'Starke Brise -> windy (windig).' },
  Rainbow: { native: 'der Regenbogen', hint: 'Erscheint nach Regen bei Sonnenschein.' },
  Tornado: { native: 'der Tornado / Wirbelsturm', hint: 'Eine sich schnell drehende Luftsäule.' },
  Thermometer: { native: 'das Thermometer', hint: 'Misst die Temperatur.' },
  Volcano: { native: 'der Vulkan', hint: 'Ein Berg mit heißer Lava.' },

  // Animals
  Lion: { native: 'der Löwe', hint: 'Brüllt in der Savanne.' },
  Elephant: { native: 'der Elefant', hint: 'Hat Rüssel, Stoßzähne und Schwanz.' },
  Whale: { native: 'der Wal', hint: 'Das größte Säugetier im Ozean.' },
  Octopus: { native: 'der Oktopus / Krake', hint: 'Meerestier mit acht Armen.' },
  Owl: { native: 'die Eule', hint: 'Nachtaktiver Vogel.' },
  Butterfly: { native: 'der Schmetterling', hint: 'Fliegt mit bunten Flügeln durch Gärten.' },
  Turtle: { native: 'die Schildkröte', hint: 'Langsames Reptil mit hartem Panzer.' },
  Penguin: { native: 'der Pinguin', hint: 'Flugunfähiger Vogel, der hervorragend schwimmt.' },
  Bee: { native: 'die Biene', hint: 'Macht Honig und bestäubt Blüten.' },

  // Space & Travel
  Rocket: { native: 'die Rakete', hint: 'Bringt Satelliten in die Umlaufbahn.' },
  Helicopter: { native: 'der Hubschrauber', hint: 'Fliegt mit Rotoren auf dem Dach.' },
  'Cruise ship': { native: 'das Kreuzfahrtschiff', hint: 'Großes Passagierschiff für Ozeanreisen.' },
  Submarine: { native: 'das U-Boot', hint: 'Fährt tief unter der Wasseroberfläche.' },
  Planet: { native: 'der Planet', hint: 'Der Saturn hat markante Ringe.' },
  Compass: { native: 'der Kompass', hint: 'Die Nadel zeigt immer nach Norden.' },
  Airport: { native: 'der Flughafen', hint: 'Hier steigt man in internationale Flüge.' },
  'Train station': { native: 'der Bahnhof', hint: 'Dort fahren Schnellzüge ab.' },

  // Home & Food
  Refrigerator: { native: 'der Kühlschrank', hint: 'Hält Milch und Käse kalt (britisch: Fridge).' },
  Toaster: { native: 'der Toaster', hint: 'Röstet Brotscheiben knusprig.' },
  Kettle: { native: 'der Wasserkocher', hint: 'Kocht Wasser für Tee auf.' },
  Couch: { native: 'das Sofa / die Couch', hint: 'Bequemes Polstermöbel im Wohnzimmer (UK: Sofa).' },
  Strawberry: { native: 'die Erdbeere', hint: 'Süße rote Sommerbeere.' },
  Cookie: { native: 'der Keks', hint: 'Gebackener Schokoladen-Snack (UK: Biscuit).' },
  Carton: { native: 'der Getränkekarton', hint: 'Z. B. „a carton of milk“ (eine Packung Milch).' },
  Jar: { native: 'das Glas (Schraubglas)', hint: 'Z. B. „a jar of jam“ (ein Glas Marmelade).' },

  // Clothes & Hobbies
  Raincoat: { native: 'der Regenmantel', hint: 'Wasserdichte Jacke für nasse Tage.' },
  Sneakers: { native: 'die Turnschuhe / Sneakers', hint: 'Bequeme Sportschuhe (UK: Trainers).' },
  Saxophone: { native: 'das Saxophon', hint: 'Blasinstrument aus Messing für Jazz.' },
  Surfing: { native: 'das Surfen', hint: 'Auf Englisch immer „go surfing“ (nicht play).' },
  Badminton: { native: 'das Badminton', hint: 'Bei Schlägersport immer „play badminton“.' },
  Knitting: { native: 'das Stricken', hint: 'Wollschals mit Stricknadeln herstellen.' },

  // Tech & School
  Laptop: { native: 'der Laptop', hint: 'Tragbarer Personal Computer.' },
  Robot: { native: 'der Roboter', hint: 'Programmierbare automatische Maschine.' },
  Microscope: { native: 'das Mikroskop', hint: 'Zeigt winzige Zellen in der Biologie.' },
  Lightbulb: { native: 'die Glühbirne', hint: 'Elektrische Lampe.' },
  Camera: { native: 'die Kamera / der Fotoapparat', hint: 'Für scharfe Landschaftsfotos.' },
  Chemistry: { native: 'die Chemie', hint: 'Vor Schulfächern steht im Englischen kein „the“!' },

  // Fruit & Veg
  Pineapple: { native: 'die Ananas', hint: 'Stachelige tropische gelbe Frucht.' },
  Watermelon: { native: 'die Wassermelone', hint: 'Grüne Schale außen, rotes saftiges Fruchtfleisch.' },
  Cherries: { native: 'die Kirschen', hint: 'Paar leuchtend roter Steinfrüchte.' },
  Grapes: { native: 'die Weintrauben', hint: 'Süße violette Trauben an der Rebe.' },
  Pear: { native: 'die Birne', hint: 'Süße, knackige Obstgartenfrucht.' },
  Lemon: { native: 'die Zitrone', hint: 'Saure, leuchtend gelbe Zitrusfrucht.' },
  Peach: { native: 'der Pfirsich', hint: 'Weiche, samtige Sommerfrucht.' },
  Coconut: { native: 'die Kokosnuss', hint: 'Harte Schale mit weißem Fruchtfleisch.' },
  'Kiwi fruit': { native: 'die Kiwi', hint: 'Pelzige braune Haut, grünes Inneres.' },
  Avocado: { native: 'die Avocado', hint: 'Cremige grüne Frucht mit großem Kern.' },
  Carrot: { native: 'die Karotte / Möhre', hint: 'Knackiges orangefarbenes Wurzelgemüse.' },
  Tomato: { native: 'die Tomate', hint: 'Rote, saftige Salatzutat.' },
  Broccoli: { native: 'der Brokkoli', hint: 'Grüne Röschen an kräftigen Stielen.' },
  Mushroom: { native: 'der Pilz / Champignon', hint: 'Erdiger Hut, oft in Soßen gekocht.' },
  Sweetcorn: { native: 'der Zuckermais', hint: 'Gelbe Körner am Kolben (US: Corn).' },
  Pepper: { native: 'die Paprika', hint: 'Süße rote Gemüsepaprika (nicht der Pfeffer!).' },
  Eggplant: { native: 'die Aubergine', hint: 'Glänzendes dunkelviolettes Gemüse (UK: Aubergine).' },
  Onion: { native: 'die Zwiebel', hint: 'Würzige Knolle zum Kochen.' },
  Garlic: { native: 'der Knoblauch', hint: 'Aromatische weiße Zehen.' },
  Cucumber: { native: 'die Gurke', hint: 'Kühle, knackige grüne Salatscheibe.' },

  // Snacks, Medicine & Tech
  Pizza: { native: 'die Pizza', hint: 'Gebackener Teig mit Käse und Tomatensoße.' },
  'Hot dog': { native: 'der Hotdog', hint: 'Würstchen im warmen Brötchen.' },
  Soup: { native: 'die Suppe', hint: 'Warme flüssige Mahlzeit in einer Schüssel.' },
  Chips: { native: 'die Kartoffelchips', hint: 'Knuspriger Snack aus der Tüte (UK: Crisps).' },
  Pill: { native: 'die Tablette / Pille', hint: 'Medikamentendosis zum Schlucken (UK: Tablet).' },
  Syringe: { native: 'die Spritze', hint: 'Für Impfungen und Injektionen in der Klinik.' },
  Bandage: { native: 'der Verband / das Pflaster', hint: 'Schützt kleinere Hautwunden (UK: Plaster).' },
  Stethoscope: { native: 'das Stethoskop', hint: 'Hört Herzschlag und Lunge ab.' },
  Wheelchair: { native: 'der Rollstuhl', hint: 'Mobiler Stuhl auf Rädern.' },
  'X-ray': { native: 'das Röntgenbild', hint: 'Zeigt die Knochen im Körperinneren.' },
  Printer: { native: 'der Drucker', hint: 'Druckt Dokumente vom Computer aus.' },
  Keyboard: { native: 'die Tastatur', hint: 'Buchstabentasten für schnelles Tippen.' },
  'Wi-Fi': { native: 'das WLAN (Wi-Fi)', hint: 'Kabellose Internetverbindung.' },
  Magnet: { native: 'der Magnet', hint: 'Zieht Eisen und Stahl an.' },
  'Test tube': { native: 'das Reagenzglas', hint: 'Glaszylinder für Chemieexperimente.' },
  Atom: { native: 'das Atom', hint: 'Winziger Grundbaustein der Materie.' },

  // Chores, Media, Garden & Tools
  Broom: { native: 'der Besen', hint: 'Zum Fegen des Küchenbodens.' },
  Vacuum: { native: 'der Staubsauger', hint: 'Entfernt Staub aus Teppichen (UK: Hoover).' },
  Bucket: { native: 'der Eimer', hint: 'Fasst Seifenwasser zum Bodenwischen.' },
  Iron: { native: 'das Bügeleisen', hint: 'Glättet Falten in Hemden.' },
  'Trash can': { native: 'der Mülleimer', hint: 'Für Hausmüll und Abfälle (UK: Rubbish bin).' },
  Sponge: { native: 'der Schwamm', hint: 'Zum Geschirrspülen im Waschbecken.' },
  Newspaper: { native: 'die Zeitung', hint: 'Tägliche Schlagzeilen aus aller Welt lesen.' },
  Television: { native: 'der Fernseher (das TV)', hint: 'Live-Sendungen und Serien schauen.' },
  Film: { native: 'der Film', hint: 'Kinofilm oder Dokumentation (US: Movie).' },
  Theater: { native: 'das Theater', hint: 'Bühne für Schauspiel und Stücke (UK: Theatre).' },
  Anchor: { native: 'der Anker', hint: 'Hält Schiffe sicher im Hafen fest.' },
  Ladder: { native: 'die Leiter', hint: 'Für hohe Regale oder zum Streichen der Decke.' },
  Toolbox: { native: 'der Werkzeugkasten', hint: 'Hält Handwerkzeuge ordentlich in einem Koffer.' },
  Wheelbarrow: { native: 'die Schubkarre', hint: 'Einrädriger Wagen für Erde und Kompost.' },
  Hose: { native: 'der Gartenschlauch', hint: 'Biegsamer Schlauch zum Blumengießen (UK: Hosepipe).' },
  'Lawn Mower': { native: 'der Rasenmäher', hint: 'Schneidet den Gartenrasen gleichmäßig kurz.' },
  Rake: { native: 'der Rechen / die Harke', hint: 'Sammelt Herbstlaub und glättet Erde.' },
  Shears: { native: 'die Heckenschere', hint: 'Schneidet Sträucher und hohe Hecken.' },
  Paintbrush: { native: 'der Pinsel', hint: 'Trägt Farbe sauber auf Holz oder Kanten auf.' },
  'Paint Roller': { native: 'die Farbrolle', hint: 'Streicht breite Zimmerwände schnell und gleichmäßig.' },
  'Nail & Bolt': { native: 'Nagel & Bolzen', hint: 'Metallbefestigungen für Holz und Rahmen.' },
  'Watering Can': { native: 'die Gießkanne', hint: 'Gießt Topfpflanzen sanft mit Brause.' },
  Ax: { native: 'die Axt / das Beil', hint: 'Spaltet Holzscheite mit scharfer Klinge (UK: Axe).' },
};

export function getVisualDictGloss(word: string, lang: SourceLanguage): VisualDictGloss | null {
  if (lang === 'hi') return HI_VISUAL_DICT[word] ?? null;
  if (lang === 'de') return DE_VISUAL_DICT[word] ?? null;
  if (lang === 'zh') return ZH_VISUAL_DICT[word] ?? null;
  if (lang === 'es') return ES_VISUAL_DICT[word] ?? null;
  if (lang === 'ar') return AR_VISUAL_DICT[word] ?? null;
  if (lang === 'fr') return FR_VISUAL_DICT[word] ?? null;
  return null;
}
