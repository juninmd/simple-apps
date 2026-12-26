import Phaser from 'phaser';

export class ElderStatesmanService {
    static activateTruce(scene: Phaser.Scene, player: any, countGroup: Phaser.Physics.Arcade.Group, enemies: Phaser.Physics.Arcade.Group, projectilesGroups: Phaser.Physics.Arcade.Group[]) {
        const gameScene = scene as any;

        if (gameScene.isTruceActive) return;

        gameScene.isTruceActive = true;
        gameScene.isSilenced = true; // Player cannot shoot

        gameScene.cameras.main.flash(500, 100, 0, 100); // Purple/dark flash
        gameScene.createFloatingText(player.x, player.y - 40, "THE ELDER'S TRUCE!", '#800080', 25);
        gameScene.createFloatingText(player.x, player.y - 20, "HOSTILITIES SUSPENDED...", '#aaaaaa', 15);

        // Spawn Spectral Count
        const count = countGroup.get(player.x, player.y - 80, 'spectral_count');
        if (count) {
            count.setActive(true);
            count.setVisible(true);
            count.setDepth(20);
            count.setAlpha(0);

            scene.tweens.add({
                targets: count,
                alpha: 0.8,
                y: player.y - 100,
                duration: 1000,
                ease: 'Sine.easeOut'
            });

            // Float around player
            (count as any).followTarget = player;
        }

        // Pacify Enemies
        enemies.children.each((enemy: any) => {
            if (enemy && enemy.active) {
                enemy.setVelocityY(-50); // Drift away slowly
                enemy.setTint(0xaaaaaa); // Pacified tint
                enemy.setData('pacified', true);
            }
            return true;
        });

        // Clear projectiles
        projectilesGroups.forEach(group => {
            group.children.each((proj: any) => {
                if (proj && proj.active) {
                    proj.destroy();
                }
                return true;
            });
        });

        // End Truce
        scene.time.delayedCall(6000, () => {
            gameScene.isTruceActive = false;

            // Check if player is still silenced by other effects before un-silencing
            if (!gameScene.isVacationing) { // Avoid un-silencing if in vacation mode, or other modes could be added here if they silence
                gameScene.isSilenced = false;
            }

            gameScene.createFloatingText(player.x, player.y, "TRUCE ENDED", '#ff0000', 20);

            if (count) {
                scene.tweens.add({
                    targets: count,
                    alpha: 0,
                    duration: 1000,
                    onComplete: () => count.destroy()
                });
            }
        });
    }

    static update(scene: Phaser.Scene, countGroup: Phaser.Physics.Arcade.Group, enemies: Phaser.Physics.Arcade.Group) {
        const gameScene = scene as any;

        countGroup.children.each((count: any) => {
            if (count && count.active && count.followTarget) {
                // Hover above player
                const targetX = count.followTarget.x;
                const targetY = count.followTarget.y - 100;
                count.x += (targetX - count.x) * 0.05;
                count.y += (targetY - count.y) * 0.05 + Math.sin(scene.time.now / 300) * 0.5;
            }
            return true;
        });

        // Keep enemies drifting away if pacified
        if (gameScene.isTruceActive) {
            enemies.children.each((enemy: any) => {
                if (enemy && enemy.active && enemy.getData('pacified')) {
                    enemy.setVelocityY(-50);
                }
                return true;
            });
        }
    }
}
