import Phaser from 'phaser';

export class HoloNetService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isHoloNetActive) return;

        (scene as any).isHoloNetActive = true;

        // Show the recording overlay
        if ((scene as any).recOverlay) {
            (scene as any).recOverlay.setVisible(true);
            (scene as any).recOverlay.setAlpha(0.5);
        }

        (scene as any).createFloatingText(player.x, player.y, "HOLO-NET LIVE: THE UNFILTERED TRUTH!", '#ff0000', 35);
        scene.cameras.main.flash(300, 255, 0, 0);

        // Timer to end the broadcast
        scene.time.delayedCall(10000, () => {
            (scene as any).isHoloNetActive = false;
            if ((scene as any).recOverlay) {
                (scene as any).recOverlay.setVisible(false);
            }

            // Clear tint from all enemies
            if ((scene as any).enemies) {
                (scene as any).enemies.children.each((enemy: any) => {
                    if (enemy.active) {
                        enemy.clearTint();
                    }
                    return true;
                });
            }

            (scene as any).createFloatingText(player.x, player.y, "BROADCAST ENDED", '#aaaaaa', 25);
        });
    }

    static update(scene: Phaser.Scene, enemiesGroup: Phaser.Physics.Arcade.Group) {
        if (!(scene as any).isHoloNetActive) return;

        enemiesGroup.children.each((enemy: any) => {
            if (enemy.active) {
                // The light of truth slows them down and damages them slightly over time (simulated by dropping score bytes)

                // Slow down enemies if they aren't already heavily slowed
                const currentVy = enemy.body.velocity.y;
                if (currentVy > 20) {
                     enemy.setVelocityY(currentVy * 0.95);
                }

                // Tint red to show they are being exposed
                enemy.setTint(0xff8888);

                // Throttle byte drops using a time property on the enemy
                const now = scene.time.now;
                if (!enemy.lastByteDropTime || now - enemy.lastByteDropTime > 1500) {
                    if (Math.random() > 0.5 && (scene as any).dataBytes) {
                        const byte = (scene as any).dataBytes.get(enemy.x, enemy.y, 'data_byte');
                        if (byte) {
                            byte.setActive(true);
                            byte.setVisible(true);
                            byte.setVelocityY(150);
                            byte.body.enable = true;
                        }
                    }
                    enemy.lastByteDropTime = now;
                }
            }
            return true;
        });
    }
}
