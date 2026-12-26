import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SKINS } from '../data/skins';

const KEY = 'stars-mito-save';
const error = (name: string) => Object.assign(new Error(name), { name });

function fakeStorage(initial?: unknown) {
    const data = new Map<string, string>();
    if (initial !== undefined) data.set(KEY, typeof initial === 'string' ? initial : JSON.stringify(initial));
    return {
        data,
        getItem: vi.fn((k: string) => data.get(k) ?? null),
        setItem: vi.fn((k: string, v: string) => { data.set(k, v); }),
        removeItem: vi.fn((k: string) => { data.delete(k); }),
    };
}

/** The service keeps the last write in memory, so each test loads a fresh copy, like a new tab. */
async function open(storage: unknown) {
    vi.resetModules();
    vi.stubGlobal('localStorage', storage);
    return (await import('./storage.service')).StorageService;
}

let warn: ReturnType<typeof vi.spyOn>;
beforeEach(() => { warn = vi.spyOn(console, 'warn').mockImplementation(() => {}); });
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe('reading the save', () => {
    it('starts a new player with the default ship and no credits', async () => {
        const s = (await open(fakeStorage())).getState();
        expect(s).toMatchObject({ credits: 0, selectedSkin: 'canarinho', ownedSkins: ['canarinho'], upgrades: { fireRate: 0, hull: 0, wingmen: 0 } });
    });

    it('never hands out a shared default', async () => {
        const store = await open(fakeStorage());
        const s = store.getState();
        s.credits = 999; s.collectedIntel.push('x'); s.ownedSkins.push('onca'); s.upgrades.hull = 5;
        expect(store.getState()).toMatchObject({ credits: 0, collectedIntel: [], ownedSkins: ['canarinho'], upgrades: { hull: 0 } });
    });

    it('reads back what it wrote', async () => {
        const storage = fakeStorage();
        const store = await open(storage);
        store.addCredits(9000); store.buySkin('onca'); store.selectSkin('onca'); store.purchaseUpgrade('hull'); store.unlockIntel('intel_0');
        const before = store.getState();
        expect((await open(storage)).getState()).toEqual(before);
    });

    it.each([
        ['credits as text', { credits: 'abc' }, { credits: 0 }],
        ['credits lost to NaN', { credits: null }, { credits: 0 }],
        ['negative credits', { credits: -5 }, { credits: 0 }],
        ['fractional credits', { credits: 10.7 }, { credits: 10 }],
        ['huge credits', { credits: 1e308 }, { credits: Number.MAX_SAFE_INTEGER }],
        ['levels above the cap', { upgrades: { fireRate: 99, hull: 999, wingmen: 7 } }, { upgrades: { fireRate: 5, hull: 5, wingmen: 2 } }],
        ['levels of the wrong type', { upgrades: { hull: '3' } }, { upgrades: { fireRate: 0, hull: 0, wingmen: 0 } }],
        ['upgrades as text', { upgrades: 'max' }, { upgrades: { fireRate: 0, hull: 0, wingmen: 0 } }],
        ['ships as text', { ownedSkins: 'canarinho' }, { ownedSkins: ['canarinho'] }],
        ['unknown and repeated ships', { ownedSkins: ['onca', 'onca', 'ovni', 3] }, { ownedSkins: ['canarinho', 'onca'] }],
        ['equipped ship not owned', { selectedSkin: 'tucano' }, { selectedSkin: 'canarinho' }],
        ['equipped ship that does not exist', { ownedSkins: ['ovni'], selectedSkin: 'ovni' }, { selectedSkin: 'canarinho' }],
        ['intel as null', { collectedIntel: null }, { collectedIntel: [] }],
        ['unknown sectors', { unlockedSectors: ['map_rio', 'map_lua'] }, { unlockedSectors: ['map_rio'] }],
    ])('repairs %s', async (_name, saved, expected) => {
        expect((await open(fakeStorage(saved))).getState()).toMatchObject(expected);
    });

    it('keeps a field it has no rule for', async () => {
        expect((await open(fakeStorage({ future: { a: 1 } }))).getState()).toHaveProperty('future', { a: 1 });
    });

    it.each(['{', 'null', '[]', '"abc"', '7'])('drops the unusable save %s and says so', async (saved) => {
        const storage = fakeStorage(saved);
        const store = await open(storage);
        expect(store.getState().credits).toBe(0);
        expect(storage.data.has(KEY)).toBe(false);
        expect(warn).toHaveBeenCalledOnce();
    });
});

describe('buying', () => {
    it('charges the catalogue price and stops at the last level', async () => {
        const store = await open(fakeStorage({ credits: 10_000 }));
        expect([1, 2, 3].map(() => store.purchaseUpgrade('wingmen'))).toEqual([true, true, false]);
        expect(store.getState()).toMatchObject({ credits: 4000, upgrades: { wingmen: 2 } });
    });

    it('refuses an upgrade or a ship the player cannot pay for', async () => {
        const store = await open(fakeStorage({ credits: 499 }));
        expect(store.purchaseUpgrade('hull')).toBe(false);
        expect(store.buySkin('onca')).toBe(false);
        expect(store.getState().credits).toBe(499);
    });

    it('sells a ship once and ignores ships that do not exist', async () => {
        const store = await open(fakeStorage({ credits: 5000 }));
        expect(store.buySkin('nao-existe')).toBe(false);
        expect(store.buySkin('onca')).toBe(true);
        expect(store.buySkin('onca')).toBe(true);
        expect(store.getState().credits).toBe(5000 - SKINS.find(s => s.id === 'onca')!.cost);
        store.selectSkin('nao-existe');
        expect(store.getState().selectedSkin).toBe('canarinho');
    });

    it.each([NaN, -1, 0, Infinity])('ignores %s credits', async (amount) => {
        const store = await open(fakeStorage({ credits: 100 }));
        store.addCredits(amount);
        expect(store.getState().credits).toBe(100);
    });
});

describe('storage the browser refuses', () => {
    it('plays on in memory when it is blocked, and warns once', async () => {
        const blocked = () => { throw error('SecurityError'); };
        const store = await open({ getItem: blocked, setItem: blocked, removeItem: blocked });
        expect(store.isPersistent()).toBe(true);
        store.addCredits(600);
        expect(store.purchaseUpgrade('hull')).toBe(true);
        expect(store.getState()).toMatchObject({ credits: 100, upgrades: { hull: 1 } });
        expect(store.isPersistent()).toBe(false);
        expect(warn).toHaveBeenCalledOnce();
    });

    it('notices a full quota and recovers when there is room again', async () => {
        const storage = fakeStorage();
        const store = await open(storage);
        storage.setItem.mockImplementationOnce(() => { throw error('QuotaExceededError'); });
        store.addCredits(50);
        expect(store.isPersistent()).toBe(false);
        store.addCredits(50);
        expect(store.isPersistent()).toBe(true);
        expect(JSON.parse(storage.data.get(KEY)!).credits).toBe(100);
    });
});
