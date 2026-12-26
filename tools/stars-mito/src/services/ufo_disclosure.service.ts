import Phaser from 'phaser';

export class UfoDisclosureService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        (scene as any).createFloatingText(player.x, player.y - 40, "WAIT 72 HOURS: ALIEN INTERVENTION!", '#00ff00', 25);
        scene.cameras.main.flash(500, 0, 255, 0);

        (scene as any).isAbductionActive = true;
        (scene as any).isUnbreakable = true;

        // Player goes invisible/invulnerable
        player.setAlpha(0.2);
        player.setTint(0x00ff00);

        // Effect lasts for 6 seconds
        scene.time.delayedCall(6000, () => {
            (scene as any).isAbductionActive = false;
            (scene as any).isUnbreakable = false;
            player.setAlpha(1);
            player.clearTint();
            (scene as any).createFloatingText(player.x, player.y - 40, "INTERVENTION CONCLUDED", '#00ff00', 20);
        });
    }

    static update(scene: Phaser.Scene, enemiesGroup: Phaser.Physics.Arcade.Group, boss: Phaser.Physics.Arcade.Sprite) {
        if (!(scene as any).isAbductionActive) return;

        // Pull enemies up
        enemiesGroup.children.each((enemy: any) => {
            if (enemy && enemy.active) {
                if (enemy.body) {
                    enemy.setVelocityY(-400); // Fast pull upwards
                    enemy.setVelocityX(0);
                    // Tint green to show they are being abducted
                    enemy.setTint(0x00ff00);
                }

                // If they go off the top of the screen, destroy them and give points
                if (enemy.y < -50) {
                    const ex = enemy.x;
                    const ey = enemy.y;
                    enemy.destroy();
                    (scene as any).score += 50;
                    if ((scene as any).scoreText) {
                        (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                    }
                    (scene as any).createFloatingText(ex, 50, "ABDUCTED!", '#00ff00', 15);
                }
            }
            return true;
        });

        // If boss is active, it doesn't get destroyed but gets pulled up slightly
        if (boss && boss.active && (scene as any).bossActive) {
             if (boss.body) {
                 boss.setVelocityY(-100);
                 boss.setTint(0x00ff00);
             }
        }
    }
}
