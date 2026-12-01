export function createRecitationPlayer({ onEnded, onError, onPlay, onPause }) {
  const audio = new Audio();
  audio.preload = "none";
  audio.addEventListener("ended", () => onEnded?.());
  audio.addEventListener("error", () => onError?.(new Error("تعذّر تحميل التلاوة الصوتية.")));
  audio.addEventListener("play", () => onPlay?.());
  audio.addEventListener("pause", () => onPause?.());

  return {
    async play(url, rate = 1) {
      audio.src = url;
      audio.playbackRate = Number(rate);
      await audio.play();
    },
    pause() {
      audio.pause();
    },
    setRate(rate) {
      audio.playbackRate = Number(rate);
    },
    stop() {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
  };
}

export function speakText(text, language = "ar-SA") {
  if (!("speechSynthesis" in window)) {
    throw new Error("ميزة القراءة الصوتية غير متاحة في هذا المتصفح.");
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = language;
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}

export function createSpeechRecognition({ onResult, onError, onEnd }) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    throw new Error(document.documentElement.lang === "ar"
      ? "البحث الصوتي غير مدعوم في هذا المتصفح. جرّب Chrome أو Edge."
      : "Voice search is not supported in this browser. Try Chrome or Edge.");
  }
  const recognition = new Recognition();
  recognition.lang = document.documentElement.lang === "en" ? "en-US" : "ar-SA";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.addEventListener("result", (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript;
    if (transcript) onResult(transcript);
  });
  recognition.addEventListener("error", (event) => onError(new Error(event.error)));
  recognition.addEventListener("end", onEnd);
  return recognition;
}
