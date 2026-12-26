import Phaser from 'phaser';

export class BarricadeService {
    static deployBarricade(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, barricadeGroup: Phaser.Physics.Arcade.Group) {
        scene.cameras.main.flash(300, 0, 255, 255);
        (scene as any).createFloatingText(player.x, player.y - 40, "THE VANGUARD BARRICADE!", '#00ffff', 25);

        const barricade = barricadeGroup.get(player.x, player.y);
        if (barricade) {
            barricade.setActive(true);
            barricade.setVisible(true);

            // It's just a circular region we use for overlaps
            // Since it's a blank sprite visually represented by graphics or particles, we add a circle body
            scene.physics.world.enable(barricade);
            const body = barricade.body as Phaser.Physics.Arcade.Body;
            body.setCircle(100);
            body.setOffset(-100, -100); // Center the body

            // Visual feedback - simple circle graphics that follows player
            const graphics = scene.add.graphics();
            graphics.lineStyle(4, 0x00ffff, 0.8);
            graphics.strokeCircle(0, 0, 100);

            // Particles for cheering
            const particles = scene.add.particles(0, 0, 'heart_like', {
                speed: { min: 50, max: 100 },
                angle: { min: 0, max: 360 },
                scale: { start: 0.5, end: 0 },
                alpha: { start: 1, end: 0 },
                lifespan: 1000,
                frequency: 100,
                blendMode: 'ADD'
            });

            // Store references to visual components to clean up later
            barricade.setData('graphics', graphics);
            barricade.setData('particles', particles);
            barricade.setData('player', player);

            scene.time.delayedCall(12000, () => {
                if (barricade.active) {
                    graphics.destroy();
                    particles.destroy();
                    barricade.destroy();
                    (scene as any).createFloatingText(player.x, player.y, "BARRICADE FADED", '#888888', 20);
                }
            });
        }
    }

    static updateBarricades(scene: Phaser.Scene, barricadeGroup: Phaser.Physics.Arcade.Group) {
        barricadeGroup.children.each((b: any) => {
            if (b.active) {
                const player = b.getData('player');
                if (player && player.active) {
                    b.x = player.x;
                    b.y = player.y;

                    const graphics = b.getData('graphics');
                    if (graphics) {
                        graphics.x = player.x;
                        graphics.y = player.y;
                    }

                    const particles = b.getData('particles');
                    if (particles) {
                        particles.setPosition(player.x, player.y);
                    }
                } else {
                    // Cleanup if player is gone
                    const graphics = b.getData('graphics');
                    if (graphics) graphics.destroy();
                    const particles = b.getData('particles');
                    if (particles) particles.destroy();
                    b.destroy();
                }
            }
            return true;
        });
    }

    static handleDeflection(scene: Phaser.Scene, barricade: Phaser.Physics.Arcade.Sprite, projectile: Phaser.Physics.Arcade.Image | Phaser.Physics.Arcade.Sprite) {
        if (!barricade.active || !projectile.active) return;

        // Don't reflect things that are already moving up (reflected or player bullets)
        if (projectile.body.velocity.y < 0) return;

        // Change velocity to bounce back up
        projectile.setVelocityY(-Math.abs(projectile.body.velocity.y) * 1.5); // Speed it up slightly

        // Randomize X velocity slightly for scatter effect
        projectile.setVelocityX(Phaser.Math.Between(-200, 200));

        // Mark it so it doesn't hurt player anymore and maybe tint it
        projectile.setTint(0x00ffff);
        projectile.setData('reflected', true);

        // Optional: Convert to 'golden_drop' style logic later if desired, but for now just reflect

        (scene as any).createFloatingText(projectile.x, projectile.y, "REFLECTED!", '#00ffff', 15);

        // Create a small impact effect
        scene.cameras.main.shake(50, 0.005);
    }
}
