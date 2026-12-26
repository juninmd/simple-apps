import Phaser from 'phaser';

export class PrivatizationService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        (scene as any).createFloatingText(player.x, player.y, "UNLIMITED PRIVATIZATION!", '#ffff00', 30);
        scene.cameras.main.flash(300, 255, 255, 0);

        (scene as any).isPrivatizationActive = true;
        player.setTint(0xffff00);

        // Add aura visual
        if ((scene as any).privatizationAura) (scene as any).privatizationAura.destroy();
        const aura = scene.add.circle(player.x, player.y, 150, 0xffff00, 0.2);
        aura.setStrokeStyle(2, 0xffff00, 0.8);
        (scene as any).privatizationAura = aura;

        scene.time.delayedCall(10000, () => {
            if (player && player.active) {
                (scene as any).isPrivatizationActive = false;
                player.clearTint();
                if ((scene as any).privatizationAura) {
                    (scene as any).privatizationAura.destroy();
                }
            }
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemyGroups: Phaser.Physics.Arcade.Group[], time: number) {
        const aura = (scene as any).privatizationAura;
        if (!aura || !player.active) return;

        aura.setPosition(player.x, player.y);

        // Pulse effect
        aura.setAlpha(0.2 + Math.sin(time / 100) * 0.1);

        // Chain lightning logic
        if (!(scene as any).lastPrivatizationZap || time > (scene as any).lastPrivatizationZap) {
            let targetHit = false;

            for (const group of enemyGroups) {
                if (!group) continue;

                group.children.each((enemyObj) => {
                    const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
                    if (enemy.active) {
                        const distance = Phaser.Math.Distance.Between(player.x, player.y, enemy.x, enemy.y);
                        if (distance <= 150) { // Aura radius
                            // Zap enemy
                            enemy.destroy();
                            (scene as any).score += 200;
                            if ((scene as any).scoreText) {
                                (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                            }
                            (scene as any).createFloatingText(enemy.x, enemy.y, "SOLD!", '#ffff00', 20);

                            // Draw lightning line
                            const line = scene.add.line(0, 0, player.x, player.y, enemy.x, enemy.y, 0xffff00);
                            line.setOrigin(0, 0);
                            line.setLineWidth(3);
                            scene.tweens.add({
                                targets: line,
                                alpha: 0,
                                duration: 200,
                                onComplete: () => line.destroy()
                            });

                            targetHit = true;
                        }
                    }
                    return true;
                });
            }

            if (targetHit) {
                (scene as any).lastPrivatizationZap = time + 500; // Zap cooldown
            }
        }
    }
}
