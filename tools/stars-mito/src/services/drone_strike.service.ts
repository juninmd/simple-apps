import Phaser from 'phaser';

export class DroneStrikeService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, orbitalBeams: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;
        if (anyScene.isOrbitalTargetingActive) return;

        anyScene.isOrbitalTargetingActive = true;

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y - 40, "ORBITAL TARGETING ACTIVE!", '#ff0000', 30);
        }
        scene.cameras.main.flash(300, 255, 0, 0);

        // Create a reticle graphic that follows the player
        const reticle = scene.add.graphics();
        reticle.lineStyle(2, 0xff0000, 1);
        reticle.strokeCircle(0, 0, 40);
        reticle.moveTo(0, -50); reticle.lineTo(0, -30);
        reticle.moveTo(0, 50); reticle.lineTo(0, 30);
        reticle.moveTo(-50, 0); reticle.lineTo(-30, 0);
        reticle.moveTo(50, 0); reticle.lineTo(30, 0);

        // Reticle spins
        scene.tweens.add({
            targets: reticle,
            angle: 360,
            duration: 2000,
            repeat: -1
        });

        // Event to make reticle follow player and occasionally fire beam
        const targetingEvent = scene.time.addEvent({
            delay: 16, // roughly 60fps update
            loop: true,
            callback: () => {
                if (player && player.active) {
                    reticle.x = player.x;
                    reticle.y = player.y;
                } else {
                    targetingEvent.remove();
                    reticle.destroy();
                }
            }
        });

        // Event to fire beams
        const firingEvent = scene.time.addEvent({
            delay: 2000, // Fire every 2 seconds
            repeat: 5,   // 6 shots total (12 seconds)
            callback: () => {
                if (player && player.active) {
                    this.fireBeam(scene, player.x, player.y, orbitalBeams);
                }
            }
        });

        // Cleanup after 12 seconds
        scene.time.delayedCall(12000, () => {
            if (anyScene.isOrbitalTargetingActive) {
                anyScene.isOrbitalTargetingActive = false;
                targetingEvent.remove();
                reticle.destroy();
                if (anyScene.createFloatingText) {
                    anyScene.createFloatingText(player.x, player.y - 40, "TARGETING OFFLINE", '#aaaaaa', 20);
                }
            }
        });
    }

    private static fireBeam(scene: Phaser.Scene, x: number, y: number, orbitalBeams: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;

        // Warning flash
        const warning = scene.add.circle(x, y, 60, 0xff0000, 0.3);
        scene.tweens.add({
            targets: warning,
            alpha: 0.8,
            yoyo: true,
            duration: 200,
            repeat: 2,
            onComplete: () => {
                warning.destroy();

                // Spawn beam
                const beam = orbitalBeams.get(x, y, 'orbital_beam');
                if (beam) {
                    beam.setActive(true);
                    beam.setVisible(true);
                    beam.setDepth(20);
                    // Beam is a temporary area-of-effect hitbox, not a moving projectile
                    beam.setVelocity(0, 0);
                    beam.body.enable = true;
                    // Slightly scale it up for effect
                    beam.setScale(2, 4);

                    scene.cameras.main.shake(200, 0.02);

                    // Destroy beam quickly
                    scene.time.delayedCall(500, () => {
                        if (beam && beam.active) {
                            scene.tweens.add({
                                targets: beam,
                                alpha: 0,
                                duration: 200,
                                onComplete: () => beam.destroy()
                            });
                        }
                    });
                }
            }
        });
    }

    static hitEnemy(scene: Phaser.Scene, beam: any, enemy: any) {
        if (beam.active && enemy.active) {
            enemy.destroy();
            const anyScene = scene as any;
            anyScene.score += 200;
            if (anyScene.scoreText) {
                anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
            }
            // Minor explosion effect
            const pop = scene.add.circle(enemy.x, enemy.y, 10, 0xff0000);
            scene.tweens.add({ targets: pop, scale: 3, alpha: 0, duration: 200, onComplete: () => pop.destroy() });
        }
    }
}
