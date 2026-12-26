import Phaser from 'phaser';
import { StorageService } from '../services/storage.service';
import { MapBackdrop } from '../art/map_backdrop';
import { applySkin, previewKey } from '../art/ship_art';
import { INTEL } from '../data/intel';
import { SKINS } from '../data/skins';
import { type ShipUpgrade, UPGRADES, upgradeCost } from '../data/upgrades';
import { COLORS, textStyle } from '../ui/theme';
import { idleTween, respectReducedMotion } from '../ui/motion';
import { button, panel, screenTitle } from '../ui/widgets';

export class HangarScene extends Phaser.Scene {
    private backdrop!: MapBackdrop;
    private skinIndex = 0;

    constructor() {
        super('HangarScene');
    }

    init(data: { skinIndex?: number }) {
        const sel = StorageService.getState().selectedSkin;
        this.skinIndex = data.skinIndex ?? Math.max(0, SKINS.findIndex(s => s.id === sel));
    }

    create() {
        respectReducedMotion(this);
        const w = this.scale.width;
        this.backdrop = new MapBackdrop(this, 'map_brasilia');
        this.add.rectangle(w / 2, this.scale.height / 2, w, this.scale.height, COLORS.navy, 0.55).setDepth(-5);
        screenTitle(this, 'HANGAR', 'Escolha sua nave e melhore o equipamento');
        this.add.text(w / 2, 226, `⭐ ${Math.floor(StorageService.getState().credits)} CRÉDITOS`, textStyle(32, COLORS.yellow)).setOrigin(0.5);
        if (!StorageService.isPersistent()) {
            this.add.text(w / 2, 260, 'Este navegador não deixa salvar: o progresso some ao fechar a aba', textStyle(24)).setOrigin(0.5);
        }
        this.buildSkinPicker();
        UPGRADES.forEach((u, i) => this.buildUpgrade(u, 1010 + i * 170));
        const collected = StorageService.getState().collectedIntel;
        const intelOpen = INTEL.filter(f => collected.includes(f.id)).length;
        button(this, w / 2 - 250, 1620, 440, 84, `DOSSIÊ · ${intelOpen}/${INTEL.length}`, () => this.scene.start('DossierScene'), 0x5a0f0f, 32);
        button(this, w / 2 + 250, 1620, 440, 84, '‹ TÍTULO', () => this.scene.start('TitleScene'), COLORS.blue, 32);
        button(this, w / 2, 1760, 720, 120, 'ESCOLHER MAPA ›', () => this.scene.start('SectorScene'), COLORS.green, 48);
    }

    private buildSkinPicker(): void {
        const w = this.scale.width, skin = SKINS[this.skinIndex];
        const state = StorageService.getState(), owned = state.ownedSkins.includes(skin.id);
        panel(this, w / 2, 600, w - 100, 640, owned ? COLORS.yellow : COLORS.muted);
        const glowRing = this.add.ellipse(w / 2, 520, 360, 360, 0xffffff, 0.08);
        idleTween(this, { targets: glowRing, scale: 1.12, duration: 1600 });
        const ship = this.add.image(w / 2, 520, previewKey(this, skin.id)).setScale(1.3);
        idleTween(this, { targets: ship, y: 545, duration: 1800 });
        this.add.text(w / 2, 730, skin.name.toUpperCase(), textStyle(46, owned ? COLORS.yellow : COLORS.white)).setOrigin(0.5);
        this.add.text(w / 2, 782, skin.desc + (owned ? '' : '  🔒'), textStyle(26, COLORS.muted, false)).setOrigin(0.5);
        this.add.text(w / 2, 322, `${this.skinIndex + 1} / ${SKINS.length}`, textStyle(22, COLORS.muted, false)).setOrigin(0.5);
        this.arrow(110, -1); this.arrow(w - 110, 1);
        const equipped = state.selectedSkin === skin.id;
        const label = equipped ? 'EQUIPADA ✓' : owned ? 'EQUIPAR' : `COMPRAR · ${skin.cost}`;
        button(this, w / 2, 858, 460, 76, label, () => this.confirmSkin(), equipped ? 0x3a4a6a : owned ? COLORS.green : COLORS.blue, 30);
    }

    private arrow(x: number, dir: number): void {
        button(this, x, 520, 90, 120, dir < 0 ? '‹' : '›', () => this.scene.restart({
            skinIndex: (this.skinIndex + dir + SKINS.length) % SKINS.length,
        }), COLORS.blue, 70);
    }

    private confirmSkin(): void {
        const skin = SKINS[this.skinIndex];
        if (!StorageService.buySkin(skin.id)) { this.cameras.main.shake(120, 0.01); return; }
        StorageService.selectSkin(skin.id);
        applySkin(this, skin.id);
        this.scene.restart({ skinIndex: this.skinIndex });
    }

    private buildUpgrade(u: ShipUpgrade, y: number): void {
        const w = this.scale.width, level = StorageService.getState().upgrades[u.type];
        const cost = upgradeCost(u, level), maxed = level >= u.max;
        panel(this, w / 2, y, w - 100, 140, COLORS.blueLight, 0.85);
        this.add.text(80, y - 46, u.label, textStyle(24)).setOrigin(0, 0.5);
        for (let i = 0; i < u.max; i++) {
            const seg = this.add.rectangle(80 + i * 62, y + 22, 54, 22, i < level ? COLORS.yellow : 0x1b2a5c).setOrigin(0, 0.5);
            seg.setStrokeStyle(2, i < level ? 0xffffff : COLORS.muted, 0.8);
        }
        button(this, w - 250, y + 4, 310, 84, maxed ? 'MÁXIMO' : `⭐ ${cost}`, () => {
            if (maxed) return;
            if (StorageService.purchaseUpgrade(u.type)) this.scene.restart({ skinIndex: this.skinIndex });
            else this.cameras.main.shake(120, 0.01);
        }, maxed ? 0x3a4a6a : COLORS.green, 32);
    }

    update() {
        this.backdrop.update(0.8);
    }
}
