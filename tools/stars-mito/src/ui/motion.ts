import Phaser from 'phaser';
import { StorageService } from '../services/storage.service';

export const motionReduced = (): boolean =>
    StorageService.getState().settings.reduceMotion
    ?? window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/** Com movimento reduzido, tremor e clarão de câmera desta cena não acontecem. */
export function respectReducedMotion(scene: Phaser.Scene): void {
    const cam = scene.cameras.main;
    const shake = cam.shake.bind(cam), flash = cam.flash.bind(cam);
    cam.shake = (...args) => motionReduced() ? cam : shake(...args);
    cam.flash = (...args) => motionReduced() ? cam : flash(...args);
}

/** Vaivém decorativo infinito; não roda com movimento reduzido. */
export function idleTween(scene: Phaser.Scene, tween: Phaser.Types.Tweens.TweenBuilderConfig): void {
    if (!motionReduced()) scene.tweens.add({ yoyo: true, repeat: -1, ease: 'Sine.easeInOut', ...tween });
}
