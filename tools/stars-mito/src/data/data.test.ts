import { describe, expect, it } from 'vitest';
import { DEFAULT_MAP, MAPS } from './maps';
import { DEFAULT_SKIN, SKINS } from './skins';
import { UPGRADES, upgradeCost } from './upgrades';

const unique = (ids: string[]) => new Set(ids).size === ids.length;

describe('catalogues', () => {
    it('never repeat an id', () => {
        expect(unique(SKINS.map(s => s.id))).toBe(true);
        expect(unique(MAPS.map(m => m.id))).toBe(true);
        expect(unique(UPGRADES.map(u => u.type))).toBe(true);
    });

    it('start the player on a free ship and a real map', () => {
        expect(SKINS.find(s => s.id === DEFAULT_SKIN)?.cost).toBe(0);
        expect(MAPS.some(m => m.id === DEFAULT_MAP)).toBe(true);
    });

    it('never pay the player to buy', () => {
        for (const s of SKINS) expect(s.cost).toBeGreaterThanOrEqual(0);
        for (const u of UPGRADES) for (let level = 0; level < u.max; level++) expect(upgradeCost(u, level)).toBeGreaterThan(0);
    });
});
