import Phaser from 'phaser';

export class VermifugeService {
    static activateVermifuge(scene: Phaser.Scene, player: any) {
        const anyScene = scene as any;

        if (anyScene.truthMeter >= 80) {
            // Debuff: Toxic Overdose
            anyScene.createFloatingText(player.x, player.y - 40, "TOXIC OVERDOSE!", '#ff0000', 30);
            scene.cameras.main.shake(1000, 0.02);

            player.setTint(0x00ff00);
            anyScene.truthMeter = Math.max(0, anyScene.truthMeter - 40);
            anyScene.score = Math.max(0, anyScene.score - 1000);
            if (anyScene.scoreText) anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);

            scene.time.delayedCall(3000, () => {
                if (player && player.active) {
                    player.clearTint();
                }
            });
        } else {
            // Buff: Vermifuge Protocol (Clear screen + heal)
            anyScene.createFloatingText(player.x, player.y - 40, "VERMIFUGE PROTOCOL!", '#00ff00', 30);
            anyScene.cameras.main.flash(500, 0, 255, 0);

            // Restore truth
            anyScene.truthMeter = Math.min(100, anyScene.truthMeter + 50);

            // Clear minor projectiles
            const projectileGroups = [
                anyScene.fakeNewsGroup,
                anyScene.gavels,
                anyScene.soundwaves,
                anyScene.disinfoPulses,
                anyScene.rockets,
                anyScene.taxOrbs,
                anyScene.gagOrders
            ];

            projectileGroups.forEach(group => {
                if (group) {
                    group.children.each((projectile: any) => {
                        if (projectile && projectile.active) {
                            projectile.destroy();
                        }
                        return true;
                    });
                }
            });
        }
    }
}
