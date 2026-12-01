const API_BASE = "https://api.alquran.cloud/v1";
const LOCAL_FATIHA_URL = new URL("../data/fatiha.json", import.meta.url);

let localFatihaPromise;

async function requestJson(url) {
  const response = await fetch(url, { headers: { Accept: "application/json" } });
  if (!response.ok) {
    throw new Error(`Quran service returned HTTP ${response.status}`);
  }
  const payload = await response.json();
  if (payload.code !== 200 || payload.data == null) {
    throw new Error("Quran service returned an invalid response");
  }
  return payload.data;
}

export async function getLocalFatiha() {
  if (!localFatihaPromise) {
    localFatihaPromise = fetch(LOCAL_FATIHA_URL).then((response) => {
      if (!response.ok) throw new Error("Could not load the local Al-Fatiha data");
      return response.json();
    });
  }
  return localFatihaPromise;
}

export async function getSurahs() {
  return requestJson(`${API_BASE}/surah`);
}

export async function searchQuran(query) {
  const safeQuery = encodeURIComponent(query.trim());
  return requestJson(`${API_BASE}/search/${safeQuery}/all/ar`);
}

export async function getSurah(number) {
  try {
    return await requestJson(`${API_BASE}/surah/${encodeURIComponent(number)}`);
  } catch (error) {
    if (Number(number) === 1) return getLocalFatiha();
    throw error;
  }
}

export async function getAyahExplanation(surahNumber, ayahNumber, globalAyahNumber) {
  try {
    let globalNumber = globalAyahNumber;
    if (!Number.isInteger(globalNumber)) {
      const surah = await getSurah(surahNumber);
      const ayah = surah.ayahs.find((item) => item.numberInSurah === ayahNumber);
      if (!ayah) throw new Error("Ayah was not found");
      globalNumber = ayah.number;
    }
    return await requestJson(`${API_BASE}/ayah/${globalNumber}/ar.muyassar`);
  } catch (error) {
    if (Number(surahNumber) === 1) {
      const data = await getLocalFatiha();
      const ayah = data.ayahs.find((item) => item.numberInSurah === Number(ayahNumber));
      if (ayah) return { text: ayah.reflection, edition: { name: "تأمل موجز — الفاتحة" } };
    }
    throw error;
  }
}

export function getAudioUrl(globalAyahNumber) {
  return `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${encodeURIComponent(globalAyahNumber)}.mp3`;
}
