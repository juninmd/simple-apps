import Phaser from 'phaser';

export class FlashDrivePurgeService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, projectileGroups: Phaser.Physics.Arcade.Group[]) {
        const gameScene = scene as any;

        if (gameScene.createFloatingText) {
            gameScene.createFloatingText(player.x, player.y - 40, "BUNKER DATA PURGE!", '#00ffff', 30);
        }
        scene.cameras.main.flash(800, 255, 255, 255); // Massive white flash

        // Grant massive score
        gameScene.score += 1000;
        if (gameScene.scoreText) {
            gameScene.scoreText.setText(`SCORE: ${gameScene.score}`);
        }

        // Destroy all projectiles on screen
        projectileGroups.forEach(group => {
            if (!group) return;
            group.getChildren().slice().forEach((proj: any) => {
                if (proj && proj.active) {
                    // Create small explosion where the projectile was
                    const explosion = scene.add.circle(proj.x, proj.y, 10, 0x00ffff);
                    scene.tweens.add({
                        targets: explosion,
                        scale: 3,
                        alpha: 0,
                        duration: 300,
                        onComplete: () => explosion.destroy()
                    });

                    proj.destroy();
                }
            });
        });
    }
}
