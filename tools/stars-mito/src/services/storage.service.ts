import { SKINS } from '../data/skins';
import { UPGRADES, upgradeCost, type UpgradeType } from '../data/upgrades';
import { sanitizeSave } from './storage.sanitize';

export interface GameState {
    credits: number;
    upgrades: {
        fireRate: number; // Level 0-5
        hull: number; // Level 0-5
        wingmen: number; // Level 0-2
    };
    unlockedSectors: string[];
    collectedIntel: string[];
    selectedSkin: string;
    ownedSkins: string[];
    settings: GameSettings;
}

export interface GameSettings {
    voice: boolean;
    /** null: segue a preferência "reduzir movimento" do sistema. */
    reduceMotion: boolean | null;
}

const createDefaultState = (): GameState => ({
    credits: 0,
    upgrades: {
        fireRate: 0,
        hull: 0,
        wingmen: 0
    },
    unlockedSectors: ['map_rio', 'map_brasilia', 'map_sp', 'map_amazonia', 'map_iguacu'], // All unlocked for now for demo
    collectedIntel: [],
    selectedSkin: 'canarinho',
    ownedSkins: ['canarinho'],
    settings: { voice: true, reduceMotion: null }
});

// Com o localStorage bloqueado (aba anônima do Safari, cookies desligados, cota cheia) o
// acesso lança: o jogo segue com o progresso só na memória desta sessão em vez de travar no boot.
let memorySave: string | null = null;
let persistent = true;

// Avisa uma vez por sessão; a tela do hangar mostra o mesmo para o jogador.
const storageFailed = (e: unknown): void => {
    if (persistent) console.warn(`[storage] não foi possível salvar: ${(e as Error)?.name ?? e}`);
    persistent = false;
};

const readSave = (key: string): string | null => {
    // A última gravação desta sessão vale mais que o storage, que pode ter recusado o setItem.
    if (memorySave !== null) return memorySave;
    try {
        return localStorage.getItem(key);
    } catch (e) {
        storageFailed(e);
        return null;
    }
};

const writeSave = (key: string, value: string): void => {
    memorySave = value;
    try {
        localStorage.setItem(key, value);
        persistent = true;
    } catch (e) {
        // sem persistência: o progresso vale até fechar a aba
        storageFailed(e);
    }
};

export const StorageService = {
    key: 'stars-mito-save',

    getState: function(): GameState {
        const saved = readSave(this.key);
        if (saved) {
            try {
                // Merge with default to handle schema updates
                const parsed = sanitizeSave(JSON.parse(saved));
                const defaults = createDefaultState();
                return {
                    ...defaults,
                    ...parsed,
                    upgrades: { ...defaults.upgrades, ...parsed.upgrades },
                    settings: { ...defaults.settings, ...parsed.settings }
                };
            } catch {
                console.warn('[storage] save inválido, reiniciando');
                try { localStorage.removeItem(this.key); } catch { /* storage bloqueado: nada a limpar */ }
                return createDefaultState();
            }
        }
        return createDefaultState();
    },

    saveState: function(state: GameState) {
        writeSave(this.key, JSON.stringify(state));
    },

    updateSettings: function(patch: Partial<GameSettings>) {
        const state = this.getState();
        state.settings = { ...state.settings, ...patch };
        this.saveState(state);
    },

    addCredits: function(amount: number) {
        if (!Number.isFinite(amount) || amount <= 0) {
            console.warn(`[storage] créditos ignorados: ${amount}`);
            return;
        }
        const state = this.getState();
        state.credits += amount;
        this.saveState(state);
    },

    /** O preço e o nível máximo vêm de UPGRADES, não de quem chama. */
    purchaseUpgrade: function(type: UpgradeType): boolean {
        const upgrade = UPGRADES.find(u => u.type === type);
        if (!upgrade) return false;
        const state = this.getState();
        const level = state.upgrades[type], cost = upgradeCost(upgrade, level);
        if (level >= upgrade.max || state.credits < cost) return false;
        state.credits -= cost;
        state.upgrades[type] = level + 1;
        this.saveState(state);
        return true;
    },

    /** true quando a nave já é do jogador ou acabou de ser comprada; o preço vem de SKINS. */
    buySkin: function(id: string): boolean {
        const skin = SKINS.find(s => s.id === id);
        if (!skin) return false;
        const state = this.getState();
        if (state.ownedSkins.includes(id)) return true;
        if (state.credits < skin.cost) return false;
        state.credits -= skin.cost;
        state.ownedSkins = [...state.ownedSkins, id];
        this.saveState(state);
        return true;
    },

    selectSkin: function(id: string) {
        const state = this.getState();
        if (!state.ownedSkins.includes(id)) return;
        state.selectedSkin = id;
        this.saveState(state);
    },

    /** false quando o navegador recusou gravar: o progresso só vale até fechar a aba. */
    isPersistent: function(): boolean {
        return persistent;
    },

    unlockIntel: function(id: string): boolean {
        const state = this.getState();
        if (!state.collectedIntel.includes(id)) {
            state.collectedIntel.push(id);
            this.saveState(state);
            return true;
        }
        return false;
    }
};
