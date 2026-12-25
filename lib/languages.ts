export const DEFAULT_LANGUAGE = "te-IN";
export const LANGUAGE_STORAGE_KEY = "mana-katha-language";

export type PromptKind = "story" | "retry_silent" | "retry_mic";

export interface LanguageUi {
  tapPhoto: string;
  tellStory: string;
  listenStory: string;
  stop: string;
  skip: string;
  tryAgain: string;
  hasStory: string;
  listenPrompt: string;
  getReady: string;
  callThem: string;
  back: string;
}

export interface LanguageDef {
  code: string;
  englishName: string;
  nativeName: string;
  /** BCP-47 tag for browser speechSynthesis. Odia voices typically use or-IN. */
  speechLang: string;
  v4Speaker: string;
  v3Speaker: string;
  prompts: Record<PromptKind, string>;
  ui: LanguageUi;
}

/**
 * Bulbul TTS + Saaras REST + Mayura share these 10 Indian language codes.
 * English (en-IN) is also supported by Bulbul but is out of this picker's scope.
 * Odia is od-IN on TTS and Saaras REST (or-IN is a different API family).
 * Source: https://docs.sarvam.ai/api/getting-started/supported-languages
 */
export const LANGUAGES: LanguageDef[] = [
  {
    code: "te-IN",
    englishName: "Telugu",
    nativeName: "తెలుగు",
    speechLang: "te-IN",
    v4Speaker: "kavitha_te_narration",
    v3Speaker: "priya",
    prompts: {
      story: "నమస్తే! ఈ ఫోటో గురించి మీ కథ చెప్పండి.",
      retry_silent: "క్షమించండి, శబ్దం వినిపించలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.",
      retry_mic: "క్షమించండి. మైక్రోఫోన్ అనుమతి కావాలి. దయచేసి మళ్లీ ప్రయత్నించండి.",
    },
    ui: {
      tapPhoto: "ఫోటోను తాకండి",
      tellStory: "కథ చెప్పండి",
      listenStory: "కథ వినండి",
      stop: "ఆపండి",
      skip: "దాటవేయండి",
      tryAgain: "మళ్లీ ప్రయత్నించండి",
      hasStory: "కథ ఉంది",
      listenPrompt: "వినండి…",
      getReady: "మాట్లాడటానికి సిద్ధంగా ఉండండి.",
      callThem: "వారిని పిలవండి",
      back: "వెనక్కి",
    },
  },
  {
    code: "hi-IN",
    englishName: "Hindi",
    nativeName: "हिन्दी",
    speechLang: "hi-IN",
    v4Speaker: "ritu_hi_conversation",
    v3Speaker: "priya",
    prompts: {
      story: "नमस्ते! इस फोटो के बारे में अपनी कहानी सुनाइए।",
      retry_silent: "माफ़ कीजिए, आवाज़ सुनाई नहीं दी। कृपया फिर से कोशिश कीजिए।",
      retry_mic: "माफ़ कीजिए। माइक्रोफ़ोन की अनुमति चाहिए। कृपया फिर से कोशिश कीजिए।",
    },
    ui: {
      tapPhoto: "फ़ोटो छुएँ",
      tellStory: "कहानी सुनाएँ",
      listenStory: "कहानी सुनें",
      stop: "रोकें",
      skip: "छोड़ें",
      tryAgain: "फिर कोशिश करें",
      hasStory: "कहानी है",
      listenPrompt: "सुनिए…",
      getReady: "बोलने के लिए तैयार रहिए।",
      callThem: "उन्हें कॉल करें",
      back: "वापस",
    },
  },
  {
    code: "ta-IN",
    englishName: "Tamil",
    nativeName: "தமிழ்",
    speechLang: "ta-IN",
    v4Speaker: "meenakshi_ta_narration",
    v3Speaker: "ishita",
    prompts: {
      story: "வணக்கம்! இந்த புகைப்படத்தைப் பற்றி உங்கள் கதையைச் சொல்லுங்கள்.",
      retry_silent: "மன்னிக்கவும், குரல் கேட்கவில்லை. தயவுசெய்து மீண்டும் முயலுங்கள்.",
      retry_mic: "மன்னிக்கவும். ஒலிவாங்கி அனுமதி தேவை. தயவுசெய்து மீண்டும் முயலுங்கள்.",
    },
    ui: {
      tapPhoto: "புகைப்படத்தைத் தொடுங்கள்",
      tellStory: "கதை சொல்லுங்கள்",
      listenStory: "கதையைக் கேளுங்கள்",
      stop: "நிறுத்து",
      skip: "தவிர்",
      tryAgain: "மீண்டும் முயலுங்கள்",
      hasStory: "கதை உள்ளது",
      listenPrompt: "கேளுங்கள்…",
      getReady: "பேசத் தயாராக இருங்கள்.",
      callThem: "அவர்களை அழைக்கவும்",
      back: "பின்",
    },
  },
  {
    code: "kn-IN",
    englishName: "Kannada",
    nativeName: "ಕನ್ನಡ",
    speechLang: "kn-IN",
    v4Speaker: "chaitra_kn_conversation",
    v3Speaker: "neha",
    prompts: {
      story: "ನಮಸ್ಕಾರ! ಈ ಫೋಟೋ ಬಗ್ಗೆ ನಿಮ್ಮ ಕಥೆಯನ್ನು ಹೇಳಿ.",
      retry_silent: "ಕ್ಷಮಿಸಿ, ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      retry_mic: "ಕ್ಷಮಿಸಿ. ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ಬೇಕು. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    },
    ui: {
      tapPhoto: "ಫೋಟೋ ಮುಟ್ಟಿ",
      tellStory: "ಕಥೆ ಹೇಳಿ",
      listenStory: "ಕಥೆ ಕೇಳಿ",
      stop: "ನಿಲ್ಲಿಸಿ",
      skip: "ಬಿಟ್ಟುಬಿಡಿ",
      tryAgain: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
      hasStory: "ಕಥೆ ಇದೆ",
      listenPrompt: "ಕೇಳಿ…",
      getReady: "ಮಾತನಾಡಲು ಸಿದ್ಧರಾಗಿ.",
      callThem: "ಅವರನ್ನು ಕರೆ ಮಾಡಿ",
      back: "ಹಿಂದೆ",
    },
  },
  {
    code: "ml-IN",
    englishName: "Malayalam",
    nativeName: "മലയാളം",
    speechLang: "ml-IN",
    v4Speaker: "anagha_ml_companion",
    v3Speaker: "pooja",
    prompts: {
      story: "നമസ്കാരം! ഈ ഫോട്ടോയെക്കുറിച്ച് നിങ്ങളുടെ കഥ പറയൂ.",
      retry_silent: "ക്ഷമിക്കണം, ശബ്ദം കേട്ടില്ല. ദയവായി വീണ്ടും ശ്രമിക്കൂ.",
      retry_mic: "ക്ഷമിക്കണം. മൈക്രോഫോൺ അനുമതി വേണം. ദയവായി വീണ്ടും ശ്രമിക്കൂ.",
    },
    ui: {
      tapPhoto: "ഫോട്ടോ തൊടുക",
      tellStory: "കഥ പറയൂ",
      listenStory: "കഥ കേൾക്കൂ",
      stop: "നിർത്തുക",
      skip: "ഒഴിവാക്കുക",
      tryAgain: "വീണ്ടും ശ്രമിക്കൂ",
      hasStory: "കഥയുണ്ട്",
      listenPrompt: "കേൾക്കൂ…",
      getReady: "സംസാരിക്കാൻ തയ്യാറാകൂ.",
      callThem: "അവരെ വിളിക്കൂ",
      back: "തിരികെ",
    },
  },
  {
    code: "mr-IN",
    englishName: "Marathi",
    nativeName: "मराठी",
    speechLang: "mr-IN",
    v4Speaker: "ishita_mr_conversational",
    v3Speaker: "priya",
    prompts: {
      story: "नमस्कार! या फोटोबद्दल तुमची कहाणी सांगा.",
      retry_silent: "माफ करा, आवाज ऐकू आला नाही. कृपया पुन्हा प्रयत्न करा.",
      retry_mic: "माफ करा. मायक्रोफोनची परवानगी हवी आहे. कृपया पुन्हा प्रयत्न करा.",
    },
    ui: {
      tapPhoto: "फोटोला स्पर्श करा",
      tellStory: "कहाणी सांगा",
      listenStory: "कहाणी ऐका",
      stop: "थांबा",
      skip: "वगळा",
      tryAgain: "पुन्हा प्रयत्न करा",
      hasStory: "कहाणी आहे",
      listenPrompt: "ऐका…",
      getReady: "बोलण्यासाठी तयार रहा.",
      callThem: "त्यांना कॉल करा",
      back: "मागे",
    },
  },
  {
    code: "bn-IN",
    englishName: "Bengali",
    nativeName: "বাংলা",
    speechLang: "bn-IN",
    v4Speaker: "roopa_bn_conversational",
    v3Speaker: "roopa",
    prompts: {
      story: "নমস্কার! এই ছবি নিয়ে আপনার গল্প বলুন।",
      retry_silent: "দুঃখিত, আওয়াজ শোনা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
      retry_mic: "দুঃখিত। মাইক্রোফোনের অনুমতি দরকার। অনুগ্রহ করে আবার চেষ্টা করুন।",
    },
    ui: {
      tapPhoto: "ছবি স্পর্শ করুন",
      tellStory: "গল্প বলুন",
      listenStory: "গল্প শুনুন",
      stop: "থামুন",
      skip: "এড়িয়ে যান",
      tryAgain: "আবার চেষ্টা করুন",
      hasStory: "গল্প আছে",
      listenPrompt: "শুনুন…",
      getReady: "বলার জন্য তৈরি থাকুন।",
      callThem: "তাদের কল করুন",
      back: "ফিরে যান",
    },
  },
  {
    code: "gu-IN",
    englishName: "Gujarati",
    nativeName: "ગુજરાતી",
    speechLang: "gu-IN",
    v4Speaker: "pooja_gu_conversational",
    v3Speaker: "priya",
    prompts: {
      story: "નમસ્તે! આ ફોટો વિશે તમારી વાર્તા કહો.",
      retry_silent: "માફ કરશો, અવાજ સંભળાયો નહીં. કૃપા કરીને ફરી પ્રયાસ કરો.",
      retry_mic: "માફ કરશો. માઇક્રોફોનની પરવાનગી જોઈએ. કૃપા કરીને ફરી પ્રયાસ કરો.",
    },
    ui: {
      tapPhoto: "ફોટોને સ્પર્શ કરો",
      tellStory: "વાર્તા કહો",
      listenStory: "વાર્તા સાંભળો",
      stop: "અટકાવો",
      skip: "છોડો",
      tryAgain: "ફરી પ્રયાસ કરો",
      hasStory: "વાર્તા છે",
      listenPrompt: "સાંભળો…",
      getReady: "બોલવા માટે તૈયાર રહો.",
      callThem: "તેમને કૉલ કરો",
      back: "પાછા",
    },
  },
  {
    code: "pa-IN",
    englishName: "Punjabi",
    nativeName: "ਪੰਜਾਬੀ",
    speechLang: "pa-IN",
    v4Speaker: "harpreet_pa_narration",
    v3Speaker: "roopa",
    prompts: {
      story: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਇਸ ਫੋਟੋ ਬਾਰੇ ਆਪਣੀ ਕਹਾਣੀ ਸੁਣਾਓ।",
      retry_silent: "ਮਾਫ਼ ਕਰਨਾ, ਆਵਾਜ਼ ਨਹੀਂ ਸੁਣੀ। ਕਿਰਪਾ ਕਰਕੇ ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
      retry_mic: "ਮਾਫ਼ ਕਰਨਾ। ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਦੀ ਇਜਾਜ਼ਤ ਚਾਹੀਦੀ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    },
    ui: {
      tapPhoto: "ਫੋਟੋ ਛੂਹੋ",
      tellStory: "ਕਹਾਣੀ ਸੁਣਾਓ",
      listenStory: "ਕਹਾਣੀ ਸੁਣੋ",
      stop: "ਰੋਕੋ",
      skip: "ਛੱਡੋ",
      tryAgain: "ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
      hasStory: "ਕਹਾਣੀ ਹੈ",
      listenPrompt: "ਸੁਣੋ…",
      getReady: "ਬੋਲਣ ਲਈ ਤਿਆਰ ਰਹੋ।",
      callThem: "ਉਨ੍ਹਾਂ ਨੂੰ ਕਾਲ ਕਰੋ",
      back: "ਵਾਪਸ",
    },
  },
  {
    code: "od-IN",
    englishName: "Odia",
    nativeName: "ଓଡ଼ିଆ",
    speechLang: "or-IN",
    v4Speaker: "debasish_or_narration",
    v3Speaker: "ritu",
    prompts: {
      story: "ନମସ୍କାର! ଏହି ଫଟୋ ବିଷୟରେ ଆପଣଙ୍କ କାହାଣୀ କୁହନ୍ତୁ।",
      retry_silent: "କ୍ଷମା କରିବେ, ସ୍ୱର ଶୁଭିଲା ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
      retry_mic: "କ୍ଷମା କରିବେ। ମାଇକ୍ରୋଫୋନ ଅନୁମତି ଦରକାର। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
    },
    ui: {
      tapPhoto: "ଫଟୋ ଛୁଅନ୍ତୁ",
      tellStory: "କାହାଣୀ କୁହନ୍ତୁ",
      listenStory: "କାହାଣୀ ଶୁଣନ୍ତୁ",
      stop: "ବନ୍ଦ କରନ୍ତୁ",
      skip: "ଛାଡ଼ନ୍ତୁ",
      tryAgain: "ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ",
      hasStory: "କାହାଣୀ ଅଛି",
      listenPrompt: "ଶୁଣନ୍ତୁ…",
      getReady: "କହିବା ପାଇଁ ପ୍ରସ୍ତୁତ ରୁହନ୍ତୁ।",
      callThem: "ସେମାନଙ୍କୁ କଲ୍ କରନ୍ତୁ",
      back: "ପଛକୁ",
    },
  },
];

const BY_CODE = new Map(LANGUAGES.map((lang) => [lang.code, lang]));

export function isSupportedLanguage(code: unknown): code is string {
  return typeof code === "string" && BY_CODE.has(code);
}

export function resolveLanguage(code: unknown): string {
  return isSupportedLanguage(code) ? code : DEFAULT_LANGUAGE;
}

export function getLanguage(code: unknown): LanguageDef {
  return BY_CODE.get(resolveLanguage(code)) ?? LANGUAGES[0];
}

export function isPromptKind(value: unknown): value is PromptKind {
  return value === "story" || value === "retry_silent" || value === "retry_mic";
}

export function promptText(code: unknown, kind: PromptKind): string {
  return getLanguage(code).prompts[kind];
}

/** Saaras REST language_code hint. Odia stays od-IN (or-IN is a different API family). */
export function saarasLanguageHint(code: unknown): string {
  return resolveLanguage(code);
}

export function readStoredLanguage(): string {
  if (typeof window === "undefined") return DEFAULT_LANGUAGE;
  try {
    return resolveLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function storeLanguage(code: unknown): string {
  const resolved = resolveLanguage(code);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, resolved);
    } catch {
      /* private mode: keep in-memory only */
    }
  }
  return resolved;
}
