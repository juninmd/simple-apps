import Phaser from 'phaser';

export class ForceAwakesService {
    static triggerAwakening(scene: any, player: Phaser.Physics.Arcade.Sprite) {
        // Visual effects for "The Awakening"
        scene.physics.pause();
        player.setTint(0xffd700); // Gold tint
        scene.cameras.main.flash(1000, 255, 255, 255);

        const text = scene.add.text(scene.scale.width / 2, scene.scale.height / 2, "THE AWAKENING...", { fontSize: '40px', color: '#ffd700', fontStyle: 'bold', stroke: '#000000', strokeThickness: 5 }).setOrigin(0.5);

        // Circular shockwave expanding outward
        const shockwave = scene.add.circle(player.x, player.y, 10, 0xffd700, 0.5);
        scene.physics.add.existing(shockwave);

        scene.tweens.add({
            targets: shockwave,
            scale: 50,
            alpha: 0,
            duration: 1500,
            onComplete: () => {
                shockwave.destroy();
                text.destroy();
                scene.physics.resume();

                // Clear all enemies, projectiles, and hazards visually (Force Push)
                const clearGroup = (group: Phaser.Physics.Arcade.Group) => {
                    group.children.each((child: any) => {
                        if (child && child.active) {
                            child.destroy();
                            scene.score += 50; // Give some points for the mass clear
                        }
                        return true;
                    });
                };

                clearGroup(scene.enemies);
                clearGroup(scene.fakeNewsGroup);
                clearGroup(scene.gavels);
                clearGroup(scene.taxOrbs);
                clearGroup(scene.rockets);
                clearGroup(scene.soundwaves);
                clearGroup(scene.disinfoPulses);

                // Give player temporary invincibility after reviving
                scene.isUnbreakable = true;
                player.clearTint();
                scene.time.delayedCall(4000, () => {
                    scene.isUnbreakable = false;
                });

                if (scene.scoreText) scene.scoreText.setText(`SCORE: ${scene.score}`);
            }
        });

        return true; // Indicates awakening handled the death
    }
}