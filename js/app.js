import { getAyahExplanation, getAudioUrl, getLocalFatiha, getSurah, getSurahs, searchQuran } from "../services/quran.js";
import { createRecitationPlayer, createSpeechRecognition, speakText } from "../services/speech.js";
import { createUiSounds } from "../services/ui-sounds.js";

const translations = {
  ar: {
    soundOn: "إيقاف أصوات الواجهة", soundOff: "تشغيل أصوات الواجهة",
    skip: "تجاوز إلى المحتوى", searchLabel: "ابحث في القرآن", searchPlaceholder: "ابحث عن سورة أو آية...",
    continue: "متابعة القراءة", eyebrow: "مساحة للسكينة والتدبر",
    heroTitle: "آيات — رحلة هادئة وتفاعلية مع القرآن الكريم",
    heroDescription: "استمع، اقرأ، وتأمل المعاني بتصميم مريح وحركة ناعمة.",
    startReading: "ابدأ بسورة الفاتحة", lastAyah: "متابعة آخر آية",
    heroNote: "اقرأ على مهل، فلكل آية مساحة للتأمل.", dailyAyah: "آية وتأمل",
    dailyPrompt: "لحظة مع القرآن", explanation: "تفسير", anotherAyah: "آية أخرى",
    readingNow: "مساحة القراءة", playSurah: "استمع للسورة", speed: "السرعة",
    journey: "رحلتك مع القرآن", surahsTitle: "اختر سورة لتبدأ", loading: "جارٍ تحميل السور...",
    closing: "اللهم اجعل القرآن ربيع قلوبنا ونور صدورنا.", home: "الرئيسية",
    disclaimer: "النصوص القرآنية من مصدر موثوق. الشروح الموجزة للتعريف والتدبر، ولا تغني عن كتب التفسير المعتمدة.",
    reflection: "تأمل في الآية", meccan: "مكية", medinan: "مدنية", ayah: "آية",
    verses: "آيات", copied: "نُسخت الآية.", shared: "تمت مشاركة الآية.", share: "مشاركة الآية",
    linkCopied: "نُسخ رابط الآية.", listenAyah: "استماع", closeExplanation: "إغلاق الشرح",
    bookmarkAdded: "أُضيفت الآية إلى المفضلة.",
    bookmarkRemoved: "أُزيلت الآية من المفضلة.", searchNoResults: "لا توجد نتائج مطابقة.",
    searchFailed: "تعذّر البحث الآن. تحقق من اتصالك بالإنترنت.",
    loadFailed: "تعذّر تحميل هذه السورة. تحقق من اتصالك بالإنترنت وحاول مجدداً.",
    fallbackNotice: "الاتصال بالخدمة غير متاح؛ تظهر الفاتحة من النسخة المحلية.",
    tafsirFailed: "تعذّر تحميل التفسير لهذه الآية.", audioFailed: "تعذّر تشغيل التلاوة. تحقق من الاتصال وحاول مجدداً.",
    audioLoading: "جارٍ تحميل التلاوة...", audioPlaying: "التلاوة تعمل", audioPaused: "التلاوة متوقفة مؤقتاً",
    audioFinished: "اكتملت التلاوة.", voiceError: "تعذّر استخدام البحث الصوتي. تحقق من إذن الميكروفون واتصال HTTPS.",
    surahLabel: "سورة", ayahLabel: "الآية", copy: "نسخ الآية", bookmark: "إضافة للمفضلة",
    playAyah: "استمع للآية", speakExplanation: "استمع إلى الشرح", searchResultAyah: "آية من",
    sourceApi: "التفسير الميسر · مجمع الملك فهد",
    sourceReflection: "تأمل موجز للتعريف، وليس بديلاً عن التفسير المعتمد.",
    backToHome: "الرئيسية", fatihaDescription: "الفاتحة أم الكتاب، تفتتح بحمد الله والثناء عليه، وتتضمن إفراده بالعبادة والاستعانة وسؤال الهداية إلى الصراط المستقيم."
  },
  en: {
    soundOn: "Turn interface sounds off", soundOff: "Turn interface sounds on",
    skip: "Skip to content", searchLabel: "Search the Quran", searchPlaceholder: "Search for a surah or ayah...",
    continue: "Continue reading", eyebrow: "A space for calm reflection",
    heroTitle: "Ayaat — a calm, interactive journey through the Holy Quran",
    heroDescription: "Listen, read, and reflect in a comfortable design with gentle motion.",
    startReading: "Begin with Al-Fatiha", lastAyah: "Continue your reading",
    heroNote: "Read at your own pace; every ayah has room for reflection.", dailyAyah: "Ayah & reflection",
    dailyPrompt: "A moment with the Quran", explanation: "Tafsir", anotherAyah: "Another ayah",
    readingNow: "Reading space", playSurah: "Listen to surah", speed: "Speed",
    journey: "Your Quran journey", surahsTitle: "Choose a surah to begin", loading: "Loading surahs...",
    closing: "O Allah, make the Quran the spring of our hearts and the light of our chests.", home: "Home",
    disclaimer: "Quran text is from a trusted source. Brief reflections are for orientation and contemplation, not a substitute for recognized tafsir.",
    reflection: "Reflect on this ayah", meccan: "Meccan", medinan: "Medinan", ayah: "ayah",
    verses: "ayahs", copied: "Ayah copied.", shared: "Ayah shared.", share: "Share ayah",
    linkCopied: "Ayah link copied.", listenAyah: "Listen", closeExplanation: "Close explanation",
    bookmarkAdded: "Ayah added to favorites.",
    bookmarkRemoved: "Ayah removed from favorites.", searchNoResults: "No matching results.",
    searchFailed: "Search is unavailable. Check your internet connection.",
    loadFailed: "Could not load this surah. Check your internet connection and try again.",
    fallbackNotice: "The service is unavailable; Al-Fatiha is shown from the local copy.",
    tafsirFailed: "Could not load the explanation for this ayah.", audioFailed: "Could not play recitation. Check your connection and try again.",
    audioLoading: "Loading recitation...", audioPlaying: "Recitation playing", audioPaused: "Recitation paused",
    audioFinished: "Recitation finished.", voiceError: "Voice search failed. Check microphone permission and HTTPS connection.",
    surahLabel: "Surah", ayahLabel: "Ayah", copy: "Copy ayah", bookmark: "Add to favorites",
    playAyah: "Listen to ayah", speakExplanation: "Listen to explanation", searchResultAyah: "Ayah from",
    sourceApi: "Tafsir al-Muyassar · King Fahd Complex",
    sourceReflection: "Brief introductory reflection, not a substitute for recognized tafsir.",
    backToHome: "Home", fatihaDescription: "Al-Fatiha opens the Quran with praise of Allah, worship, seeking help, and a prayer for guidance."
  }
};

const el = {
  searchForm: document.querySelector("#search-form"), searchInput: document.querySelector("#search-input"),
  searchResults: document.querySelector("#search-results"), voiceSearch: document.querySelector("#voice-search"),
  langToggle: document.querySelector("#language-toggle"), themeToggle: document.querySelector("#theme-toggle"),
  soundToggle: document.querySelector("#sound-toggle"),
  continueReading: document.querySelector("#continue-reading"), heroContinue: document.querySelector("#hero-continue"),
  startReading: document.querySelector("#start-reading"), reflectionVerse: document.querySelector("#reflection-verse"),
  reflectionReference: document.querySelector("#reflection-reference"), reflectionPlay: document.querySelector("#reflection-play"),
  reflectionTafsir: document.querySelector("#reflection-tafsir"), anotherAyah: document.querySelector("#another-ayah"),
  reader: document.querySelector("#reader"), readerTitle: document.querySelector("#reader-title"),
  surahDescription: document.querySelector("#surah-description"), verses: document.querySelector("#verses"),
  playSurah: document.querySelector("#play-surah"), playbackSpeed: document.querySelector("#playback-speed"),
  audioStatus: document.querySelector("#audio-status"), surahGrid: document.querySelector("#surah-grid"),
  surahCount: document.querySelector("#surah-count"), explanationPanel: document.querySelector("#explanation-panel"),
  dialogTitle: document.querySelector("#dialog-title"), dialogVerse: document.querySelector("#dialog-verse"),
  dialogText: document.querySelector("#dialog-text"), dialogSource: document.querySelector("#dialog-source"),
  speakExplanation: document.querySelector("#speak-explanation"), closeExplanation: document.querySelector("#close-explanation"),
  ayahActions: document.querySelector("#ayah-actions"), actionListen: document.querySelector("#action-listen"),
  actionTafsir: document.querySelector("#action-tafsir"), actionShare: document.querySelector("#action-share"),
  actionBookmark: document.querySelector("#action-bookmark"), actionCopy: document.querySelector("#action-copy"),
  toast: document.querySelector("#toast")
};

const STORAGE = { language: "ayaat-language", theme: "ayaat-theme", sounds: "ayaat-ui-sounds", progress: "ayaat-progress", bookmarks: "ayaat-bookmarks" };
let language = readStorage(STORAGE.language, "ar") === "en" ? "en" : "ar";
let surahs = [];
let currentSurah = null;
let currentAyah = null;
let selectedVerse = null;
let suppressAyahHover = false;
let uiSounds;
let toastTimer;
let searchTimer;
let toolbarHideTimer;
let searchRequest = 0;
let audioQueue = [];
let audioQueueIndex = 0;
let audioPlaying = false;

const player = createRecitationPlayer({
  onEnded: () => {
    audioQueueIndex += 1;
    if (audioQueueIndex < audioQueue.length) playQueueItem();
    else {
      audioPlaying = false;
      updateAudioControls();
      el.audioStatus.textContent = t("audioFinished");
    }
  },
  onError: () => {
    audioPlaying = false;
    updateAudioControls();
    el.audioStatus.textContent = t("audioFailed");
    showToast(t("audioFailed"), "error");
  },
  onPlay: () => {
    audioPlaying = true;
    updateAudioControls();
    el.audioStatus.textContent = t("audioPlaying");
  },
  onPause: () => {
    audioPlaying = false;
    updateAudioControls();
    if (el.audioStatus.textContent !== t("audioFinished")) el.audioStatus.textContent = t("audioPaused");
  }
});

function readStorage(key, fallback) {
  try { return localStorage.getItem(key) || fallback; }
  catch { return fallback; }
}

function writeStorage(key, value) {
  try { localStorage.setItem(key, value); return true; }
  catch {
    showToast(language === "ar" ? "تعذّر حفظ الإعدادات في هذا المتصفح." : "Could not save your settings in this browser.", "error");
    return false;
  }
}

function t(key) { return translations[language][key] || translations.ar[key] || key; }

function getArabicSurahName(name) {
  return name.replace(/^سورة\s*/u, "").replace(/^سُورَةُ\s*/u, "");
}

function updateSoundToggle() {
  if (!el.soundToggle || !uiSounds) return;
  const enabled = uiSounds.enabled;
  el.soundToggle.setAttribute("aria-pressed", String(enabled));
  el.soundToggle.setAttribute("aria-label", t(enabled ? "soundOn" : "soundOff"));
  el.soundToggle.title = t(enabled ? "soundOn" : "soundOff");
}

function updatePageMetadata(surah = null) {
  const pageTitle = surah
    ? (language === "ar"
      ? `سورة ${getArabicSurahName(surah.name)} مكتوبة كاملة مع الاستماع والتفسير | آيات`
      : `Surah ${surah.englishName} (${surah.name}) — Read, Listen & Reflect | Ayaat`)
    : (language === "ar"
      ? "آيات — رحلة هادئة مع القرآن الكريم | Ayaat"
      : "Ayaat — A calm, interactive journey through the Quran");
  const description = surah
    ? (language === "ar"
      ? `اقرأ سورة ${getArabicSurahName(surah.name)} كاملة مع التشكيل، واستمع إلى تلاوتها، وابحث عن معاني آياتها. عدد آياتها ${surah.numberOfAyahs}.`
      : `Read Surah ${surah.englishName} (${surah.name}) in full, listen to its recitation, and explore its ${surah.numberOfAyahs} ayahs.`)
    : (language === "ar"
      ? "آيات منصة مجانية لقراءة القرآن الكريم والاستماع إليه والبحث في سوره وآياته، مع تفسير ميسر وحفظ موضع القراءة."
      : "Read and listen to the Holy Quran, search surahs and ayahs, explore concise explanations, and save your reading progress.");

  document.title = pageTitle;
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[property="og:title"]').content = pageTitle;
  document.querySelector('meta[property="og:description"]').content = description;
  document.querySelector('meta[name="twitter:title"]').content = pageTitle;
  document.querySelector('meta[name="twitter:description"]').content = description;
  document.querySelector('meta[name="keywords"]').content = surah
    ? `${surah.name}, ${surah.englishName}, القرآن الكريم, قراءة القرآن, تفسير القرآن, تلاوة`
    : (language === "ar"
      ? "آيات, القرآن الكريم, قراءة القرآن, استماع القرآن, تفسير القرآن, البحث في القرآن, سورة الفاتحة, تدبر"
      : "Ayaat, Quran, Holy Quran, read Quran online, Quran recitation, Quran tafsir, Quran search, Al-Fatiha");
  document.querySelector('meta[property="og:locale"]').content = language === "ar" ? "ar_AR" : "en_US";
  document.querySelector('meta[property="og:image:alt"]').content = language === "ar"
    ? "واجهة آيات لقراءة القرآن الكريم"
    : "Ayaat Quran reading website";
  document.querySelector('meta[name="twitter:image:alt"]').content = language === "ar"
    ? "واجهة آيات لقراءة القرآن الكريم"
    : "Ayaat Quran reading website";

  const canonical = document.querySelector('link[rel="canonical"]');
  const canonicalUrl = new URL(canonical.href);
  canonicalUrl.search = "";
  canonicalUrl.hash = "";
  const routeSurah = Number(new URLSearchParams(window.location.search).get("surah"));
  if (Number.isInteger(routeSurah) && routeSurah >= 1 && routeSurah <= 114) {
    canonicalUrl.searchParams.set("surah", String(routeSurah));
  }
  canonical.href = canonicalUrl.href;
  document.querySelector('meta[property="og:url"]').content = canonicalUrl.href;

  const schema = document.querySelector("#site-schema");
  if (schema) {
    const data = JSON.parse(schema.textContent);
    data["@graph"].forEach((item) => {
      const isWebsite = item["@type"] === "WebSite";
      const pageUrl = isWebsite ? new URL(canonical.href) : canonicalUrl;
      if (isWebsite) {
        pageUrl.search = "";
        pageUrl.hash = "";
      }
      item["@id"] = `${pageUrl.href}#${isWebsite ? "website" : "application"}`;
      item.url = pageUrl.href;
      item.description = description;
    });
    schema.textContent = JSON.stringify(data);
  }
}

function setupInterfaceSounds() {
  uiSounds = createUiSounds(readStorage(STORAGE.sounds, "on") !== "off");
  updateSoundToggle();
  el.soundToggle.addEventListener("click", () => {
    const enabled = !uiSounds.enabled;
    uiSounds.setEnabled(enabled);
    writeStorage(STORAGE.sounds, enabled ? "on" : "off");
    updateSoundToggle();
    if (enabled) uiSounds.play("toggle");
  });
  document.addEventListener("click", (event) => {
    const control = event.target.closest?.("button, a");
    if (!control || control.disabled || control.id === "sound-toggle") return;
    if (["play-surah", "reflection-play", "action-listen", "speak-explanation", "voice-search", "action-share", "action-copy", "action-bookmark"].includes(control.id)) return;
    uiSounds.play(control.dataset.uiSound || (control.matches(".surah-card") || control.id === "another-ayah" ? "navigation" : "tap"));
  });
}

function showToast(message, sound = null) {
  if (sound) uiSounds?.play(sound);
  el.toast.textContent = message;
  el.toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.toast.classList.remove("is-visible"), 2600);
}

function normalizeText(text) {
  return String(text || "").toLowerCase().normalize("NFD")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").trim();
}

function displayNumber(number) {
  return language === "en" ? String(number) : String(number).replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)]);
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  hideAyahActions();
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  el.langToggle.textContent = language === "ar" ? "EN" : "AR";
  el.langToggle.setAttribute("aria-label", language === "ar" ? "Switch to English" : "التبديل إلى العربية");
  el.themeToggle.setAttribute("aria-label", language === "ar" ? "تفعيل الوضع الليلي" : "Toggle dark mode");
  el.themeToggle.title = language === "ar" ? "الوضع الليلي" : "Dark mode";
  el.voiceSearch.setAttribute("aria-label", language === "ar" ? "بحث صوتي" : "Voice search");
  el.voiceSearch.title = language === "ar" ? "بحث صوتي" : "Voice search";
  el.actionListen.setAttribute("aria-label", t("playAyah"));
  el.actionListen.title = t("playAyah");
  el.actionTafsir.setAttribute("aria-label", t("explanation"));
  el.actionTafsir.title = t("explanation");
  el.actionShare.setAttribute("aria-label", t("share"));
  el.actionShare.title = t("share");
  el.actionBookmark.setAttribute("aria-label", t("bookmark"));
  el.actionBookmark.title = t("bookmark");
  el.actionCopy.setAttribute("aria-label", t("copy"));
  el.actionCopy.title = t("copy");
  el.ayahActions.setAttribute("aria-label", language === "ar" ? "خيارات الآية" : "Ayah options");
  el.closeExplanation.setAttribute("aria-label", t("closeExplanation"));
  updateSoundToggle();
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = translations[language][node.dataset.i18n];
    if (value) node.textContent = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  el.reflectionTafsir.textContent = t("explanation");
  el.anotherAyah.textContent = t("anotherAyah");
  el.startReading.querySelector("span").textContent = t("startReading");
  if (currentSurah) renderSurah(currentSurah, false);
  renderSurahs();
  renderReflection();
  updatePageMetadata(currentSurah);
  if (el.searchInput.value.trim()) updateSearchResults(el.searchInput.value.trim());
  writeStorage(STORAGE.language, language);
}

function renderReflection() {
  getLocalFatiha().then((data) => {
    const selected = data.ayahs.find((ayah) => ayah.numberInSurah === currentAyah?.numberInSurah) || data.ayahs[0];
    currentAyah = { ...selected, surahNumber: 1, surahName: language === "ar" ? data.name : data.englishName };
    el.reflectionVerse.textContent = `${selected.text} ۝${displayNumber(selected.numberInSurah)}`;
    el.reflectionReference.textContent = `${language === "ar" ? data.name : data.englishName} · ${t("ayahLabel")} ${displayNumber(selected.numberInSurah)}`;
  }).catch((error) => {
    console.error("Could not load local reflection ayahs:", error);
    el.reflectionVerse.textContent = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
  });
}

function renderSurahs() {
  el.surahGrid.replaceChildren();
  el.surahCount.textContent = surahs.length ? `${displayNumber(surahs.length)} ${language === "ar" ? "سورة" : "surahs"}` : "";
  if (!surahs.length) {
    const message = document.createElement("p");
    message.className = "empty-state";
    message.textContent = t("loadFailed");
    el.surahGrid.append(message);
    return;
  }
  surahs.forEach((surah) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "surah-card";
    card.dataset.uiSound = "navigation";
    card.setAttribute("aria-label", `${t("surahLabel")} ${surah.number}: ${language === "ar" ? surah.name : surah.englishName}`);
    const title = document.createElement("h3");
    title.textContent = language === "ar" ? surah.name : surah.englishName;
    const translation = document.createElement("p");
    translation.textContent = language === "ar" ? surah.englishName : surah.englishNameTranslation;
    const meta = document.createElement("div");
    meta.className = "surah-meta";
    const number = document.createElement("span");
    number.className = "surah-number";
    number.textContent = `#${displayNumber(surah.number)}`;
    const details = document.createElement("span");
    details.className = "surah-type";
    details.textContent = `${displayNumber(surah.numberOfAyahs)} ${t("ayah")}`;
    meta.append(number, details);
    card.append(title, translation, meta);
    card.addEventListener("click", () => openSurah(surah.number));
    el.surahGrid.append(card);
  });
}

function renderSurah(surah, scrollToReader = true) {
  hideAyahActions();
  currentSurah = surah;
  updatePageMetadata(surah);
  el.readerTitle.textContent = language === "ar"
    ? `سورة ${getArabicSurahName(surah.name)} · ${displayNumber(surah.number)}`
    : `${surah.englishName} · ${t("surahLabel")} ${displayNumber(surah.number)}`;
  el.surahDescription.textContent = surah.number === 1
    ? t("fatihaDescription")
    : `${language === "ar" ? "سورة" : "Surah"} ${language === "ar" ? getArabicSurahName(surah.name) : surah.englishName} — ${displayNumber(surah.numberOfAyahs)} ${t("ayah")}, ${surah.revelationType === "Medinan" ? t("medinan") : t("meccan")}.`;
  el.reader.hidden = false;
  el.verses.replaceChildren();
  const surahText = document.createElement("p");
  surahText.className = "surah-text quran-text";
  surahText.lang = "ar";
  surahText.dir = "rtl";
  const shared = getSharedAyah();
  surah.ayahs.forEach((ayah) => {
    const unit = document.createElement("span");
    unit.className = "ayah-inline";
    unit.id = `ayah-${surah.number}-${ayah.numberInSurah}`;
    unit.dataset.surah = String(surah.number);
    unit.dataset.ayah = String(ayah.numberInSurah);
    if (shared?.surah === surah.number && shared.ayah === ayah.numberInSurah) unit.classList.add("is-shared");
    const verse = document.createElement("button");
    verse.type = "button";
    verse.className = "ayah-text";
    verse.setAttribute("aria-label", `${t("reflection")} ${t("ayahLabel")} ${displayNumber(ayah.numberInSurah)}`);
    verse.append(document.createTextNode(`${ayah.text} `));
    const marker = document.createElement("span");
    marker.className = "ayah-number";
    marker.setAttribute("aria-hidden", "true");
    marker.textContent = `۝${displayNumber(ayah.numberInSurah)}`;
    verse.append(marker);
    unit.append(verse, document.createTextNode(" "));
    surahText.append(unit);
  });
  el.verses.append(surahText);
  if (scrollToReader) el.reader.scrollIntoView({ behavior: "smooth", block: "start" });
}

function ayahContextFrom(target) {
  const unit = target.closest(".ayah-inline");
  if (!unit || !currentSurah || Number(unit.dataset.surah) !== currentSurah.number) return null;
  const ayah = currentSurah.ayahs.find((item) => item.numberInSurah === Number(unit.dataset.ayah));
  return ayah ? { surah: currentSurah, ayah, unit } : null;
}

function showAyahActions(context) {
  if (!context) return;
  window.clearTimeout(toolbarHideTimer);
  if (selectedVerse?.unit !== context.unit) selectedVerse?.unit.classList.remove("is-focused");
  selectedVerse = context;
  context.unit.classList.add("is-focused");
  document.body.classList.add("ayah-spotlight");
  el.actionBookmark.classList.toggle("is-bookmarked", isBookmarked(context.surah.number, context.ayah.numberInSurah));
  el.ayahActions.hidden = false;

  positionAyahActions();
}

function positionAyahActions() {
  if (!selectedVerse || el.ayahActions.hidden) return;
  const anchor = selectedVerse.unit.querySelector(".ayah-text").getBoundingClientRect();
  if (anchor.bottom < 0 || anchor.top > window.innerHeight) {
    hideAyahActions();
    return;
  }
  document.body.style.setProperty("--spotlight-x", `${anchor.left + anchor.width / 2}px`);
  document.body.style.setProperty("--spotlight-y", `${anchor.top + anchor.height / 2}px`);
  document.body.style.setProperty("--spotlight-rx", `${Math.max(110, anchor.width / 2 + 26)}px`);
  document.body.style.setProperty("--spotlight-ry", `${Math.max(48, anchor.height / 2 + 18)}px`);
  const menu = el.ayahActions.getBoundingClientRect();
  const left = Math.max(8, Math.min(anchor.left + anchor.width / 2 - menu.width / 2, document.documentElement.clientWidth - menu.width - 8));
  const top = anchor.top - menu.height - 10 >= 8 ? anchor.top - menu.height - 10 : anchor.bottom + 10;
  el.ayahActions.style.left = `${left}px`;
  el.ayahActions.style.top = `${Math.min(top, window.innerHeight - menu.height - 8)}px`;
}

function hideAyahActions() {
  window.clearTimeout(toolbarHideTimer);
  selectedVerse?.unit.classList.remove("is-focused");
  selectedVerse = null;
  document.body.classList.remove("ayah-spotlight");
  document.body.style.removeProperty("--spotlight-x");
  document.body.style.removeProperty("--spotlight-y");
  document.body.style.removeProperty("--spotlight-rx");
  document.body.style.removeProperty("--spotlight-ry");
  el.ayahActions.hidden = true;
}

function dismissAyahActions() {
  suppressAyahHover = true;
  hideAyahActions();
}

function scheduleHideAyahActions() {
  window.clearTimeout(toolbarHideTimer);
  toolbarHideTimer = window.setTimeout(hideAyahActions, 180);
}

async function openSurah(number, ayahNumber, options = {}) {
  hideAyahActions();
  if (!options.fromShare) el.explanationPanel.hidden = true;
  if (!options.fromShare) {
    const url = new URL(window.location.href);
    url.searchParams.delete("surah");
    url.searchParams.delete("ayah");
    window.history.replaceState(null, "", url);
  }
  const known = surahs.find((surah) => surah.number === Number(number));
  el.reader.hidden = false;
  el.readerTitle.textContent = known ? (language === "ar" ? known.name : known.englishName) : `${t("surahLabel")} ${number}`;
  el.surahDescription.textContent = "";
  el.verses.replaceChildren();
  const loading = document.createElement("p");
  loading.className = "loading-state";
  loading.textContent = t("loading");
  el.verses.append(loading);
  el.reader.scrollIntoView({ behavior: "smooth", block: "start" });
  try {
    const surah = await getSurah(Number(number));
    renderSurah(surah, false);
    const nextAyah = Math.max(1, Number(ayahNumber) || 1);
    saveProgress(surah.number, nextAyah);
    if (ayahNumber) {
      const ayah = surah.ayahs.find((item) => item.numberInSurah === nextAyah);
      const target = document.querySelector(`#ayah-${surah.number}-${nextAyah}`);
      if (target) {
        target.classList.add("is-shared");
        window.setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
      }
      if (options.showExplanation && ayah) openExplanation(surah, ayah);
    }
  } catch (error) {
    console.error("Could not load surah:", error);
    el.verses.replaceChildren();
    const message = document.createElement("p");
    message.className = "empty-state";
    message.textContent = t("loadFailed");
    el.verses.append(message);
    showToast(t("loadFailed"), "error");
  }
}

function saveProgress(surahNumber, ayahNumber) {
  if (writeStorage(STORAGE.progress, JSON.stringify({ surahNumber, ayahNumber, savedAt: new Date().toISOString() }))) {
    el.continueReading.hidden = false;
    el.heroContinue.hidden = false;
  }
}

function readProgress() {
  try {
    const progress = JSON.parse(localStorage.getItem(STORAGE.progress));
    return progress && Number.isInteger(progress.surahNumber) && Number.isInteger(progress.ayahNumber) ? progress : null;
  } catch { return null; }
}

function readBookmarks() {
  try {
    const bookmarks = JSON.parse(localStorage.getItem(STORAGE.bookmarks) || "[]");
    return Array.isArray(bookmarks) ? bookmarks : [];
  } catch { return []; }
}

function isBookmarked(surahNumber, ayahNumber) {
  return readBookmarks().includes(`${surahNumber}:${ayahNumber}`);
}

function toggleBookmark(surah, ayah) {
  const key = `${surah.number}:${ayah.numberInSurah}`;
  const bookmarks = readBookmarks();
  const exists = bookmarks.includes(key);
  const updated = exists ? bookmarks.filter((item) => item !== key) : [...bookmarks, key];
  if (writeStorage(STORAGE.bookmarks, JSON.stringify(updated))) {
    renderSurah(surah, false);
    showToast(t(exists ? "bookmarkRemoved" : "bookmarkAdded"), "success");
  }
}

async function copyAyah(surah, ayah) {
  const text = `${ayah.text} ۝${displayNumber(ayah.numberInSurah)} — ${language === "ar" ? surah.name : surah.englishName}`;
  try {
    await navigator.clipboard.writeText(text);
    showToast(t("copied"), "success");
  } catch (error) {
    console.error("Could not copy ayah:", error);
    showToast(language === "ar" ? "تعذّر النسخ. تحقق من إذن الحافظة." : "Could not copy. Check clipboard permission.", "error");
  }
}

async function shareAyah(surah, ayah) {
  const text = `${ayah.text} ۝${displayNumber(ayah.numberInSurah)} — ${language === "ar" ? surah.name : surah.englishName}`;
  const url = new URL(window.location.href);
  url.searchParams.set("surah", String(surah.number));
  url.searchParams.set("ayah", String(ayah.numberInSurah));
  url.hash = "reader";
  window.history.replaceState(null, "", url);
  updatePageMetadata(surah);
  try {
    if (navigator.share) {
      await navigator.share({ title: `${t("surahLabel")} ${language === "ar" ? surah.name : surah.englishName}`, text, url: url.href });
      showToast(t("shared"), "success");
    } else {
      await navigator.clipboard.writeText(url.href);
      showToast(t("linkCopied"), "success");
    }
  } catch (error) {
    if (error.name === "AbortError") return;
    console.error("Could not share ayah:", error);
    showToast(language === "ar" ? "تعذّرت مشاركة الرابط. تحقق من إذن الحافظة." : "Could not share the link. Check clipboard permission.", "error");
  }
}

async function openExplanation(surah, ayah) {
  el.explanationPanel.hidden = false;
  el.explanationPanel.classList.remove("is-entering");
  requestAnimationFrame(() => el.explanationPanel.classList.add("is-entering"));
  el.dialogTitle.textContent = `${language === "ar" ? surah.name : surah.englishName} · ${t("ayahLabel")} ${displayNumber(ayah.numberInSurah)}`;
  el.dialogVerse.textContent = ayah.text;
  el.dialogText.textContent = language === "ar" ? "جارٍ تحميل التفسير..." : "Loading explanation...";
  el.dialogSource.textContent = "";
  el.speakExplanation.disabled = true;
  saveProgress(surah.number, ayah.numberInSurah);
  try {
    const explanation = await getAyahExplanation(surah.number, ayah.numberInSurah, ayah.number);
    el.dialogText.textContent = explanation.text;
    el.dialogSource.textContent = explanation.edition?.name === "تأمل موجز — الفاتحة" ? t("sourceReflection") : t("sourceApi");
    el.speakExplanation.disabled = false;
  } catch (error) {
    console.error("Could not load ayah explanation:", error);
    el.dialogText.textContent = t("tafsirFailed");
    showToast(t("tafsirFailed"), "error");
  }
}

function updateAudioControls() {
  const spans = el.playSurah.querySelectorAll("span");
  spans[0].textContent = audioPlaying ? "Ⅱ" : "▶";
  spans[1].textContent = audioPlaying ? (language === "ar" ? "إيقاف مؤقت" : "Pause") : t("playSurah");
  document.querySelectorAll(".ayah-inline").forEach((item) => item.classList.remove("is-playing"));
  const ayah = audioPlaying ? audioQueue[audioQueueIndex] : null;
  if (ayah) document.querySelector(`#ayah-${ayah.surahNumber}-${ayah.numberInSurah}`)?.classList.add("is-playing");
}

function playQueueItem() {
  const ayah = audioQueue[audioQueueIndex];
  if (!ayah) return;
  player.play(getAudioUrl(ayah.number), el.playbackSpeed.value).catch((error) => {
    console.error("Could not start recitation:", error);
    audioPlaying = false;
    el.audioStatus.textContent = t("audioFailed");
    showToast(t("audioFailed"), "error");
  });
}

function playSingleAyah(ayah, surahNumber = ayah.surahNumber || currentSurah?.number) {
  player.stop();
  if (surahNumber) saveProgress(surahNumber, ayah.numberInSurah);
  audioQueue = [{ ...ayah, surahNumber: Number(surahNumber) || 1 }];
  audioQueueIndex = 0;
  playQueueItem();
}

function toggleSurahPlayback() {
  if (audioPlaying) { player.pause(); return; }
  if (audioQueue.length && audioQueueIndex < audioQueue.length && el.audioStatus.textContent === t("audioPaused")) {
    playQueueItem();
    return;
  }
  if (!currentSurah) return;
  player.stop();
  audioQueue = currentSurah.ayahs.map((ayah) => ({ ...ayah, surahNumber: currentSurah.number }));
  audioQueueIndex = 0;
  el.audioStatus.textContent = t("audioLoading");
  playQueueItem();
}

function startVoiceSearch() {
  try {
    const recognition = createSpeechRecognition({
      onResult: (transcript) => {
        el.searchInput.value = transcript;
        updateSearchResults(transcript);
      },
      onError: (error) => {
        console.error("Speech recognition failed:", error);
        showToast(t("voiceError"), "error");
      },
      onEnd: () => el.voiceSearch.classList.remove("is-listening")
    });
    recognition.start();
    el.voiceSearch.classList.add("is-listening");
  } catch (error) {
    showToast(error.message, "error");
  }
}

function addSearchResult(label, detail, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "search-result";
  button.setAttribute("role", "option");
  const title = document.createElement("span");
  title.textContent = label;
  const subtitle = document.createElement("small");
  subtitle.textContent = detail;
  button.append(title, subtitle);
  button.addEventListener("click", () => {
    el.searchResults.hidden = true;
    el.searchInput.value = "";
    action();
  });
  el.searchResults.append(button);
}

async function updateSearchResults(query) {
  const requestId = ++searchRequest;
  const normalized = normalizeText(query);
  el.searchResults.replaceChildren();
  if (!normalized) { el.searchResults.hidden = true; return; }
  const matches = surahs.filter((surah) =>
    normalizeText(`${surah.name} ${surah.englishName} ${surah.englishNameTranslation}`).includes(normalized)
  ).slice(0, 5);
  matches.forEach((surah) => addSearchResult(
    `${t("surahLabel")} ${displayNumber(surah.number)}: ${language === "ar" ? surah.name : surah.englishName}`,
    `${displayNumber(surah.numberOfAyahs)} ${t("ayah")}`,
    () => openSurah(surah.number)
  ));
  el.searchResults.hidden = false;
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(async () => {
    try {
      const results = await searchQuran(query);
      if (requestId !== searchRequest) return;
      (results.matches || []).slice(0, 4).forEach((match) => addSearchResult(
        `${match.text.slice(0, 86)}${match.text.length > 86 ? "…" : ""}`,
        `${t("searchResultAyah")} ${language === "ar" ? match.surah.name : match.surah.englishName} · ${t("ayahLabel")} ${displayNumber(match.numberInSurah)}`,
        () => openSurah(match.surah.number, match.numberInSurah)
      ));
      if (!el.searchResults.children.length) {
        const empty = document.createElement("div");
        empty.className = "search-empty";
        empty.textContent = t("searchNoResults");
        el.searchResults.append(empty);
      }
    } catch (error) {
      if (requestId !== searchRequest) return;
      console.error("Quran search failed:", error);
      if (!el.searchResults.children.length) {
        const unavailable = document.createElement("div");
        unavailable.className = "search-empty";
        unavailable.textContent = t("searchFailed");
        el.searchResults.append(unavailable);
      }
    }
  }, 300);
}

async function loadSurahs() {
  try { surahs = await getSurahs(); }
  catch (error) {
    console.error("Could not load the surah index:", error);
    try {
      surahs = [await getLocalFatiha()];
      showToast(t("fallbackNotice"));
    } catch (localError) {
      console.error("Could not load the local Al-Fatiha data:", localError);
      surahs = [];
    }
  }
  renderSurahs();
}

function bindEvents() {
  el.langToggle.addEventListener("click", () => setLanguage(language === "ar" ? "en" : "ar"));
  el.themeToggle.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    writeStorage(STORAGE.theme, theme);
  });
  el.searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    el.searchResults.querySelector(".search-result")?.click();
  });
  el.searchInput.addEventListener("input", (event) => updateSearchResults(event.target.value));
  el.searchInput.addEventListener("focus", () => {
    if (el.searchInput.value.trim()) updateSearchResults(el.searchInput.value);
  });
  el.voiceSearch.addEventListener("click", startVoiceSearch);
  el.startReading.addEventListener("click", () => openSurah(1));
  const continueReading = () => {
    const progress = readProgress();
    if (progress) openSurah(progress.surahNumber, progress.ayahNumber);
  };
  el.continueReading.addEventListener("click", continueReading);
  el.heroContinue.addEventListener("click", continueReading);
  el.reflectionPlay.addEventListener("click", () => { if (currentAyah) playSingleAyah(currentAyah); });
  el.reflectionTafsir.addEventListener("click", () => {
    getLocalFatiha().then((surah) => {
      const ayah = surah.ayahs.find((item) => item.numberInSurah === currentAyah?.numberInSurah) || surah.ayahs[0];
      openExplanation({ ...surah, number: 1 }, ayah);
    }).catch((error) => {
      console.error("Could not load reflection:", error);
      showToast(t("tafsirFailed"), "error");
    });
  });
  el.anotherAyah.addEventListener("click", () => {
    el.reflectionVerse.classList.add("is-changing");
    window.setTimeout(() => {
      getLocalFatiha().then((data) => {
        const options = data.ayahs.filter((ayah) => ayah.numberInSurah !== currentAyah?.numberInSurah);
        currentAyah = { ...(options[Math.floor(Math.random() * options.length)] || data.ayahs[0]), surahNumber: 1 };
        renderReflection();
        el.reflectionVerse.classList.remove("is-changing");
      }).catch((error) => {
        console.error("Could not select another ayah:", error);
        el.reflectionVerse.classList.remove("is-changing");
        showToast(t("loadFailed"), "error");
      });
    }, 190);
  });
  el.playSurah.addEventListener("click", toggleSurahPlayback);
  el.actionListen.addEventListener("click", () => {
    const selection = selectedVerse;
    dismissAyahActions();
    if (selection) playSingleAyah(selection.ayah, selection.surah.number);
  });
  el.actionTafsir.addEventListener("click", () => {
    const selection = selectedVerse;
    dismissAyahActions();
    if (selection) openExplanation(selection.surah, selection.ayah);
  });
  el.actionShare.addEventListener("click", async () => {
    const selection = selectedVerse;
    dismissAyahActions();
    if (selection) await shareAyah(selection.surah, selection.ayah);
  });
  el.actionBookmark.addEventListener("click", () => {
    const selection = selectedVerse;
    dismissAyahActions();
    if (selection) toggleBookmark(selection.surah, selection.ayah);
  });
  el.actionCopy.addEventListener("click", async () => {
    const selection = selectedVerse;
    dismissAyahActions();
    if (selection) await copyAyah(selection.surah, selection.ayah);
  });
  el.verses.addEventListener("pointerover", (event) => {
    if (event.pointerType === "touch" || suppressAyahHover) return;
    const context = ayahContextFrom(event.target);
    if (context) showAyahActions(context);
  });
  el.verses.addEventListener("pointerout", (event) => {
    const context = ayahContextFrom(event.target);
    if (!context) return;
    if (context.unit.contains(event.relatedTarget) || el.ayahActions.contains(event.relatedTarget)) return;
    scheduleHideAyahActions();
  });
  el.verses.addEventListener("click", (event) => {
    if (!event.target.closest(".ayah-text")) return;
    const context = ayahContextFrom(event.target);
    if (!context) return;
    saveProgress(context.surah.number, context.ayah.numberInSurah);
    showAyahActions(context);
  });
  el.verses.addEventListener("contextmenu", (event) => {
    const context = ayahContextFrom(event.target);
    if (!context) return;
    event.preventDefault();
    showAyahActions(context);
  });
  el.verses.addEventListener("focusin", (event) => {
    const context = ayahContextFrom(event.target);
    if (context) showAyahActions(context);
  });
  document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "touch") suppressAyahHover = false;
  }, { passive: true });
  el.ayahActions.addEventListener("pointerenter", () => window.clearTimeout(toolbarHideTimer));
  el.ayahActions.addEventListener("pointerleave", (event) => {
    if (selectedVerse?.unit.contains(event.relatedTarget)) return;
    scheduleHideAyahActions();
  });
  el.ayahActions.addEventListener("focusin", () => window.clearTimeout(toolbarHideTimer));
  el.ayahActions.addEventListener("focusout", (event) => {
    if (!el.ayahActions.contains(event.relatedTarget)) scheduleHideAyahActions();
  });
  el.closeExplanation.addEventListener("click", () => {
    el.explanationPanel.hidden = true;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  });
  el.speakExplanation.addEventListener("click", () => {
    try { speakText(el.dialogText.textContent, language === "ar" ? "ar-SA" : "en-US"); }
    catch (error) { showToast(error.message, "error"); }
  });
  el.playbackSpeed.addEventListener("change", () => player.setRate(el.playbackSpeed.value));
  document.querySelector("#close-reader").addEventListener("click", () => {
    hideAyahActions();
    player.stop();
    audioQueue = [];
    audioPlaying = false;
    el.reader.hidden = true;
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".search-wrap")) el.searchResults.hidden = true;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      el.searchInput.focus();
    }
    if (event.key === "Escape") {
      el.searchResults.hidden = true;
      hideAyahActions();
      el.explanationPanel.hidden = true;
    }
  });
  window.addEventListener("scroll", positionAyahActions, { passive: true });
  window.addEventListener("resize", positionAyahActions, { passive: true });
}

function setupThemeIcons() {
  document.querySelectorAll(".theme-icon img").forEach((image) => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    }, { once: true });
  });
}

function getSharedAyah() {
  const params = new URLSearchParams(window.location.search);
  const surah = Number(params.get("surah"));
  const ayah = params.has("ayah") ? Number(params.get("ayah")) : null;
  return Number.isInteger(surah) && surah > 0 && surah <= 114
    && (ayah === null || (Number.isInteger(ayah) && ayah > 0))
    ? { surah, ayah, hasAyah: ayah !== null }
    : null;
}

function initialize() {
  document.querySelector("#current-year").textContent = String(new Date().getFullYear());
  document.documentElement.dataset.theme = readStorage(STORAGE.theme, document.documentElement.dataset.theme || "light") === "dark" ? "dark" : "light";
  setupInterfaceSounds();
  bindEvents();
  setupThemeIcons();
  setLanguage(language);
  const progress = readProgress();
  el.continueReading.hidden = !progress;
  el.heroContinue.hidden = !progress;
  renderReflection();
  const sharedAyah = getSharedAyah();
  loadSurahs().then(() => {
    if (!sharedAyah) return;
    const surah = surahs.find((item) => item.number === sharedAyah.surah);
    if (surah && (sharedAyah.ayah === null || sharedAyah.ayah <= surah.numberOfAyahs)) {
      openSurah(sharedAyah.surah, sharedAyah.hasAyah ? sharedAyah.ayah : null, { fromShare: true, showExplanation: sharedAyah.hasAyah });
    }
  });
}

initialize();
