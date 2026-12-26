import { MAPS } from '../data/maps';
import { DEFAULT_SKIN, SKINS } from '../data/skins';
import { UPGRADES } from '../data/upgrades';
import type { GameState } from './storage.service';

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

const integer = (v: unknown, max: number): number =>
    typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(0, Math.floor(v))) : 0;

const strings = (v: unknown[]): string[] => [...new Set(v.filter((i): i is string => typeof i === 'string'))];

/**
 * Keeps only what the game can use from a save read back from localStorage, which the player, an
 * extension or an older version may have changed. A missing or broken field is left out, so the
 * caller's defaults fill it. Fields without a rule here pass through. Throws when the root is not an object.
 */
export function sanitizeSave(raw: unknown): Partial<GameState> {
    if (!isRecord(raw)) throw new TypeError('save root is not an object');
    const { credits, upgrades, unlockedSectors, collectedIntel, ownedSkins, selectedSkin, ...rest } = raw;
    const save: Partial<GameState> = { ...rest };

    if (credits !== undefined) save.credits = integer(credits, Number.MAX_SAFE_INTEGER);
    if (isRecord(upgrades)) {
        save.upgrades = { fireRate: 0, hull: 0, wingmen: 0 };
        for (const u of UPGRADES) save.upgrades[u.type] = integer(upgrades[u.type], u.max);
    }
    if (Array.isArray(unlockedSectors)) save.unlockedSectors = strings(unlockedSectors).filter(id => MAPS.some(m => m.id === id));
    if (Array.isArray(collectedIntel)) save.collectedIntel = strings(collectedIntel);

    const owned = Array.isArray(ownedSkins) ? strings(ownedSkins).filter(id => SKINS.some(s => s.id === id)) : [];
    save.ownedSkins = [...new Set([DEFAULT_SKIN, ...owned])];
    save.selectedSkin = typeof selectedSkin === 'string' && save.ownedSkins.includes(selectedSkin) ? selectedSkin : DEFAULT_SKIN;
    return save;
}
