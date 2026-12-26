import type { GameState } from '../services/storage.service';

export type UpgradeType = keyof GameState['upgrades'];

export interface ShipUpgrade {
    type: UpgradeType;
    label: string;
    /** Price of the first level; level n costs base * n. */
    base: number;
    max: number;
}

/** Single source for prices and level caps: the hangar draws it and the storage service enforces it. */
export const UPGRADES: ShipUpgrade[] = [
    { type: 'fireRate', label: 'EMISSOR DA VERDADE · cadência', base: 500, max: 5 },
    { type: 'hull', label: 'BLINDAGEM PATRIOTA · casco', base: 500, max: 5 },
    { type: 'wingmen', label: 'ESQUADRÃO · alas', base: 2000, max: 2 },
];

export const upgradeCost = (u: ShipUpgrade, level: number): number => u.base * (level + 1);
