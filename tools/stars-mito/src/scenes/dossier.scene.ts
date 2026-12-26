import Phaser from 'phaser';
import { MapBackdrop } from '../art/map_backdrop';
import { INTEL, IntelFile, intelHint } from '../data/intel';
import { StorageService } from '../services/storage.service';
import { COLORS, textStyle } from '../ui/theme';
import { bar, button, panel, screenTitle } from '../ui/widgets';

export class DossierScene extends Phaser.Scene {
    private backdrop!: MapBackdrop;

    constructor() {
        super('DossierScene');
    }

    create() {
        const { width: w, height: h } = this.scale;
        this.backdrop = new MapBackdrop(this, 'map_amazonia');
        this.add.rectangle(w / 2, h / 2, w, h, COLORS.navy, 0.62).setDepth(-5);
        screenTitle(this, 'DOSSIÊ', 'Arquivos secretos que você tomou da ORDEM CARMESIM');

        const collected = StorageService.getState().collectedIntel;
        const open = INTEL.filter(f => collected.includes(f.id)).length;
        this.add.text(w / 2, 226, `${open} DE ${INTEL.length} ARQUIVOS ABERTOS`, textStyle(30, COLORS.yellow)).setOrigin(0.5);
        bar(this, w / 2 - 300, 268, 600, 18, COLORS.greenLight, open / INTEL.length);

        INTEL.forEach((f, i) => this.createCard(f, i + 1, collected.includes(f.id), 410 + i * 226));
        button(this, w / 2, h - 110, 520, 84, '‹ VOLTAR AO HANGAR', () => this.scene.start('HangarScene'), COLORS.blue, 30);
        this.cameras.main.fadeIn(300, 0, 0, 0);
    }

    private createCard(f: IntelFile, number: number, open: boolean, y: number): void {
        const w = this.scale.width, x = 220;
        panel(this, w / 2, y, w - 80, 204, open ? COLORS.yellow : COLORS.muted);
        this.add.circle(130, y, 54, open ? COLORS.green : 0x1b2a5c).setStrokeStyle(4, open ? COLORS.yellow : COLORS.muted);
        this.add.text(130, y, open ? String(number) : '🔒', textStyle(44)).setOrigin(0.5);
        this.add.text(x, y - 52, open ? f.title : 'ARQUIVO LACRADO', textStyle(32, open ? COLORS.yellow : COLORS.muted)).setOrigin(0, 0.5);
        const body = open ? f.text : intelHint(f);
        this.add.text(x, y - 20, body, { ...textStyle(26, COLORS.white, false), wordWrap: { width: w - x - 80 } });
    }

    update() {
        this.backdrop.update(0.8);
    }
}
