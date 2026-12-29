let audio: AudioContext | null = null;

/** El timbre del mostrador. Solo suena como respuesta a un toque. */
export function ding(delay = 0) {
  try {
    audio ??= new AudioContext();
    void audio.resume();
  } catch {
    return; // Sin sonido todo funciona igual.
  }
  const start = audio.currentTime + delay;
  for (const [index, frequency] of [2093, 4186, 5588].entries()) {
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0.06 / (index + 1), start);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + 1.1 / (index + 1));
    tone.connect(volume).connect(audio.destination);
    tone.start(start);
    tone.stop(start + 1.2);
  }
}
