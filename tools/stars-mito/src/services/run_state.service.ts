type Fields = Record<string, unknown>;

/**
 * Phaser reuses the same scene object on every start, so a flag set in one run ("boss active",
 * "invincible", "controls inverted") is still set in the next one when the timer that would clear
 * it dies with the scene. This remembers the scene as it was before its first run and puts it back.
 */
export class RunState {
    private fresh: Fields | null = null;

    /** Call it first thing in the scene's init(), when Phaser's plugins are in place and no run has started. */
    reset(scene: object): void {
        const fields = scene as Fields;
        if (!this.fresh) {
            this.fresh = { ...fields };
            return;
        }
        for (const key of Object.keys(fields)) {
            if (!(key in this.fresh)) delete fields[key];
        }
        for (const [key, value] of Object.entries(this.fresh)) {
            fields[key] = Array.isArray(value) ? [...value] : value;
        }
    }
}
