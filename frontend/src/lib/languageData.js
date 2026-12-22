export const languages = [
  { code: 'en', name: 'English', native: 'English', region: 'Global', flag: 'EN' },
  { code: 'ur', name: 'Urdu', native: 'اردو', region: 'Pakistan', flag: 'UR' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', region: 'India', flag: 'HI' },
  { code: 'tr', name: 'Turkish', native: 'Türkçe', region: 'Türkiye', flag: 'TR' },
  { code: 'da', name: 'Danish', native: 'Dansk', region: 'Denmark', flag: 'DA' },
  { code: 'fr', name: 'French', native: 'Français', region: 'France', flag: 'FR' },
  { code: 'es', name: 'Spanish', native: 'Español', region: 'Spain', flag: 'ES' },
  { code: 'ar', name: 'Arabic', native: 'العربية', region: 'Middle East', flag: 'AR' },
  { code: 'ja', name: 'Japanese', native: '日本語', region: 'Japan', flag: 'JA' }
];

export const phraseCatalog = [
  { id: 'hello', category: 'Essentials', english: 'Hello', translations: { ur: 'سلام', hi: 'नमस्ते', tr: 'Merhaba', da: 'Hej', fr: 'Bonjour', es: 'Hola', ar: 'مرحبا', ja: 'こんにちは' }, pronunciation: 'HEL-loh' },
  { id: 'thanks', category: 'Essentials', english: 'Thank you', translations: { ur: 'شکریہ', hi: 'धन्यवाद', tr: 'Teşekkür ederim', da: 'Tak', fr: 'Merci', es: 'Gracias', ar: 'شكرا', ja: 'ありがとう' }, pronunciation: 'thank yoo' },
  { id: 'please', category: 'Essentials', english: 'Please', translations: { ur: 'براہ کرم', hi: 'कृपया', tr: 'Lütfen', da: 'Venligst', fr: "S'il vous plaît", es: 'Por favor', ar: 'من فضلك', ja: 'お願いします' }, pronunciation: 'pleez' },
  { id: 'help', category: 'Safety', english: 'Can you help me?', translations: { ur: 'کیا آپ میری مدد کر سکتے ہیں؟', hi: 'क्या आप मेरी मदद कर सकते हैं?', tr: 'Bana yardım eder misiniz?', da: 'Kan du hjælpe mig?', fr: 'Pouvez-vous m’aider ?', es: '¿Puede ayudarme?', ar: 'هل يمكنك مساعدتي؟', ja: '助けてもらえますか？' }, pronunciation: 'can yoo help mee' },
  { id: 'where', category: 'Getting around', english: 'Where is the station?', translations: { ur: 'اسٹیشن کہاں ہے؟', hi: 'स्टेशन कहाँ है?', tr: 'İstasyon nerede?', da: 'Hvor er stationen?', fr: 'Où est la gare ?', es: '¿Dónde está la estación?', ar: 'أين المحطة؟', ja: '駅はどこですか？' }, pronunciation: 'where iz the stay-shun' },
  { id: 'water', category: 'Food & drink', english: 'Water, please.', translations: { ur: 'پانی، براہ کرم۔', hi: 'पानी, कृपया।', tr: 'Su, lütfen.', da: 'Vand, tak.', fr: "De l’eau, s’il vous plaît.", es: 'Agua, por favor.', ar: 'ماء من فضلك.', ja: '水をお願いします。' }, pronunciation: 'WAW-ter pleez' },
  { id: 'bill', category: 'Food & drink', english: 'The bill, please.', translations: { ur: 'بل، براہ کرم۔', hi: 'बिल, कृपया।', tr: 'Hesap, lütfen.', da: 'Regningen, tak.', fr: "L’addition, s’il vous plaît.", es: 'La cuenta, por favor.', ar: 'الحساب من فضلك.', ja: 'お会計をお願いします。' }, pronunciation: 'the bill pleez' },
  { id: 'price', category: 'Shopping', english: 'How much does this cost?', translations: { ur: 'اس کی قیمت کتنی ہے؟', hi: 'यह कितने का है?', tr: 'Bu ne kadar?', da: 'Hvad koster det?', fr: 'Combien cela coûte ?', es: '¿Cuánto cuesta esto?', ar: 'كم سعر هذا؟', ja: 'これはいくらですか？' }, pronunciation: 'how much duz this cost' },
  { id: 'slow', category: 'Essentials', english: 'Please speak slowly.', translations: { ur: 'براہ کرم آہستہ بولیں۔', hi: 'कृपया धीरे बोलें।', tr: 'Lütfen yavaş konuşun.', da: 'Tal langsomt, tak.', fr: 'Parlez lentement, s’il vous plaît.', es: 'Hable despacio, por favor.', ar: 'تحدث ببطء من فضلك.', ja: 'ゆっくり話してください。' }, pronunciation: 'pleez speak sloh-lee' }
];

export const categories = ['All', ...new Set(phraseCatalog.map((phrase) => phrase.category))];
