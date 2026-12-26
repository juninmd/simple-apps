import Phaser from 'phaser';

export class EnergyFenceService {
    static activateFence(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).activeEnergyFence && (scene as any).activeEnergyFence.active) {
            return; // Only one fence at a time
        }

        scene.cameras.main.flash(300, 0, 255, 255);
        (scene as any).createFloatingText(player.x, player.y - 40, "THE ENERGY CERCADINHO!", '#00ffff', 25);

        // We use the energy_fence sprite as a base, but scale it to look like a wide shield
        const fence = scene.physics.add.sprite(player.x, player.y - 50, 'energy_fence');
        fence.setActive(true);
        fence.setVisible(true);
        fence.setDepth(15);
        fence.setScale(4, 1.5);
        fence.setAlpha(0.7);

        // Adjust body size
        fence.body.setSize(30, 10);
        fence.body.setOffset(0, 10);
        fence.body.enable = true;

        fence.setData('absorptionCount', 0);
        fence.setData('maxAbsorption', 5);

        (scene as any).activeEnergyFence = fence;

        // Auto destroy after 12 seconds
        scene.time.delayedCall(12000, () => {
            if (fence.active) {
                scene.tweens.add({
                    targets: fence,
                    alpha: 0,
                    duration: 500,
                    onComplete: () => {
                        fence.destroy();
                        if ((scene as any).activeEnergyFence === fence) {
                            (scene as any).activeEnergyFence = null;
                        }
                    }
                });
                (scene as any).createFloatingText(player.x, player.y, "FENCE DEPLETED", '#888888', 20);
            }
        });
    }

    static updateFence(scene: Phaser.Scene, fence: Phaser.Physics.Arcade.Sprite, player: Phaser.Physics.Arcade.Sprite) {
        if (fence.active && player.active) {
            // Smoothly follow above the player
            scene.physics.moveTo(fence, player.x, player.y - 60, 400);
        } else if (!player.active && fence.active) {
            fence.destroy();
            (scene as any).activeEnergyFence = null;
        }
    }

    static absorbProjectile(scene: Phaser.Scene, fence: Phaser.Physics.Arcade.Sprite, projectile: Phaser.Physics.Arcade.Sprite, enemiesGroup: Phaser.Physics.Arcade.Group) {
        if (!fence.active || !projectile.active) return;

        projectile.destroy();

        let count = fence.getData('absorptionCount') + 1;
        fence.setData('absorptionCount', count);

        // Visual feedback for absorption
        fence.setAlpha(1);
        scene.time.delayedCall(100, () => {
            if (fence.active) fence.setAlpha(0.7);
        });
        (scene as any).createFloatingText(projectile.x, projectile.y, "ABSORBED!", '#00ffff', 15);

        // Change color based on charge
        if (count >= 3) {
            fence.setTint(0xff00ff);
        }

        if (count >= fence.getData('maxAbsorption')) {
            // Unleash shockwave
            scene.cameras.main.flash(500, 255, 0, 255);
            (scene as any).createFloatingText(fence.x, fence.y, "TRUTH SHOCKWAVE!", '#ff00ff', 35);
            scene.cameras.main.shake(300, 0.03);

            let hitCount = 0;
            enemiesGroup.children.each((enemyObj: any) => {
                const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
                if (enemy.active) {
                    const dist = Phaser.Math.Distance.Between(fence.x, fence.y, enemy.x, enemy.y);
                    if (dist < 250) {
                        enemy.destroy();
                        hitCount++;
                    }
                }
                return true;
            });

            if (hitCount > 0) {
                (scene as any).score += hitCount * 200;
                if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            }

            fence.destroy();
            (scene as any).activeEnergyFence = null;
        }
    }
}
