import Phaser from 'phaser';

export class RevisionismService {
    static activate(
        scene: Phaser.Scene,
        player: Phaser.Physics.Arcade.Sprite,
        enemyGroups: Phaser.Physics.Arcade.Group[]
    ) {
        // Find existing text float method if available
        if ((scene as any).createFloatingText) {
            (scene as any).createFloatingText(player.x, player.y, "HISTORICAL REVISIONISM!", '#ff00ff', 30);
        }

        // Apply a brief screen glitch effect
        scene.cameras.main.shake(500, 0.05);
        scene.cameras.main.flash(300, 255, 0, 255);

        // Transform active enemies into glitch fragments
        enemyGroups.forEach(group => {
            if (!group) return;
            group.getChildren().forEach((enemy: any) => {
                if (enemy.active) {
                    // Stop movement
                    enemy.setVelocity(0, 0);

                    // Change visual to glitch fragment
                    enemy.setTexture('glitch_fragment');
                    enemy.setTint(0xffffff); // Clear any previous tints

                    // Mark as glitched
                    enemy.setData('isGlitched', true);

                    // Add a floating animation
                    scene.tweens.add({
                        targets: enemy,
                        y: enemy.y - 50,
                        duration: 2000,
                        yoyo: true,
                        repeat: -1,
                        ease: 'Sine.easeInOut'
                    });

                    scene.tweens.add({
                        targets: enemy,
                        angle: 360,
                        duration: 3000,
                        repeat: -1
                    });
                }
            });
        });
    }

    static collectFragment(
        scene: Phaser.Scene,
        player: Phaser.Physics.Arcade.Sprite,
        fragment: Phaser.Physics.Arcade.Sprite
    ) {
        if (!fragment.getData('isGlitched')) return false;

        fragment.destroy();

        // Add to score
        if ((scene as any).score !== undefined) {
            (scene as any).score += 500;
            if ((scene as any).scoreText) {
                (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            }
        }

        if ((scene as any).createFloatingText) {
            (scene as any).createFloatingText(player.x, player.y, "+500 TRUTH", '#00ffff', 20);
        }

        return true;
    }
}
