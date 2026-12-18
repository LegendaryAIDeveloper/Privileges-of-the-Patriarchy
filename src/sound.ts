import { useAudioPlayer, type AudioPlayer } from 'expo-audio';
import { useState } from 'react';

async function replay(player: AudioPlayer) {
  try {
    await player.seekTo(0);
    player.play();
  } catch {
    // Звуки необязательны. Отсутствие аудиоустройства не должно мешать игре.
  }
}

export function useSound() {
  const [muted, setMuted] = useState(false);
  const tones = {
    on: useAudioPlayer(require('../assets/on.wav')),
    off: useAudioPlayer(require('../assets/off.wav')),
    win: useAudioPlayer(require('../assets/win.wav')),
    loss: useAudioPlayer(require('../assets/loss.wav')),
  };
  function play(tone: keyof typeof tones) {
    if (!muted) void replay(tones[tone]);
  }
  function toggleAudio() {
    if (muted) void replay(tones.on);
    else Object.values(tones).forEach(player => player.pause());
    setMuted(!muted);
  }
  return { play, muted, toggleAudio };
}
