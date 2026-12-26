import Phaser from 'phaser';

export class SanctuaryService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        const anyScene = scene as any;
        if (anyScene.isInSanctuary || anyScene.isGatorMode || anyScene.isTitanMode) return;

        anyScene.isInSanctuary = true;

        // Visuals
        player.setTint(0x00ff00);
        scene.cameras.main.flash(300, 0, 255, 0);

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "CONSULAR SANCTUARY!", '#00ff00', 25);
        }

        // Particle emitter for sleeping
        const zzzEmitter = scene.add.particles(0, 0, 'zzz_particle', {
            speed: { min: 20, max: 50 },
            angle: { min: -130, max: -50 },
            scale: { start: 1, end: 0.5 },
            alpha: { start: 1, end: 0 },
            lifespan: 1500,
            frequency: 400,
            follow: player,
            followOffset: { x: 0, y: -20 },
            tint: 0xcccccc
        });
        zzzEmitter.setDepth(20);

        // Truth meter regeneration
        const regenTimer = scene.time.addEvent({
            delay: 500,
            callback: () => {
                if (anyScene.truthMeter !== undefined) {
                    anyScene.truthMeter = Math.min(100, anyScene.truthMeter + 5);
                }
            },
            loop: true
        });

        // Effect ends after 4.8 seconds (metaphor for 48 hours)
        scene.time.delayedCall(4800, () => {
            if (player && player.active) {
                anyScene.isInSanctuary = false;

                regenTimer.remove();
                zzzEmitter.destroy();

                if (!anyScene.isHitchhiking && !anyScene.isUnbreakable && !anyScene.isImponderable && !anyScene.isSilenced) {
                    player.clearTint();
                }

                if (anyScene.createFloatingText) {
                    anyScene.createFloatingText(player.x, player.y, "DIPLOMATIC IMMUNITY REVOKED", '#ff0000', 20);
                }
            }
        });
    }
}
