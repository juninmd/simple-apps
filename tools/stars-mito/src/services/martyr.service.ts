import Phaser from 'phaser';

export class MartyrService {
    public static hitPlayer(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, dagger: Phaser.Physics.Arcade.Sprite) {
        if (!dagger.active || !player.active) return;

        dagger.destroy();

        const gameScene = scene as any;
        if (gameScene.isUnbreakable || gameScene.isLegendMode || gameScene.isGatorMode || gameScene.isExiled) return;

        // Trigger Martyr's Awakening
        gameScene.isUnbreakable = true;
        gameScene.isLegendMode = true; // Use existing flag or create a new one for rapid fire

        player.setTint(0xffd700); // Golden tint

        const text = scene.add.text(player.x, player.y - 40, "MARTYR'S AWAKENING!", {
            fontSize: '30px',
            color: '#ff0000',
            fontStyle: 'bold',
            stroke: '#ffffff',
            strokeThickness: 4
        }).setOrigin(0.5);
        scene.tweens.add({
            targets: text,
            y: text.y - 50,
            alpha: 0,
            duration: 2000,
            onComplete: () => text.destroy()
        });

        scene.cameras.main.shake(500, 0.05);
        scene.cameras.main.flash(500, 255, 0, 0);

        // Dramatic pause
        scene.physics.pause();

        scene.time.delayedCall(1000, () => {
            scene.physics.resume();

            // Rapid fire and invincibility duration
            scene.time.delayedCall(8000, () => {
                if (player && player.active) {
                    player.clearTint();
                    gameScene.isUnbreakable = false;
                    gameScene.isLegendMode = false;
                    const text2 = scene.add.text(player.x, player.y - 20, "AURA FADED", { fontSize: '20px', color: '#ff0000' }).setOrigin(0.5);
                    scene.tweens.add({ targets: text2, alpha: 0, y: text2.y - 20, duration: 1000, onComplete: () => text2.destroy() });
                }
            });
        });
    }
}
