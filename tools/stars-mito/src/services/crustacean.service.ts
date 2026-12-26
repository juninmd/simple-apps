import Phaser from 'phaser';

export class CrustaceanService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemiesGroups: Phaser.Physics.Arcade.Group[]) {
        if ((scene as any).isChoking) return;

        (scene as any).isChoking = true;
        (scene as any).isUnbreakable = true; // Protect player while choking
        (scene as any).isSilenced = true; // Cannot shoot

        // Stop player movement
        player.setVelocity(0, 0);

        (scene as any).createFloatingText(player.x, player.y - 40, "ENGINE CHOKE! (UNCHEWED SHRIMP)", '#ff0000', 25);
        scene.cameras.main.flash(300, 255, 0, 0);
        player.setTint(0xff0000);

        // Shake for 3 seconds
        scene.cameras.main.shake(3000, 0.01);

        scene.time.delayedCall(3000, () => {
            if (player && player.active) {
                // Recovery and shockwave
                (scene as any).isChoking = false;
                if (!(scene as any).isTitanMode && !(scene as any).isHitchhiking && !(scene as any).isImponderable && !(scene as any).isCarbonite && !(scene as any).isSpeederMode) {
                    (scene as any).isUnbreakable = false;
                }
                (scene as any).isSilenced = false;
                player.clearTint();

                (scene as any).createFloatingText(player.x, player.y, "OBSTRUCTION CLEARED!", '#00ff00', 30);
                scene.cameras.main.flash(500, 255, 255, 255);

                // Clear all enemies on screen
                enemiesGroups.forEach(group => group.children.each((enemy: any) => {
                    if (enemy && enemy.active) {
                        (scene as any).createExplosion(enemy.x, enemy.y);
                        enemy.destroy();
                        (scene as any).score += 50;
                    }
                    return true;
                }));

                if ((scene as any).scoreText) {
                    (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                }
            }
        });
    }

    static handleMovement(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isChoking) {
            // Force player to be still and twitch
            player.setVelocity(0, 0);
            player.x += Phaser.Math.Between(-2, 2);
            player.y += Phaser.Math.Between(-2, 2);
        }
    }
}
