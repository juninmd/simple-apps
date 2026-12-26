type Clock = { now: number };

/**
 * Faz `scene.time.now` ignorar o tempo em pausa. Dezenas de mecânicas guardam
 * prazos absolutos (`now + 8000`); sem isso, todos venceriam durante a pausa.
 */
export class PauseClock {
    private raw: number;
    private skipped = 0;
    private pausedAt: number | null = null;

    constructor(clock: Clock, private readonly realNow: () => number = () => performance.now()) {
        this.raw = clock.now;
        // O Phaser grava o tempo do loop em `now` a cada quadro; quem lê recebe o tempo de partida.
        Object.defineProperty(clock, 'now', {
            configurable: true,
            get: () => this.raw - this.skipped,
            set: (value: number) => { this.raw = value; },
        });
    }

    pause(): void {
        this.pausedAt ??= this.realNow();
    }

    resume(): void {
        if (this.pausedAt === null) return;
        const away = this.realNow() - this.pausedAt;
        this.skipped += away;
        this.raw += away;
        this.pausedAt = null;
    }

    reset(): void {
        this.skipped = 0;
        this.pausedAt = null;
    }
}
