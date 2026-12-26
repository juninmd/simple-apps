import Phaser from 'phaser';

export class RestrainingBoltService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isRestrained) return;

        (scene as any).isRestrained = true;
        (scene as any).createFloatingText(player.x, player.y, "RESTRAINING BOLT ATTACHED!", '#ff0000', 30);
        scene.cameras.main.flash(300, 255, 0, 0);

        player.setMaxVelocity(100);
        player.setTint(0xff0000);

        // Blinking aura
        scene.tweens.add({
            targets: player,
            alpha: 0.5,
            duration: 300,
            yoyo: true,
            repeat: -1
        });

        // Legal Appeal Waves
        (scene as any).legalAppealTimer = scene.time.addEvent({
            delay: 1500,
            loop: true,
            callback: () => {
                if (player && player.active) {
                    const wave = scene.add.circle(player.x, player.y, 10, 0xff0000, 0.4);
                    wave.setDepth(20);

                    scene.tweens.add({
                        targets: wave,
                        scale: 25, // Expanding circle
                        alpha: 0,
                        duration: 800,
                        onComplete: () => wave.destroy()
                    });
                }
            }
        });

        scene.time.delayedCall(15000, () => {
            if (player && player.active) {
                (scene as any).isRestrained = false;
                player.setMaxVelocity(300); // Back to normal speed
                player.clearTint();
                scene.tweens.killTweensOf(player);
                player.setAlpha(1);

                if ((scene as any).legalAppealTimer) {
                    (scene as any).legalAppealTimer.remove();
                }

                (scene as any).createFloatingText(player.x, player.y, "BOLT REMOVED!", '#00ff00', 25);
            }
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, projectileGroups: Phaser.Physics.Arcade.Group[]) {
        if (!(scene as any).isRestrained || !player || !player.active) return;

        // Neutralize small projectiles nearby
        const radius = 250; // Max radius of the expanding circle

        projectileGroups.forEach(group => {
            if (!group) return;
            group.children.each((proj: any) => {
                if (proj && proj.active) {
                    if (Phaser.Math.Distance.Between(player.x, player.y, proj.x, proj.y) <= radius) {
                        proj.destroy();
                        const pop = scene.add.circle(proj.x, proj.y, 5, 0xff0000);
                        scene.tweens.add({ targets: pop, scale: 3, alpha: 0, duration: 200, onComplete: () => pop.destroy() });
                        (scene as any).score += 5;
                        if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                    }
                }
                return true;
            });
        });
    }
}
