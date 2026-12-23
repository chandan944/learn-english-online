export interface AudioAdapter {
  isSupported(): boolean;
  speak(text: string, options?: { rate?: number; lang?: string }): void;
  stop(): void;
}

/** Zero-cost device speech synthesis adapter (ready for R2 Opus/MP3 clips later). */
export const createWebSpeechAdapter = (): AudioAdapter => ({
  isSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  },
  speak(text, options) {
    if (!this.isSupported()) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = options?.lang ?? 'en-US';
    utterance.rate = options?.rate ?? 0.96;
    window.speechSynthesis.speak(utterance);
  },
  stop() {
    if (!this.isSupported()) return;
    window.speechSynthesis.cancel();
  },
});
