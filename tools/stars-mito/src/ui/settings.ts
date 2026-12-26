import Phaser from 'phaser';
import { StorageService } from '../services/storage.service';
import { VoiceService } from '../services/voice.service';
import { motionReduced } from './motion';
import { COLORS } from './theme';
import { button } from './widgets';

const ON = COLORS.green, OFF = 0x3a4a6a;

function toggle(scene: Phaser.Scene, y: number, label: string, read: () => boolean, write: (on: boolean) => void): Phaser.GameObjects.Container {
    const holder = scene.add.container(0, 0);
    const draw = () => {
        holder.removeAll(true);
        const on = read();
        holder.add(button(scene, scene.scale.width / 2, y, 720, 96, `${label}: ${on ? 'SIM' : 'NÃO'}`, () => {
            write(!on);
            draw();
        }, on ? ON : OFF, 34));
    };
    draw();
    return holder;
}

/** Botões de ajuste, compartilhados pela tela de título e pela pausa. */
export function settingsToggles(scene: Phaser.Scene, y: number): Phaser.GameObjects.Container[] {
    return [
        toggle(scene, y, 'VOZ DO COMANDANTE', () => StorageService.getState().settings.voice, (on) => {
            StorageService.updateSettings({ voice: on });
            if (!on) VoiceService.stop();
        }),
        toggle(scene, y + 130, 'REDUZIR MOVIMENTO', motionReduced, (on) => StorageService.updateSettings({ reduceMotion: on })),
    ];
}
