/**
 * VOICE — Web Speech API TTS (single non-overlapping line) + SpeechRecognition Commands
 */

export function createVoiceController({ onCommand, onStatus, onToast }) {
  let muted = false;
  let recognition = null;
  let listening = false;

  const canTTS = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const SpeechRec =
    typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);

  const speak = (line, { force = false } = {}) => {
    if (!line || (muted && !force) || !canTTS) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(line);
      utter.rate = 1.08;
      utter.pitch = 1.0;
      utter.volume = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore synthesis errors if blocked prior to user gesture
    }
  };

  const toggleListening = () => {
    if (!SpeechRec) {
      onToast?.('Voice recognition unsupported in this browser — use keys 1-9, V, or the command buttons.');
      return false;
    }

    if (listening && recognition) {
      recognition.stop();
      listening = false;
      onStatus?.(false);
      return false;
    }

    try {
      recognition = new SpeechRec();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        listening = true;
        onStatus?.(true);
        onToast?.('Listening… try "where are my keys", "run demo 6", "guide me", "start navigation", "emergency"');
      };

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.toLowerCase()?.trim() || '';
        onToast?.(`Heard: "${transcript}"`);
        onCommand?.(transcript);
      };

      recognition.onerror = (event) => {
        listening = false;
        onStatus?.(false);
        onToast?.(`Voice input unavailable (${event?.error || 'mic blocked'})`);
      };

      recognition.onend = () => {
        listening = false;
        onStatus?.(false);
      };

      recognition.start();
      return true;
    } catch {
      listening = false;
      onStatus?.(false);
      onToast?.('Could not start SpeechRecognition.');
      return false;
    }
  };

  return {
    speak,
    toggleListening,
    setMuted(flag) {
      muted = Boolean(flag);
      if (muted && canTTS) window.speechSynthesis.cancel();
    },
    isMuted: () => muted,
    dispose() {
      if (canTTS) window.speechSynthesis.cancel();
      if (recognition && listening) {
        try {
          recognition.stop();
        } catch {
          // Ignore
        }
      }
    },
  };
}
