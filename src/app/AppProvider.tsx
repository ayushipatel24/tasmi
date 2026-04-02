import React, { createContext, useContext, useState, useEffect } from 'react';

export const INDIAN_LANGUAGES = [
  { code: 'hi', name: 'हिन्दी', label: 'Hindi' },
  { code: 'en', name: 'English', label: 'English' },
  { code: 'ta', name: 'தமிழ்', label: 'Tamil' },
  { code: 'te', name: 'తెలుగు', label: 'Telugu' },
  { code: 'ka', name: 'ಕನ್ನಡ', label: 'Kannada' },
  { code: 'ml', name: 'മലയാളം', label: 'Malayalam' },
  { code: 'gu', name: 'ગુજરાતી', label: 'Gujarati' },
  { code: 'mr', name: 'मराठी', label: 'Marathi' },
  { code: 'bn', name: 'বাংলা', label: 'Bengali' },
  { code: 'or', name: 'ଓଡ଼ିଆ', label: 'Odia' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', label: 'Punjabi' },
  { code: 'ur', name: 'اردو', label: 'Urdu' },
  { code: 'as', name: 'অসমীয়া', label: 'Assamese' },
  { code: 'kok', name: 'कोंकणी', label: 'Konkani' },
  { code: 'ks', name: 'کٲشُر', label: 'Kashmiri' },
  { code: 'ne', name: 'नेपाली', label: 'Nepali' },
  { code: 'si', name: 'සිංහල', label: 'Sinhala' },
  { code: 'sd', name: 'سندھی', label: 'Sindhi' },
  { code: 'sat', name: 'ᱥᱟᱱᱛᱟᱲᱤ', label: 'Santali' },
  { code: 'mai', name: 'मैथिली', label: 'Maithili' },
];

export const translations: Record<string, Record<string, string>> = {
  en: {
    'nav.select': 'Language',
    'nav.light': 'Light Mode',
    'nav.dark': 'Dark Mode',
    'hero.title': 'Build your websites with',
    'hero.subtitle': 'Stunning design. Blazing performance. Built by AI, refined by experts. Step into the zero-gravity environment of infinite possibilities.',
    'hero.cta': 'Explore how it works',
    'how.title': 'From idea',
    'how.title2': 'to live website.',
    'how.desc': 'Start with a template. Customize. Publish. Done.',
    'how.step1': 'Choose Template',
    'how.step2': 'Customize',
    'how.step3': 'Save & Publish',
    'how.step4': 'Your Website',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms',
    'footer.contact': 'Contact'
  },
  hi: {
    'nav.select': 'भाषा',
    'nav.light': 'लाइट मोड',
    'nav.dark': 'डार्क मोड',
    'hero.title': 'के साथ अपनी वेबसाइट्स बनाएं',
    'hero.subtitle': 'शानदार डिज़ाइन। बेहतरीन परफॉरमेंस। एआई द्वारा निर्मित, विशेषज्ञों द्वारा परिष्कृत। अनंत संभावनाओं के वातावरण में कदम रखें।',
    'hero.cta': 'जानें यह कैसे काम करता है',
    'how.title': 'विचार से',
    'how.title2': 'लाइव वेबसाइट तक।',
    'how.desc': 'टेम्पलेट से शुरू करें। कस्टमाइज़ करें। पब्लिश करें। हो गया।',
    'how.step1': 'टेम्पलेट चुनें',
    'how.step2': 'कस्टमाइज़ करें',
    'how.step3': 'सेव और पब्लिश करें',
    'how.step4': 'आपकी वेबसाइट',
    'footer.rights': 'सर्वाधिकार सुरक्षित।',
    'footer.privacy': 'प्राइवेसी',
    'footer.terms': 'शर्तें',
    'footer.contact': 'संपर्क'
  },
  ta: {
    'nav.select': 'மொழி',
    'nav.light': 'பகல் மோட்',
    'nav.dark': 'இரவு மோட்',
    'hero.title': 'இதனுடன் உங்கள் இணையதளங்களை உருவாக்குங்கள்',
    'hero.subtitle': 'பிரமிக்க வைக்கும் வடிவமைப்பு. அதிவேக செயல்பாடு. AI-ஆல் உருவாக்கப்பட்டது.',
    'hero.cta': 'இது எப்படி இயங்குகிறது என்பதை அறியுங்கள்',
    'how.title': 'எண்ணத்திலிருந்து',
    'how.title2': 'நேரடி இணையதளம் வரை.',
    'how.desc': 'டெம்ப்ளேட்டுடன் தொடங்குங்கள். மாற்றங்களைச் செய்யுங்கள். வெளியிடுங்கள். முடிந்தது.',
    'how.step1': 'டெம்ப்ளேட்டைத் தேர்ந்தெடுக்கவும்',
    'how.step2': 'மாற்றியமைக்கவும்',
    'how.step3': 'சேமித்து வெளியிடுங்கள்',
    'how.step4': 'உங்கள் இணையதளம்',
    'footer.rights': 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    'footer.privacy': 'தனியுரிமை',
    'footer.terms': 'விதிமுறைகள்',
    'footer.contact': 'தொடர்பு கொள்ள'
  },
  te: {
    'nav.select': 'భాష',
    'nav.light': 'లైట్ మోడ్',
    'nav.dark': 'డార్క్ మోడ్',
    'hero.title': 'దీనితో మీ వెబ్‌సైట్‌లను నిర్మించండి',
    'hero.subtitle': 'అద్భుతమైన డిజైన్. వేగవంతమైన పనితీరు. AI తో నిర్మించబడింది.',
    'hero.cta': 'ఇది ఎలా పనిచేస్తుందో తెలుసుకోండి',
    'how.title': 'ఆలోచన నుండి',
    'how.title2': 'లైవ్ వెబ్‌సైట్ వరకు.',
    'how.desc': 'టెంప్లేట్‌తో ప్రారంభించండి. మార్చుకోండి. పబ్లిష్ చేయండి. పూర్తయింది.',
    'how.step1': 'టెంప్లేట్ ఎంచుకోండి',
    'how.step2': 'మార్పులు చేయండి',
    'how.step3': 'సేవ్ & పబ్లిష్',
    'how.step4': 'మీ వెబ్‌సైట్',
    'footer.rights': 'సర్వ హక్కులు ప్రత్యేకించబడ్డాయి.'
  },
  ka: {
    'hero.title': 'ಇದರೊಂದಿಗೆ ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ನಿರ್ಮಿಸಿ',
    'hero.subtitle': 'ಬೆರಗುಗೊಳಿಸುವ ವಿನ್ಯಾಸ. ವೇಗದ ಕಾರ್ಯಕ್ಷಮತೆ. AI ಯಿಂದ ನಿರ್ಮಿಸಲಾಗಿದೆ.',
    'hero.cta': 'ಇದು ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ ಎಂದು ತಿಳಿಯಿರಿ',
    'how.title': 'ಕಲ್ಪನೆಯಿಂದ',
    'how.title2': 'ಲೈವ್ ವೆಬ್‌ಸೈಟ್‌ವರೆಗೆ.',
    'how.desc': 'ಟೆಂಪ್ಲೇಟ್‌ನೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ. ಕಸ್ಟಮೈಸ್ ಮಾಡಿ. ಪ್ರಕಟಿಸಿ. ಮುಗಿಯಿತು.',
    'how.step1': 'ಟೆಂಪ್ಲೇಟ್ ಆಯ್ಕೆಮಾಡಿ',
    'how.step2': 'ಕಸ್ಟಮೈಸ್ ಮಾಡಿ',
    'how.step3': 'ಉಳಿಸಿ & ಪ್ರಕಟಿಸಿ',
    'how.step4': 'ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್',
    'footer.rights': 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.'
  },
  ml: {
    'hero.title': 'ഇതിലൂടെ നിങ്ങളുടെ വെബ്സൈറ്റുകൾ നിർമ്മിക്കുക',
    'hero.subtitle': 'മികച്ച ഡിസൈൻ. വേഗത്തിലുള്ള പ്രകടനം. AI വഴി നിർമ്മിച്ചത്.',
    'hero.cta': 'ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നുവെന്ന് കാണുക',
    'how.title': 'ആശയത്തിൽ നിന്ന്',
    'how.title2': 'ലൈവ് വെബ്സൈറ്റ് വരെ.',
    'how.desc': 'ടെംപ്ലേറ്റിൽ നിന്ന് ആരംഭിക്കുക. കസ്റ്റമൈസ് ചെയ്യുക. പബ്ലിഷ് ചെയ്യുക.',
    'how.step1': 'ടെംപ്ലേറ്റ് തിരഞ്ഞെടുക്കുക',
    'how.step2': 'കസ്റ്റമൈസ് ചെയ്യുക',
    'how.step3': 'സേവ് ചെയ്യുക & പബ്ലിഷ് ചെയ്യുക',
    'how.step4': 'നിങ്ങളുടെ വെബ്സൈറ്റ്',
    'footer.rights': 'എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.'
  },
  gu: {
    'hero.title': 'આની સાથે તમારી વેબસાઇટ્સ બનાવો',
    'hero.subtitle': 'અદભૂત ડિઝાઇન. ઝડપી પ્રદર્શન. AI દ્વારા બનાવેલ.',
    'hero.cta': 'તે કેવી રીતે કામ કરે છે તે જાણો',
    'how.title': 'વિચારથી',
    'how.title2': 'લાઇવ વેબસાઇટ સુધી.',
    'how.desc': 'ટેમ્પ્લેટથી શરૂ કરો. કસ્ટમાઇઝ કરો. પબ્લિશ કરો. થઈ ગયું.',
    'how.step1': 'ટેમ્પ્લેટ પસંદ કરો',
    'how.step2': 'કસ્ટમાઇઝ કરો',
    'how.step3': 'સેવ અને પબ્લિશ',
    'how.step4': 'તમારી વેબસાઇટ',
    'footer.rights': 'બધા હકો આરક્ષિત.'
  },
  mr: {
    'hero.title': 'यासोबत तुमच्या वेबसाइट्स तयार करा',
    'hero.subtitle': 'उत्कृष्ट डिझाइन. वेगवान कामगिरी. AI द्वारे निर्मित.',
    'hero.cta': 'हे कसे कार्य करते ते पहा',
    'how.title': 'कल्पनेपासून',
    'how.title2': 'थेट वेबसाइटपर्यंत.',
    'how.desc': 'टेम्पलेटसह प्रारंभ करा. सानुकूलित करा. प्रकाशित करा. पूर्ण झाले.',
    'how.step1': 'टेम्पलेट निवडा',
    'how.step2': 'सानुकूलित करा',
    'how.step3': 'सेव्ह आणि पब्लिश',
    'how.step4': 'तुमची वेबसाइट',
    'footer.rights': 'सर्व हक्क राखीव.'
  },
  bn: {
    'hero.title': 'এর সাথে আপনার ওয়েবসাইট তৈরি করুন',
    'hero.subtitle': 'দুর্দান্ত ডিজাইন। দ্রুত পারফরম্যান্স। AI দ্বারা তৈরি।',
    'hero.cta': 'এটি কীভাবে কাজ করে তা এক্সপ্লোর করুন',
    'how.title': 'ধারণা থেকে',
    'how.title2': 'লাইভ ওয়েবসাইট পর্যন্ত।',
    'how.desc': 'টেমপ্লেট দিয়ে শুরু করুন। কাস্টমাইজ করুন। পাবলিশ করুন। সম্পন্ন।',
    'how.step1': 'টেমপ্লেট নির্বাচন করুন',
    'how.step2': 'কাস্টমাইজ করুন',
    'how.step3': 'সেভ ও পাবলিশ',
    'how.step4': 'আপনার ওয়েবসাইট',
    'footer.rights': 'সর্বস্বত্ব সংরক্ষিত।'
  },
  or: {
    'hero.title': 'ଏହା ସହିତ ଆପଣଙ୍କର ୱେବସାଇଟ୍ ତିଆରି କରନ୍ତୁ',
    'hero.subtitle': 'ଆକର୍ଷଣୀୟ ଡିଜାଇନ୍ | ଦ୍ରୁତ ପ୍ରଦର୍ଶନ | AI ଦ୍ୱାରା ନିର୍ମିତ |',
    'hero.cta': 'ଏହା କିପରି କାମ କରେ ଜାଣନ୍ତୁ |',
    'how.title': 'ଧାରଣାରୁ',
    'how.title2': 'ଲାଇଭ୍ ୱେବସାଇଟ୍ ପର୍ଯ୍ୟନ୍ତ |',
    'how.desc': 'ଟେମ୍ପଲେଟ୍ ସହିତ ଆରମ୍ଭ କରନ୍ତୁ | କଷ୍ଟମାଇଜ୍ କରନ୍ତୁ | ପ୍ରକାଶ କରନ୍ତୁ |',
    'how.step1': 'ଟେମ୍ପଲେଟ୍ ବାଛନ୍ତୁ',
    'how.step2': 'କଷ୍ଟମାଇଜ୍ କରନ୍ତୁ',
    'how.step3': 'ସେଭ୍ ଏବଂ ପବ୍ଲିସ୍',
    'how.step4': 'ଆପଣଙ୍କର ୱେବସାଇଟ୍',
    'footer.rights': 'ସର୍ବସ୍ୱତ୍ୱ ସଂରକ୍ଷିତ |'
  },
  pa: {
    'hero.title': 'ਇਸ ਦੇ ਨਾਲ ਆਪਣੀਆਂ ਵੈੱਬਸਾਈਟਾਂ ਬਣਾਓ',
    'hero.subtitle': 'ਸ਼ਾਨਦਾਰ ਡਿਜ਼ਾਈਨ। ਤੇਜ਼ ਪ੍ਰਦਰਸ਼ਨ। AI ਦੁਆਰਾ ਬਣਾਇਆ ਗਿਆ।',
    'hero.cta': 'ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ ਬਾਰੇ ਜਾਣੋ',
    'how.title': 'ਵਿਚਾਰ ਤੋਂ',
    'how.title2': 'ਲਾਈਵ ਵੈਬਸਾਈਟ ਤੱਕ।',
    'how.desc': 'ਟੈਂਪਲੇਟ ਨਾਲ ਸ਼ੁਰੂ ਕਰੋ। ਕਸਟਮਾਈਜ਼ ਕਰੋ। ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ।',
    'how.step1': 'ਟੈਂਪਲੇਟ ਚੁਣੋ',
    'how.step2': 'ਕਸਟਮਾਈਜ਼ ਕਰੋ',
    'how.step3': 'ਸੇਵ ਅਤੇ ਪਬਲਿਸ਼ ਕਰੋ',
    'how.step4': 'ਤੁਹਾਡੀ ਵੈਬਸਾਈਟ',
    'footer.rights': 'ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।'
  },
  ur: {
    'hero.title': 'اس کے ساتھ اپنی ویب سائٹس بنائیں',
    'hero.subtitle': 'شاندار ڈیزائن۔ تیز رفتار کارکردگی۔ AI کے ذریعے تیار کردہ۔',
    'hero.cta': 'جانیں کہ یہ کیسے کام کرتا ہے',
    'how.title': 'خیال سے',
    'how.title2': 'لائیو ویب سائٹ تک۔',
    'how.desc': 'ٹیمپلیٹ کے ساتھ شروع کریں۔ اپنی مرضی کے مطابق بنائیں۔ شائع کریں۔',
    'how.step1': 'ٹیمپلیٹ منتخب کریں',
    'how.step2': 'اپنی مرضی کے مطابق بنائیں',
    'how.step3': 'محفوظ کریں اور شائع کریں',
    'how.step4': 'آپ کی ویب سائٹ',
    'footer.rights': 'جملہ حقوق محفوظ ہیں۔'
  },
  as: {
    'hero.title': 'ইয়াৰ সৈতে আপোনাৰ ৱেবছাইটসমূহ নিৰ্মাণ কৰক',
    'hero.subtitle': 'চমৎকাৰ ডিজাইন। দ্ৰুত প্ৰদৰ্শন। AI দ্বাৰা নিৰ্মিত।',
    'hero.cta': 'ই কেনেকৈ কাম কৰে জানক',
    'how.title': 'ধাৰণাৰ পৰা',
    'how.title2': 'লাইভ ৱেবছাইটলৈ।',
    'how.desc': 'টেমপ্লেটৰ সৈতে আৰম্ভ কৰক। কাষ্টমাইজ কৰক। প্ৰকাশ কৰক।',
    'how.step1': 'টেমপ্লেট নিৰ্বাচন কৰক',
    'how.step2': 'কাষ্টমাইজ কৰক',
    'how.step3': 'ছেভ আৰু পাব্লিছ',
    'how.step4': 'আপোনাৰ ৱেবছাইট',
    'footer.rights': 'সকলো অধিকাৰ সংৰক্ষিত।'
  },
  kok: {
    'hero.title': 'हाचेवांगडा तुमचीं वेबसायटी घडयात',
    'hero.subtitle': 'अप्रतिम डिझायन. वेगवान कामगिरी. AI कडल्यान तयार केल्लें.',
    'hero.cta': 'तें कशें काम करता तें पळयात',
    'how.title': 'कल्पनेंतल्यान',
    'how.title2': 'लायव्ह वेबसायटी मेरेन.',
    'how.desc': 'टेंपलेटावांगडा सुरू करात. बदलात. पर्गट करात.',
    'how.step1': 'टेंपलेट वेंचून काडात',
    'how.step2': 'कस्टमायझ करात',
    'how.step3': 'सेव्ह आनी पब्लिश',
    'how.step4': 'तुमची वेबसाइट',
    'footer.rights': 'सगळे हक्क राखून दवरल्यात.'
  },
  ks: {
    'hero.title': 'یَتھ سٟتؠ بَناوِو پنٕنؠ ویٚب سایٹ',
    'hero.subtitle': 'بہتٔریٖن ڈیٖزایِن. تیز کارکردگی. AI سٟتؠ بَناومُت.',
    'hero.cta': 'ییٚہ چھُ کِتھ کٔنؠ کٲم کَران',
    'how.title': 'خیال پؠٹھٕ',
    'how.title2': 'لایِو ویٚب سایٹ تام.',
    'how.desc': 'ٹیمپلیٹ سٟتؠ شروٗع کٔرِو. تبدیل کٔرِو. شایع کٔرِو.',
    'how.step1': 'ٹیمپلیٹ کٔرِو مُنتخب',
    'how.step2': 'تبدیل کٔرِو',
    'how.step3': 'مَحفوٗظ تہٕ شایع کٔرِو',
    'how.step4': 'تُہٕنٛز ویٚب سایٹ',
    'footer.rights': 'تَمام حُقوٗق مَحفوٗظ.'
  },
  ne: {
    'hero.title': 'यसको साथ तपाईंको वेबसाइट बनाउनुहोस्',
    'hero.subtitle': 'अचम्मको डिजाइन। छिटो प्रदर्शन। AI द्वारा निर्मित।',
    'hero.cta': 'यो कसरी काम गर्छ हेर्नुहोस्',
    'how.title': 'विचारबाट',
    'how.title2': 'लाइभ वेबसाइट सम्म।',
    'how.desc': 'टेम्पलेटको साथ सुरु गर्नुहोस्। अनुकूलन गर्नुहोस्। प्रकाशित गर्नुहोस्।',
    'how.step1': 'टेम्पलेट छान्नुहोस्',
    'how.step2': 'अनुकूलन गर्नुहोस्',
    'how.step3': 'बचत र प्रकाशित',
    'how.step4': 'तपाईंको वेबसाइट',
    'footer.rights': 'सबै अधिकार सुरक्षित।'
  },
  si: {
    'hero.title': 'මෙය සමඟ ඔබේ වෙබ් අඩවි සාදන්න',
    'hero.subtitle': 'විස්මිත නිර්මාණය. වේගවත් කාර්ය සාධනය. AI මගින් නිර්මාණය කර ඇත.',
    'hero.cta': 'එය ක්‍රියා කරන ආකාරය බලන්න',
    'how.title': 'අදහසේ සිට',
    'how.title2': 'සජීවී වෙබ් අඩවිය දක්වා.',
    'how.desc': 'අච්චුවකින් ආරම්භ කරන්න. වෙනස් කරන්න. ප්‍රකාශනය කරන්න.',
    'how.step1': 'අච්චුව තෝරන්න',
    'how.step2': 'නිරූපණය කරන්න',
    'how.step3': 'සුරකින්න සහ ප්‍රකාශනය කරන්න',
    'how.step4': 'ඔබේ වෙබ් අඩවිය',
    'footer.rights': 'සියලුම හිමිකම් ඇවිරිණි.'
  },
  sd: {
    'hero.title': 'هن سان پنهنجي ويب سائيٽون ٺاهيو',
    'hero.subtitle': 'شاندار ڊيزائن. تيز ڪارڪردگي. AI ذريعي ٺاهيل.',
    'hero.cta': 'ڏسو هي ڪيئن ڪم ڪري ٿو',
    'how.title': 'خيال کان',
    'how.title2': 'موجوده ويب سائيٽ تائين.',
    'how.desc': 'ٽيمپليٽ سان شروع ڪريو. پنهنجي مرضي مطابق بڻايو. شايع ڪريو.',
    'how.step1': 'ٽيمپليٽ چونڊيو',
    'how.step2': 'پنهنجي مرضي مطابق بڻايو',
    'how.step3': 'محفوظ ۽ شايع ڪريو',
    'how.step4': 'توهان جي ويب سائيٽ',
    'footer.rights': 'سڀ حق محفوظ آهن.'
  },
  sat: {
    'hero.title': 'ᱱᱚᱣᱟ ᱥᱟᱶ ᱟᱢᱟᱜ ᱣᱮᱵᱽᱥᱟᱭᱤᱴ ᱵᱮᱱᱟᱣ ᱢᱮ',
    'hero.subtitle': 'ᱱᱟᱯᱟᱭ ᱰᱤᱡᱟᱭᱤᱱ᱾ ᱞᱚᱜᱚᱱ ᱠᱟᱹᱢᱤ᱾ AI ᱛᱮ ᱛᱮᱭᱟᱨ ᱟᱠᱟᱱᱟ᱾',
    'hero.cta': 'ᱱᱚᱣᱟ ᱪᱮᱫ ᱞᱮᱠᱟ ᱠᱟᱹᱢᱤᱭᱟ ᱧᱮᱞ ᱢᱮ',
    'how.title': 'ᱩᱭᱦᱟᱹᱨ ᱠᱷᱚᱱ',
    'how.title2': 'ᱞᱟᱭᱤᱵᱽ ᱣᱮᱵᱽᱥᱟᱭᱤᱴ ᱫᱷᱟᱹᱵᱤᱡ᱾',
    'how.desc': 'ᱴᱮᱢᱯᱞᱮᱴ ᱥᱟᱶ ᱮᱛᱚᱦᱚᱵ ᱢᱮ᱾ ᱠᱚᱥᱴᱚᱢᱟᱭᱤᱡᱽ ᱢᱮ᱾ ᱯᱟᱨᱥᱟᱞ ᱢᱮ᱾',
    'how.step1': 'ᱴᱮᱢᱯᱞᱮᱴ ᱵᱟᱪᱷᱟᱣ ᱢᱮ',
    'how.step2': 'ᱠᱚᱥᱴᱚᱢᱟᱭᱤᱡᱽ ᱢᱮ',
    'how.step3': 'ᱥᱮᱵᱽ ᱟᱨ ᱯᱟᱨᱥᱟᱞ ᱢᱮ',
    'how.step4': 'ᱟᱢᱟᱜ ᱣᱮᱵᱽᱥᱟᱭᱤᱴ',
    'footer.rights': 'ᱥᱟᱱᱟᱢ ᱟᱹᱭᱫᱟᱹᱨᱤ ᱨᱩᱠᱷᱤᱭᱟᱹ ᱢᱮᱱᱟᱜᱼᱟ᱾'
  },
  mai: {
    'hero.title': 'अहि सं अपन वेबसाइट बनाउ',
    'hero.subtitle': 'सुन्नर डिजाइन। तेज प्रदर्शन। एआई द्वारा बनल।',
    'hero.cta': 'देखू ई केना काज करैत अछि',
    'how.title': 'विचार सं',
    'how.title2': 'लाइव वेबसाइट धरि।',
    'how.desc': 'टेम्पलेट सं शुरू करू। अनुकूलित करू। प्रकाशित करू।',
    'how.step1': 'टेम्पलेट चुनू',
    'how.step2': 'अनुकूलित करू',
    'how.step3': 'सेभ आ प्रकाशित',
    'how.step4': 'अहांक वेबसाइट',
    'footer.rights': 'सबटा अधिकार सुरक्षित।'
  }
};

export const getTranslation = (lang: string, key: string) => {
  if (translations[lang] && translations[lang][key]) {
    return translations[lang][key];
  }
  return translations['en'][key] || key;
}

type AppContextType = {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  selectedLanguage: string;
  setSelectedLanguage: (lang: string) => void;
  t: (key: string) => string;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  // Set default state explicitly and read from local storage if needed on load
  const [darkMode, setDarkMode] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  // Handle dark mode changes dynamically changing HTML class
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const t = (key: string) => getTranslation(selectedLanguage, key);

  return (
    <AppContext.Provider value={{ darkMode, setDarkMode, selectedLanguage, setSelectedLanguage, t }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
