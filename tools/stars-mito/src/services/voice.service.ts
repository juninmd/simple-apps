import { StorageService } from './storage.service';

export class VoiceService {
    static cachedVoice: SpeechSynthesisVoice | null = null;
    static isInitialized = false;

    static init() {
        if (typeof window === 'undefined' || !window.speechSynthesis) return;

        const synth = window.speechSynthesis;

        const setVoice = () => {
            const voices = synth.getVoices();
            // Prefer deep English voice for "Space Commander" feel
            // Fallback to any English, then any available
            this.cachedVoice = voices.find(v => v.name.includes('Google US English'))
                            || voices.find(v => v.lang.includes('en-US'))
                            || voices.find(v => v.lang.includes('en'))
                            || voices[0];
        };

        if (synth.onvoiceschanged !== undefined) {
            synth.onvoiceschanged = setVoice;
        }
        setVoice();
        this.isInitialized = true;
    }

    /** Corta a fala em andamento (pausa, voz desligada no meio de uma frase). */
    static stop() {
        if (typeof window !== 'undefined') window.speechSynthesis?.cancel();
    }

    static speak(key: string) {
        if (typeof window === 'undefined' || !window.speechSynthesis) return;

        if (!StorageService.getState().settings.voice) return;

        const synth = window.speechSynthesis;

        // Cancel previous speech to avoid queue buildup
        synth.cancel();

        const phrases: { [key: string]: string[] } = {
            'start': ["Sector 55 Secure!", "Roger that?", "Engaging engines!", "Jungle Sector!"],
            'powerup': ["Great Day, Commander!", "Historic Event!", "Showtime!", "Orbit stabilized!"],
            'boss': ["Red Threat Detected!", "System is destabilizing me!", "There he is!", "Signal Jammed!"],
            'win': ["Mission Accomplished!", "Galaxy Above All!", "Beloved Fleet!", "Corruption Free Zone!"],
            'lose': ["System Glitch!", "Data Corruption!", "Impossible!", "Media Interference!"],
            'unbreakable': ["Unbreakable! Unbreakable!", "My will is Iron!", "Unstoppable!", "Peak Performance!"],
            'hit': ["Roger?", "Matter of perspective!", "False Signal!", "Lamentable!"],
            'resurrect': ["Rebooted!", "The Legend Returns!", "Signal Restored!"],
            'leech': ["Pirate!", "Return my Credits!", "Back off!", "Energy Drain!"],
            'cabinet': ["Excellent Choice!", "Technical Profile!", "No Ideology!", "Unit Assembled!"],
            'decree': ["Executive Order!", "New Protocol!", "Attention Sector!", "Official Update!"],
            'convoy': ["Squadron Assembled!", "The People are with us!", "Motorcade Protocol engaged!", "Full Throttle!"],
            'titan': ["Titan Protocol Engaged!", "Maximum Power!", "The Myth Awakens!", "Indestructible!"]
        };

        const options = phrases[key];
        if (!options) return;

        const text = options[Math.floor(Math.random() * options.length)];
        const utterance = new SpeechSynthesisUtterance(text);

        if (this.cachedVoice) {
            utterance.voice = this.cachedVoice;
        }

        utterance.pitch = 0.7; // Deep, authoritative
        utterance.rate = 0.9; // Measured

        synth.speak(utterance);
    }
}
