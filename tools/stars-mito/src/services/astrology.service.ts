import Phaser from 'phaser';

export class AstrologyService {
    static activatePhilosopher(scene: Phaser.Scene, player: any, philosophersGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y, "THE ASTRAL GURU AWAKENS!", '#00ffff', 25);

        // Play sound if possible
        if ((scene as any).playSound) {
            (scene as any).playSound('powerup');
        }

        const philosopher = philosophersGroup.get(player.x, player.y, 'spectral_philosopher');

        if (philosopher) {
            philosopher.setActive(true);
            philosopher.setVisible(true);
            philosopher.setDepth(25);
            philosopher.body.enable = true;
            (philosopher as any).orbitAngle = 0;
            (philosopher as any).lastRefutation = scene.time.now;
            (philosopher as any).lastWisdom = scene.time.now;

            // Follow player in an orbit
            const orbitEvent = scene.time.addEvent({
                delay: 16, // ~60fps
                loop: true,
                callback: () => {
                    if (!player.active || !philosopher.active) {
                        orbitEvent.remove();
                        if (philosopher.active) philosopher.destroy();
                        return;
                    }

                    // Update orbit
                    (philosopher as any).orbitAngle += 0.05;
                    const radius = 80;
                    philosopher.x = player.x + Math.cos((philosopher as any).orbitAngle) * radius;
                    philosopher.y = player.y + Math.sin((philosopher as any).orbitAngle) * radius;

                    // Add subtle floating motion
                    philosopher.y += Math.sin(scene.time.now / 200) * 5;
                }
            });

            // Clean up after 15 seconds
            scene.time.delayedCall(15000, () => {
                orbitEvent.remove();
                if (philosopher && philosopher.active) {
                    (scene as any).createFloatingText(philosopher.x, philosopher.y, "RETURNING TO THE STARS...", '#00ffff', 20);

                    // Fade out
                    scene.tweens.add({
                        targets: philosopher,
                        alpha: 0,
                        duration: 1000,
                        onComplete: () => philosopher.destroy()
                    });
                }
            });
        }
    }

    static updatePhilosophers(
        scene: Phaser.Scene,
        philosophersGroup: Phaser.Physics.Arcade.Group,
        enemyProjectiles: Phaser.Physics.Arcade.Group[],
        coinsGroup: Phaser.Physics.Arcade.Group,
        time: number
    ) {
        philosophersGroup.children.each((philosopher: any) => {
            if (philosopher && philosopher.active) {
                // Periodically share "Wisdom"
                if (time - philosopher.lastWisdom > 3000) {
                    const quotes = [
                        "THE SHAPE IS FLAT",
                        "IGNORE THE MAINSTREAM",
                        "THE STARS ALIGN",
                        "REFUTE THE SYSTEM",
                        "COSMIC KNOWLEDGE",
                        "QUESTION EVERYTHING"
                    ];
                    const randomQuote = quotes[Phaser.Math.Between(0, quotes.length - 1)];
                    (scene as any).createFloatingText(philosopher.x, philosopher.y - 30, randomQuote, '#00ffff', 14);
                    philosopher.lastWisdom = time + Phaser.Math.Between(1000, 2000); // Wait another 4-5 seconds
                }

                // Periodically emit "Refutation Wave"
                if (time - philosopher.lastRefutation > 2000) {
                    this.emitRefutationWave(scene, philosopher, enemyProjectiles, coinsGroup);
                    philosopher.lastRefutation = time;
                }
            }
            return true;
        });
    }

    private static emitRefutationWave(
        scene: Phaser.Scene,
        philosopher: any,
        enemyProjectiles: Phaser.Physics.Arcade.Group[],
        coinsGroup: Phaser.Physics.Arcade.Group
    ) {
        // Visual wave
        const wave = scene.add.circle(philosopher.x, philosopher.y, 10, 0x00ffff, 0.5);
        wave.setDepth(24);

        scene.tweens.add({
            targets: wave,
            scale: 10, // Expands to radius 100
            alpha: 0,
            duration: 500,
            onComplete: () => wave.destroy()
        });

        const waveRadius = 100;

        // Convert nearby projectiles to score items
        enemyProjectiles.forEach(group => {
            if (group) {
                group.children.each((projectile: any) => {
                    if (projectile && projectile.active) {
                        const distance = Phaser.Math.Distance.Between(philosopher.x, philosopher.y, projectile.x, projectile.y);
                        if (distance <= waveRadius) {
                            // Turn into golden drop
                            const drop = coinsGroup.get(projectile.x, projectile.y, 'golden_drop');
                            if (drop) {
                                drop.setActive(true);
                                drop.setVisible(true);
                                drop.setVelocityY(100);
                                drop.body.enable = true;
                            }

                            // Visual indication of destruction/conversion
                            (scene as any).createFloatingText(projectile.x, projectile.y, "REFUTED!", '#00ffff', 12);
                            projectile.destroy();
                        }
                    }
                    return true;
                });
            }
        });
    }
}
