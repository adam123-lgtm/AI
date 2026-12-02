const translations = {
  ar: {
    dir: "rtl",
    title: "المساعد الذكي للبحث في الويب",
    subtitle: "اكتب سؤالك وسيجمع لك معلومات من مصادر الويب ويعرضها",
    langLabel: "اللغة:",
    placeholder: "اكتب سؤالك أو الموضوع هنا...",
    send: "إرسال",
    welcome: "مرحباً! اكتب أي موضوع أو سؤال وسأبحث لك عن معلومات من مصادر مفتوحة على الويب.",
    searching: "جاري البحث واستخراج المعلومات من الويب...",
    noResults: "لم أعثر على نتائج كافية لهذا الاستعلام. جرّب صياغة السؤال بكلمات أوضح.",
    sourcesTitle: "المصادر المستخرجة:",
    errorMsg: "حدث خطأ أثناء جلب المعلومات من الويب."
  },
  fr: {
    dir: "ltr",
    title: "Assistant IA de Recherche Web",
    subtitle: "Écrivez votre question pour extraire des informations depuis des sources web ouvertes",
    langLabel: "Langue :",
    placeholder: "Écrivez votre question ou sujet ici...",
    send: "Envoyer",
    welcome: "Bonjour ! Écrivez un sujet ou une question et je rechercherai des informations sur le web.",
    searching: "Recherche et extraction d'informations sur le web...",
    noResults: "Aucun résultat suffisant trouvé. Essayez avec des mots-clés plus précis.",
    sourcesTitle: "Sources extraites :",
    errorMsg: "Une erreur est survenue lors de la récupération des informations."
  },
  en: {
    dir: "ltr",
    title: "Smart Web Research Assistant",
    subtitle: "Type your question to gather and display information from open web sources",
    langLabel: "Language:",
    placeholder: "Type your question or topic here...",
    send: "Send",
    welcome: "Hello! Type any topic or question and I will fetch information from open web sources.",
    searching: "Searching and extracting information from the web...",
    noResults: "Not enough results found for this query. Try clearer keywords.",
    sourcesTitle: "Extracted sources:",
    errorMsg: "An error occurred while fetching information from the web."
  }
};

const langSelect = document.getElementById("langSelect");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatBox = document.getElementById("chatBox");

function applyLanguage(lang) {
  const t = translations[lang] || translations.ar;
  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;

  document.getElementById("appTitle").textContent = t.title;
  document.getElementById("appSubtitle").textContent = t.subtitle;
  document.getElementById("langLabel").textContent = t.langLabel;
  userInput.placeholder = t.placeholder;
  sendBtn.textContent = t.send;
}

langSelect.addEventListener("change", () => {
  applyLanguage(langSelect.value);
});

function appendMessage(role, text, sources = []) {
  const msgDiv = document.createElement("div");
  msgDiv.className = `message ${role === "user" ? "user-msg" : "ai-msg"}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  msgDiv.appendChild(bubble);

  if (sources.length > 0) {
    const lang = langSelect.value;
    const t = translations[lang] || translations.ar;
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
  return bubble;
}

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

async function fetchFromDuckDuckGo(query) {
  const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json();

  if (data.AbstractText) {
    return {
      summary: data.AbstractText,
      source: {
        title: `DuckDuckGo: ${data.Heading || query}`,
        url: data.AbstractURL || `https://duckduckgo.com/?q=${encodeURIComponent(query)}`
      }
    };
  }
  return null;
}

async function generateSmartResponse(query, lang) {
  const t = translations[lang] || translations.ar;
  const wikiResult = await fetchFromWikipedia(query, lang);
  const ddgResult = await fetchFromDuckDuckGo(query);

  const pieces = [];
  const sources = [];

  if (wikiResult && wikiResult.summary) {
    pieces.push(wikiResult.summary);
    sources.push(wikiResult.source);
  }

  if (ddgResult && ddgResult.summary && ddgResult.summary !== wikiResult?.summary) {
    pieces.push(ddgResult.summary);
    sources.push(ddgResult.source);
  }

  if (pieces.length === 0) {
    return { text: t.noResults, sources: [] };
  }

  const combined = pieces.join("\n\n");
  return { text: combined, sources };
}

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = userInput.value.trim();
  if (!query) return;

  const lang = langSelect.value;
  const t = translations[lang] || translations.ar;

  appendMessage("user", query);
  userInput.value = "";
  sendBtn.disabled = true;

  const loadingBubble = appendMessage("ai", t.searching);

  try {
    const result = await generateSmartResponse(query, lang);
    loadingBubble.parentElement.remove();
    appendMessage("ai", result.text, result.sources);
  } catch {
    loadingBubble.textContent = t.errorMsg;
  } finally {
    sendBtn.disabled = false;
    userInput.focus();
  }
});

applyLanguage(langSelect.value);