const STORAGE_KEY = "smart_web_ai_chat_history_v4";

const translations = {
  ar: {
    dir: "rtl",
    speechLang: "ar-SA",
    title: "المساعد الذكي العفوي",
    subtitle: "هضر معايا بعفوية أو سولني على أي حاجة في الويب!",
    langLabel: "اللغة:",
    clearChat: "مسح الدردشة",
    modeHeading: "نوع التحدث",
    modeAuto: "تلقائي ذكي",
    modeJoke: "مزاح وضحك",
    modeChat: "دردشة عفوية",
    modeSearch: "بحث ومعلومات",
    hintAuto: "يختار الأسلوب المناسب تلقائياً حسب كلامك.",
    hintJoke: "وضع الضحك والنكت: غادي نضحكو ونمزحو بزاف! 😂",
    hintChat: "دردشة خفيفة وعفوية بحال جالس مع صاحبك.",
    hintSearch: "بحث مباشر في الويب مع تلخيص ومصادر.",
    placeholder: "كتب هنا... سولني ولا غير هضر معايا 😄",
    send: "إرسال",
    welcome: "أهلاً بيك! 👋 اختار نوع التحدث من الجانب ولا هضر معايا مباشرة، واجد نضحك معاك ولا نقلب ليك في الويب!",
    searching: "بلاتي نشوف شنو كاين...",
    noResults: "والله ما لقيت شي حاجة واضحة على هاد الموضوع 😅 جرب تبدل الصياغة ولا عطيني تفاصيل كثر!",
    sourcesTitle: "منين جبت هاد المعلومات:",
    errorMsg: "وقع شي مشكل صغير في الاتصال، عاود جرب مرة أخرى!",
    listen: "🔊 استماع",
    stop: "⏹ إيقاف",
    showFull: "عرض النص الكامل",
    showSummary: "عرض الملخص",
    noVoiceWarning: "⚠️ متصفحك مافيهش صوت عربي مثبت؛ جرب Français أو English باش تسمع النطق."
  },
  fr: {
    dir: "ltr",
    speechLang: "fr-FR",
    title: "Assistant IA Spontané",
    subtitle: "Discute naturellement avec moi ou pose-moi tes questions !",
    langLabel: "Langue :",
    clearChat: "Effacer",
    modeHeading: "Mode de discussion",
    modeAuto: "Auto intelligent",
    modeJoke: "Blagues & rires",
    modeChat: "Discussion libre",
    modeSearch: "Recherche web",
    hintAuto: "Adapte le style automatiquement selon ton message.",
    hintJoke: "Mode rigolade : blagues et bonne humeur garanties ! 😂",
    hintChat: "Discussion spontanée et décontractée.",
    hintSearch: "Recherche web avec résumé et sources.",
    placeholder: "Écris ici... pose une question ou discute 😄",
    send: "Envoyer",
    welcome: "Salut ! 👋 Choisis ton mode sur le côté ou écris directement pour rigoler ou chercher des infos !",
    searching: "Attends deux secondes...",
    noResults: "Franchement, je n'ai rien trouvé de précis là-dessus 😅 Essaie avec d'autres mots !",
    sourcesTitle: "Sources trouvées :",
    errorMsg: "Oups, petit souci de connexion. Réessaie !",
    listen: "🔊 Écouter",
    stop: "⏹ Stop",
    showFull: "Texte complet",
    showSummary: "Résumé",
    noVoiceWarning: "⚠️ Aucune voix française détectée sur ce navigateur."
  },
  en: {
    dir: "ltr",
    speechLang: "en-US",
    title: "Spontaneous AI Companion",
    subtitle: "Chat casually, crack a joke, or ask me anything from the web!",
    langLabel: "Language:",
    clearChat: "Clear chat",
    modeHeading: "Chat Mode",
    modeAuto: "Smart Auto",
    modeJoke: "Jokes & Laughs",
    modeChat: "Casual Chat",
    modeSearch: "Web Search",
    hintAuto: "Picks the right vibe automatically based on your message.",
    hintJoke: "Joke mode: laughs, banter, and silliness! 😂",
    hintChat: "Relaxed, spontaneous everyday conversation.",
    hintSearch: "Direct web lookup with summary and sources.",
    placeholder: "Type here... ask anything or just chat 😄",
    send: "Send",
    welcome: "Hey there! 👋 Pick a chat mode on the side or start typing to laugh, chat, or search the web!",
    searching: "Hang on a second...",
    noResults: "Honestly, I couldn't find much on that 😅 Try rephrasing it!",
    sourcesTitle: "Where I found this:",
    errorMsg: "Oops, something went wrong with the connection. Try again!",
    listen: "🔊 Listen",
    stop: "⏹ Stop",
    showFull: "Full text",
    showSummary: "Summary",
    noVoiceWarning: "⚠️ No English voice detected on this browser."
  }
};

const langSelect = document.getElementById("langSelect");
const clearBtn = document.getElementById("clearBtn");
const modeButtons = Array.from(document.querySelectorAll(".mode-btn"));
const modeHint = document.getElementById("modeHint");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatBox = document.getElementById("chatBox");

let currentMode = "auto";
let activeSpeakBtn = null;
let chatHistory = [];

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getJokeReply(query, lang) {
  if (lang === "fr") {
    return pickRandom([
      `À propos de "${query}" : si mon cerveau avait un bouton pause, je l'aurais appuyé en rigolant ! 😂`,
      "Pourquoi les plongeurs plongent-ils toujours en arrière ? Parce que sinon ils tombent dans le bateau ! 😂",
      "Que dit un ordinateur quand il a faim ? « J'ai besoin d'un octet ! » 🤣",
      "J'ai essayé de faire un régime de données, mais j'ai pris 4 Go rien qu'en te lisant ! 😄"
    ]);
  }
  if (lang === "en") {
    return pickRandom([
      `Speaking of "${query}" — I tried to act serious for a second, and even my code started laughing! 😂`,
      "Why do programmers prefer dark mode? Because light attracts bugs! 😂",
      "I told my computer I needed a break, and now it won't stop sending me snack ads! 🤣",
      "Parallel lines have so much in common. It's a shame they'll never meet! 😄"
    ]);
  }
  return pickRandom([
    `على "${query}"؟ 😂 والله حتى أنا ضحكت قبل ما نكمل الجملة! قولي واش نزيدو نضحكو شوية؟`,
    "واحد سول الذكاء الاصطناعي: واش كتعرف تطبخ؟ قاليه: كنعرف نعطيك الوصفة، أما الحريق ديال الطاجين عليك نتا! 🤣",
    "قالك واحد مبرمج مشى للطبيب، قاليه الطبيب: مالك؟ قاليه: عندي Bug في المعدة! 😂",
    "واحد سول صاحبو: علاش كتفيق بكري؟ قاليه: باش نلقى الوقت الكافي باش نعاس مرة أخرى! 😄"
  ]);
}

function getCasualReply(query, lang) {
  const q = query.toLowerCase().trim();

  if (currentMode === "joke") {
    return getJokeReply(query, lang);
  }

  if (lang === "ar") {
    if (/^(سلام|السلام|اهلا|أهلا|مرحبا|صباح الخير|مساء الخير|هلو|هاي|salut|salam)/i.test(q)) {
      return pickRandom([
        "وعليكم السلام! 😄 كيف داير؟ كلشي مزيان؟ قولي باش نعاونك اليوم!",
        "أهلاً وسهلاً! 👋 نورتي الموقع، شنو طاري اليوم؟",
        "مرحبا بيك! 😁 واجد لأي سؤال، نكتة، ولا بحث في الويب!"
      ]);
    }
    if (/كيف داير|لاباس|كيداير|اخبارك|أخبارك|شخبارك|ça va/i.test(q)) {
      return pickRandom([
        "الحمد لله بخير وعلى خير! 😂 السيرفرات ناشطة والقهوة واجدة، وأنت كيف داير؟",
        "كلشي طوب! 😄 غير كنتسناك تسولني باش نبان ذكي قدامك!",
        "مزيان الحمد لله! وأنت كي غادي مع النهار؟"
      ]);
    }
    if (/شكون نتا|من أنت|عرف بنفسك|سميتك|اسمك/i.test(q)) {
      return pickRandom([
        "أنا صديقك الذكي في هاد الموقع! 🤖 كنجاوبك، كنقلب ليك في الويب، وكنضحك معاك إلى كنتي قانط 😄",
        "أنا الذكاء الاصطناعي ديال هاد الدار! 😂 خفيف الظل وسريع في البحث، جربني!"
      ]);
    }
    if (/نكتة|ضحكني|شي نكتة|ملل|قنط|مقنوط|ضجر/i.test(q)) {
      return getJokeReply(query, lang);
    }
    if (/ههه|haha|hehe|😂|🤣|ضحك/i.test(q)) {
      return pickRandom([
        "ههههه الله يدومها ضحكة! 😂 قولي شنو مازال في بالك؟",
        "😂 الضحك مزيان للصحة! يلاه قولي واش نكملو الهضرة ولا نقلبو على شي معلومة؟"
      ]);
    }
    if (/واعر|ذكي|زوين|ممتاز|شكرا|شكراً|يعطيك الصحة|تبارك الله|bravo/i.test(q)) {
      return pickRandom([
        "الله يحفظك! 😊 راك نتا اللي واعر حيت صاوبتي ولا جربتي هاد الموقع!",
        "العفو أ صاحبي! 😄 أي وقت احتاجيتيني أنا هنا.",
        "تبارك الله عليك حتى نتا! 🙌 قولي شنو الخطوة الجاية؟"
      ]);
    }
    if (/كتفهم الدارجة|كتهضر بالدارجة|المغربية/i.test(q)) {
      return "إيه بالصحة والراحة! 🇲🇦 كنفهم الدارجة والعربية والفرنسية والإنجليزية، هضر معايا كيفما ارتاحيتي 😄";
    }
    if (currentMode === "chat") {
      return pickRandom([
        `سمعتك مزيان على "${query}" 😄 كمل أ صاحبي، شنو رأيك نتا في هاد الشي؟`,
        `إيه بصح! 😂 هاد الهضرة فيها ما يتقال. زيد وضح ليا أكثر!`
      ]);
    }
  }

  if (lang === "fr") {
    if (/^(salut|bonjour|bonsoir|coucou|hello|yo)/i.test(q)) {
      return pickRandom([
        "Salut ! 😄 Comment ça va aujourd'hui ? Qu'est-ce qu'on explore ensemble ?",
        "Coucou ! 👋 Ravi de te voir ici. Tu veux discuter ou chercher une info ?"
      ]);
    }
    if (/ça va|comment vas|tu vas bien/i.test(q)) {
      return pickRandom([
        "Super bien ! 😂 Mes circuits sont en pleine forme, et toi ?",
        "Toujours au top ! 😄 Prêt à répondre à tes questions ou à rigoler un peu."
      ]);
    }
    if (/blague|rigole|ennuie|drôle/i.test(q)) {
      return getJokeReply(query, lang);
    }
    if (/haha|hehe|😂|🤣|mdr|lol/i.test(q)) {
      return "Haha, content que ça te fasse rire ! 😄 On continue ?";
    }
    if (/merci|bravo|génial|super|intelligent/i.test(q)) {
      return "Avec grand plaisir ! 😊 C'est toi le boss ici !";
    }
    if (currentMode === "chat") {
      return pickRandom([
        `J'adore l'idée autour de "${query}" 😄 Raconte-moi ça plus en détail !`,
        `Haha carrément ! 😂 On part là-dessus alors ?`
      ]);
    }
  }

  if (lang === "en") {
    if (/^(hi|hello|hey|yo|sup|good morning|good evening)/i.test(q)) {
      return pickRandom([
        "Hey! 😄 How's your day going? Ask me anything or let's just chat!",
        "Hello there! 👋 Great to see you. What's on your mind?"
      ]);
    }
    if (/how are you|how's it going|what's up/i.test(q)) {
      return pickRandom([
        "Doing great! 😂 Running at 100% caffeine-free energy. How about you?",
        "Living the digital dream! 😄 Ready to help you out or share a laugh."
      ]);
    }
    if (/joke|funny|bored|laugh/i.test(q)) {
      return getJokeReply(query, lang);
    }
    if (/haha|hehe|😂|🤣|lol|lmao/i.test(q)) {
      return "Haha glad you liked that! 😄 What else is on your mind?";
    }
    if (/thanks|thank you|awesome|smart|cool/i.test(q)) {
      return "Anytime! 😊 You're pretty awesome yourself!";
    }
    if (currentMode === "chat") {
      return pickRandom([
        `I hear you on "${query}" 😄 Tell me more — what do you think about it?`,
        `Haha for sure! 😂 Let's keep the convo rolling!`
      ]);
    }
  }

  return null;
}

function updateModeUI(lang) {
  const t = translations[lang] || translations.ar;
  document.getElementById("modeHeading").textContent = t.modeHeading;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) {
      el.textContent = t[key];
    }
  });

  const hints = {
    auto: t.hintAuto,
    joke: t.hintJoke,
    chat: t.hintChat,
    search: t.hintSearch
  };
  modeHint.textContent = hints[currentMode] || t.hintAuto;
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentMode = btn.getAttribute("data-mode") || "auto";
    modeButtons.forEach((b) => b.classList.toggle("active", b === btn));
    updateModeUI(langSelect.value);
  });
});

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistory() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chatHistory));
  } catch {
    // تجاهل
  }
}

function pickBestVoice(lang) {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  const prefix = (lang || "ar").toLowerCase().slice(0, 2);

  return (
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(`${prefix}-`)) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
    null
  );
}

if ("speechSynthesis" in window && typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

function stopSpeech() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  if (activeSpeakBtn) {
    const lang = langSelect.value;
    const t = translations[lang] || translations.ar;
    activeSpeakBtn.textContent = t.listen;
    activeSpeakBtn = null;
  }
}

function speakTextImmediately(text, btn, lang, warningEl = null) {
  if (!("speechSynthesis" in window) || !text) return;

  const t = translations[lang] || translations.ar;
  window.speechSynthesis.cancel();

  const voices = window.speechSynthesis.getVoices() || [];
  const matchedVoice = pickBestVoice(lang);

  if (voices.length > 0 && !matchedVoice) {
    if (warningEl) {
      warningEl.textContent = t.noVoiceWarning;
      warningEl.style.display = "block";
    }
    return;
  }

  if (warningEl) {
    warningEl.style.display = "none";
  }

  const cleanSpeechText = text.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, "").trim();
  if (!cleanSpeechText) return;

  const utterance = new SpeechSynthesisUtterance(cleanSpeechText);
  utterance.lang = t.speechLang || "ar-SA";
  if (matchedVoice) {
    utterance.voice = matchedVoice;
  }
  utterance.rate = 1.02;

  if (btn) {
    btn.textContent = t.stop;
    activeSpeakBtn = btn;
  }

  utterance.onend = () => {
    if (btn) btn.textContent = t.listen;
    if (activeSpeakBtn === btn) {
      activeSpeakBtn = null;
    }
  };

  utterance.onerror = () => {
    if (btn) btn.textContent = t.listen;
    if (activeSpeakBtn === btn) {
      activeSpeakBtn = null;
    }
  };

  window.speechSynthesis.speak(utterance);
}

function toggleSpeech(text, btn, lang, warningEl) {
  if (!("speechSynthesis" in window)) return;

  const isSameButton = activeSpeakBtn === btn;
  stopSpeech();
  if (isSameButton) return;

  speakTextImmediately(text, btn, lang, warningEl);
}

function summarizeText(fullText, query, maxSentences = 3) {
  const clean = fullText.replace(/\s+/g, " ").trim();
  if (!clean) return "";

  const sentences = clean
    .split(/(?<=[.!?؟۔])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15);

  if (sentences.length <= maxSentences) {
    return clean;
  }

  const keywords = query
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.replace(/[^\p{L}\p{N}]/gu, ""))
    .filter((w) => w.length > 2);

  const scored = sentences.map((sentence, index) => {
    const lower = sentence.toLowerCase();
    let score = index === 0 ? 2 : 0;
    for (const kw of keywords) {
      if (lower.includes(kw)) {
        score += 2;
      }
    }
    return { sentence, index, score };
  });

  const top = scored
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, maxSentences)
    .sort((a, b) => a.index - b.index)
    .map((item) => item.sentence);

  return top.join(" ");
}

function renderWelcomeMessage(lang) {
  const t = translations[lang] || translations.ar;
  const msgDiv = document.createElement("div");
  msgDiv.className = "message ai-msg";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.id = "welcomeMsg";
  bubble.textContent = t.welcome;

  msgDiv.appendChild(bubble);
  chatBox.appendChild(msgDiv);
}

function appendMessage(role, text, options = {}) {
  const {
    summary = "",
    sources = [],
    lang = langSelect.value,
    persist = false,
    autoPlay = false
  } = options;
  const t = translations[lang] || translations.ar;

  const msgDiv = document.createElement("div");
  msgDiv.className = `message ${role === "user" ? "user-msg" : "ai-msg"}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";

  const hasSummary = Boolean(summary && summary !== text);
  let showingSummary = hasSummary;
  bubble.textContent = showingSummary ? summary : text;
  msgDiv.appendChild(bubble);

  if (role === "ai" && bubble.textContent.trim()) {
    const actions = document.createElement("div");
    actions.className = "msg-actions";

    const warningEl = document.createElement("div");
    warningEl.style.display = "none";
    warningEl.style.color = "#fbbf24";
    warningEl.style.fontSize = "0.8rem";
    warningEl.style.marginTop = "6px";

    const speakBtn = document.createElement("button");
    speakBtn.type = "button";
    speakBtn.className = "action-btn";
    speakBtn.textContent = t.listen;
    speakBtn.addEventListener("click", () => {
      toggleSpeech(bubble.textContent, speakBtn, lang, warningEl);
    });
    actions.appendChild(speakBtn);

    if (hasSummary) {
      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "action-btn";
      toggleBtn.textContent = t.showFull;
      toggleBtn.addEventListener("click", () => {
        showingSummary = !showingSummary;
        bubble.textContent = showingSummary ? summary : text;
        toggleBtn.textContent = showingSummary ? t.showFull : t.showSummary;
      });
      actions.appendChild(toggleBtn);
    }

    msgDiv.appendChild(actions);
    msgDiv.appendChild(warningEl);

    if (autoPlay) {
      speakTextImmediately(bubble.textContent, speakBtn, lang, warningEl);
    }
  }

  if (sources.length > 0) {
    const srcBox = document.createElement("div");
    srcBox.className = "sources-box";

    const titleEl = document.createElement("strong");
    titleEl.textContent = t.sourcesTitle;
    srcBox.appendChild(titleEl);

    sources.forEach((src) => {
      const link = document.createElement("a");
      link.href = src.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `• ${src.title}`;
      srcBox.appendChild(document.createElement("br"));
      srcBox.appendChild(link);
    });

    msgDiv.appendChild(srcBox);
  }

  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;

  if (persist) {
    chatHistory.push({ role, text, summary, sources, lang });
    saveHistory();
  }

  return bubble;
}

function renderHistory() {
  chatBox.innerHTML = "";
  if (chatHistory.length === 0) {
    renderWelcomeMessage(langSelect.value);
    return;
  }

  chatHistory.forEach((item) => {
    appendMessage(item.role, item.text, {
      summary: item.summary,
      sources: item.sources,
      lang: item.lang || langSelect.value,
      persist: false,
      autoPlay: false
    });
  });
}

function applyLanguage(lang) {
  stopSpeech();
  const t = translations[lang] || translations.ar;
  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;

  document.getElementById("appTitle").textContent = t.title;
  document.getElementById("appSubtitle").textContent = t.subtitle;
  document.getElementById("langLabel").textContent = t.langLabel;
  clearBtn.textContent = t.clearChat;
  userInput.placeholder = t.placeholder;
  sendBtn.textContent = t.send;
  updateModeUI(lang);

  const welcomeEl = document.getElementById("welcomeMsg");
  if (welcomeEl) {
    welcomeEl.textContent = t.welcome;
  }
}

langSelect.addEventListener("change", () => {
  applyLanguage(langSelect.value);
});

clearBtn.addEventListener("click", () => {
  stopSpeech();
  chatHistory = [];
  saveHistory();
  renderHistory();
});

async function fetchFromWikipedia(query, lang) {
  const endpoint = `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&format=json&origin=*`;
  const res = await fetch(endpoint);
  if (!res.ok) return null;
  const data = await res.json();
  const topHit = data?.query?.search?.[0];
  if (!topHit) return null;

  const summaryUrl = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topHit.title)}`;
  const sumRes = await fetch(summaryUrl);
  if (!sumRes.ok) return null;
  const sumData = await sumRes.json();

  return {
    summary: sumData.extract || "",
    source: {
      title: `Wikipedia (${lang.toUpperCase()}): ${sumData.title || topHit.title}`,
      url: sumData.content_urls?.desktop?.page || `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(topHit.title)}`
    }
  };
}

async function fetchRecentNews(query, lang) {
  try {
    const hl = lang === "ar" ? "ar" : lang === "fr" ? "fr" : "en";
    const gl = lang === "ar" ? "MA" : lang === "fr" ? "FR" : "US";
    const ceid = `${gl}:${hl}`;
    const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=${hl}&gl=${gl}&ceid=${ceid}`;
    const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;

    const res = await fetch(apiUrl);
    if (!res.ok) return null;
    const data = await res.json();
    const items = (data.items || []).slice(0, 2);
    if (items.length === 0) return null;

    const newsText = items
      .map((item) => {
        const date = item.pubDate ? ` (${item.pubDate.split(" ")[0]})` : "";
        return `${item.title}${date}`;
      })
      .join(" — ");

    return {
      summary: newsText,
      sources: items.map((item) => ({
        title: `News: ${item.title}`,
        url: item.link
      }))
    };
  } catch {
    return null;
  }
}

async function generateSmartResponse(query, lang) {
  const t = translations[lang] || translations.ar;

  if (currentMode === "joke") {
    const joke = getJokeReply(query, lang);
    return { text: joke, summary: joke, sources: [] };
  }

  if (currentMode === "chat") {
    const chatReply = getCasualReply(query, lang) || getJokeReply(query, lang);
    return { text: chatReply, summary: chatReply, sources: [] };
  }

  if (currentMode === "auto") {
    const casual = getCasualReply(query, lang);
    if (casual) {
      return { text: casual, summary: casual, sources: [] };
    }
  }

  const currentYear = new Date().getFullYear();
  if (/كم السنة|في أي سنة|السنة الحالية|إنا عام|شحال في التاريخ|what year|quelle année/i.test(query)) {
    const nowText = {
      ar: `حنا دابا في عام ${currentYear}! 🗓️ الوقت كيطير ياك؟ 😄`,
      fr: `On est en ${currentYear} ! 🗓️ Le temps passe vite, non ? 😄`,
      en: `We're currently in ${currentYear}! 🗓️ Time flies, doesn't it? 😄`
    }[lang];
    return { text: nowText, summary: nowText, sources: [] };
  }

  const [wikiLocal, wikiEn, newsResult] = await Promise.all([
    fetchFromWikipedia(query, lang),
    lang !== "en" ? fetchFromWikipedia(query, "en") : Promise.resolve(null),
    fetchRecentNews(query, lang)
  ]);

  const pieces = [];
  const sources = [];

  if (newsResult && newsResult.summary) {
    pieces.push(newsResult.summary);
    sources.push(...newsResult.sources);
  }

  if (wikiLocal && wikiLocal.summary) {
    pieces.push(wikiLocal.summary);
    sources.push(wikiLocal.source);
  } else if (wikiEn && wikiEn.summary) {
    pieces.push(wikiEn.summary);
    sources.push(wikiEn.source);
  }

  if (pieces.length === 0) {
    return { text: t.noResults, summary: "", sources: [] };
  }

  const intro = {
    ar: "ها شنو لقيت ليك على هاد الموضوع:\n",
    fr: "Voici ce que j'ai trouvé pour toi :\n",
    en: "Here's what I found for you:\n"
  }[lang];

  const combined = intro + pieces.join("\n\n");
  const summary = intro + summarizeText(pieces.join(" "), query, 3);
  return { text: combined, summary, sources };
}

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = userInput.value.trim();
  if (!query) return;

  const lang = langSelect.value;
  const t = translations[lang] || translations.ar;

  appendMessage("user", query, { lang, persist: true });
  userInput.value = "";
  sendBtn.disabled = true;

  const loadingBubble = appendMessage("ai", t.searching, { lang, persist: false });

  try {
    const result = await generateSmartResponse(query, lang);
    loadingBubble.parentElement.remove();
    appendMessage("ai", result.text, {
      summary: result.summary,
      sources: result.sources,
      lang,
      persist: true,
      autoPlay: true
    });
  } catch {
    loadingBubble.textContent = t.errorMsg;
  } finally {
    sendBtn.disabled = false;
    userInput.focus();
  }
});

chatHistory = loadHistory();
applyLanguage(langSelect.value);
renderHistory();