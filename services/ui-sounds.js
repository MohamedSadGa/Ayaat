const sounds = {
  tap: "../Assets/sounds/humordome-soft-ui-pop-light-minimal-click-451232.mp3",
  navigation: "../Assets/sounds/soundshelfstudio-ui-swipe-navigation-soft-523625.mp3",
  success: "../Assets/sounds/soundshelfstudio-ui-soft-glass-ping-526562.mp3",
  error: "../Assets/sounds/soundshelfstudio-ui-error-pop-515668.mp3",
  toggle: "../Assets/sounds/dragon-studio-soft-spring-ui-570448.mp3"
};

export function createUiSounds(enabled = true) {
  const players = new Map();
  let isEnabled = enabled;

  function play(name) {
    if (!isEnabled || !sounds[name]) return;

    let audio = players.get(name);
    if (!audio) {
      audio = new Audio(new URL(sounds[name], import.meta.url));
      audio.preload = "none";
      audio.volume = name === "navigation" ? 0.1 : 0.12;
      players.set(name, audio);
    }

    audio.currentTime = 0;
    audio.play().catch((error) => console.warn(`Could not play the ${name} interface sound:`, error));
  }

  return {
    get enabled() { return isEnabled; },
    setEnabled(enabled) { isEnabled = Boolean(enabled); },
    play
  };
}
