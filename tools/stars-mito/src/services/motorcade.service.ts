import Phaser from 'phaser';

export class MotorcadeService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isMotorcadeActive) return;

        (scene as any).isMotorcadeActive = true;
        (scene as any).createFloatingText(player.x, player.y, "INFALLIBLE MOTORCADE!", '#00ffff', 35);
        scene.cameras.main.shake(300, 0.02);

        const formationSize = 5;
        const spacingX = 60;
        const spacingY = 40;
        const startY = scene.scale.height + 50;
        const centerX = player.x;

        // Spawn a V-formation of allied motociata units
        for (let i = 0; i < formationSize; i++) {
            // Calculate offsets for V-formation (0 is center, 1 is right, 2 is left, etc.)
            let offsetX = 0;
            let offsetY = 0;

            if (i > 0) {
                const row = Math.ceil(i / 2);
                const side = i % 2 === 0 ? -1 : 1;
                offsetX = row * spacingX * side;
                offsetY = row * spacingY;
            }

            const unit = scene.physics.add.sprite(centerX + offsetX, startY + offsetY, 'motociata_unit');
            unit.setDepth(player.depth - 1);
            unit.setVelocityY(-400); // Fly upwards fast

            // Add a slight horizontal sway to make them look like they're dodging
            scene.tweens.add({
                targets: unit,
                x: unit.x + Phaser.Math.Between(-20, 20),
                yoyo: true,
                repeat: -1,
                duration: Phaser.Math.Between(500, 800),
                ease: 'Sine.easeInOut'
            });

            // Make them fire green lasers upwards periodically
            const fireTimer = scene.time.addEvent({
                delay: 300,
                callback: () => {
                    if (unit && unit.active) {
                        const bullet = (scene as any).bullets.get(unit.x, unit.y - 10, 'bullet');
                        if (bullet) {
                            bullet.setActive(true);
                            bullet.setVisible(true);
                            bullet.body.reset(unit.x, unit.y - 10);
                            bullet.setVelocityY(-600);
                            bullet.setTint(0x00ff00); // Green laser
                        }
                    }
                },
                loop: true
            });

            // Add an overlap to destroy enemies upon collision (like a powerful shield)
            scene.physics.add.overlap(unit, (scene as any).enemies, (u: any, enemy: any) => {
                if (enemy.active) {
                    enemy.setActive(false); enemy.setVisible(false); enemy.body.enable = false; (scene as any).createExplosion(enemy.x, enemy.y);
                    (scene as any).score += 150;
                    if ((scene as any).scoreText) {
                        (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                    }
                    (scene as any).createFloatingText(enemy.x, enemy.y, "CRASHED!", '#00ffff');
                }
            });
            scene.physics.add.overlap(unit, (scene as any).crimsonLeviathans, (u: any, enemy: any) => {
                if (enemy.active) {
                    enemy.setActive(false); enemy.setVisible(false); enemy.body.enable = false; (scene as any).createExplosion(enemy.x, enemy.y);
                    (scene as any).score += 150;
                    if ((scene as any).scoreText) {
                        (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                    }
                    (scene as any).createFloatingText(enemy.x, enemy.y, "CRASHED!", '#00ffff');
                }
            });

            // Cleanup when off screen
            scene.time.delayedCall(4000, () => {
                if (unit && unit.active) {
                    fireTimer.remove();
                    unit.setActive(false); unit.setVisible(false); unit.body.enable = false;
                }
            });
        }

        scene.time.delayedCall(5000, () => {
            (scene as any).isMotorcadeActive = false;
        });
    }
}
