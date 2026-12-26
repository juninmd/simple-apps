import Phaser from 'phaser';

export class AquaticVanguardService {
    static activate(scene: Phaser.Scene, player: any) {
        if ((scene as any).isAquaticMode) return;

        (scene as any).isAquaticMode = true;
        (scene as any).isUnbreakable = true; // Gives invincibility during the run

        // Visual Transformation
        player.setTexture('aqua_speeder');
        player.body.setSize(40, 60);

        (scene as any).createFloatingText(player.x, player.y, "AQUATIC VANGUARD PROTOCOL!", '#00aaff', 30);
        scene.cameras.main.flash(500, 0, 170, 255);

        // Water tint effect on camera
        (scene as any).waterTint = scene.add.rectangle(0, 0, scene.scale.width, scene.scale.height, 0x00aaff, 0.2)
            .setOrigin(0, 0)
            .setDepth(100);

        // Play engine sound if available, else just rely on visual

        // Timer to revert
        scene.time.delayedCall(12000, () => {
            if (player && player.active) {
                (scene as any).isAquaticMode = false;

                // Revert invincibility if no other mode is active
                if (!(scene as any).isTitanMode && !(scene as any).isHitchhiking && !(scene as any).isImponderable && !(scene as any).isImmortalMode && !(scene as any).isSpeederMode) {
                    (scene as any).isUnbreakable = false;
                }

                player.setTexture('player');
                player.body.setSize(50, 60); // Reset to default size

                if ((scene as any).waterTint) {
                    (scene as any).waterTint.destroy();
                }

                (scene as any).createFloatingText(player.x, player.y, "AQUATIC DEPLOYMENT CONCLUDED", '#aaffaa', 25);
            }
        });
    }

    static update(scene: Phaser.Scene, player: any, waterWakes: Phaser.Physics.Arcade.Group, time: number) {
        if (!(scene as any).isAquaticMode || !player.active) return;

        // Force forward (upward) movement
        player.setVelocityY(-150); // Constant upward drift

        // Spawn wakes periodically
        if (!player.getData('lastWakeTime') || time > player.getData('lastWakeTime')) {
            const wake = waterWakes.get(player.x, player.y + 30, 'water_wake');
            if (wake) {
                wake.setActive(true);
                wake.setVisible(true);
                wake.setAlpha(0.8);

                // Wake expands and fades out
                scene.tweens.add({
                    targets: wake,
                    scale: 3,
                    alpha: 0,
                    duration: 2000,
                    onComplete: () => {
                        if (wake.active) wake.destroy();
                    }
                });
            }
            player.setData('lastWakeTime', time + 150); // Spawn wake frequently
        }
    }

    static hitEnemyWithWake(scene: Phaser.Scene, wake: any, enemy: any) {
        if (wake.active && enemy.active) {
            enemy.destroy();
            (scene as any).score += 150;
            if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            (scene as any).createFloatingText(enemy.x, enemy.y, "WASHED AWAY!", '#00ffff');

            // Add a small splash effect
            const splash = scene.add.circle(enemy.x, enemy.y, 20, 0x00ffff, 0.6);
            scene.tweens.add({
                targets: splash,
                scale: 2,
                alpha: 0,
                duration: 300,
                onComplete: () => splash.destroy()
            });
        }
    }
}
