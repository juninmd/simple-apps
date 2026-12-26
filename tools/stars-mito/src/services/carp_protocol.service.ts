import Phaser from 'phaser';

export class CarpProtocolService {
    static activateProtocol(scene: Phaser.Scene, player: any, monCarps: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y, "GOLDEN CARP PROTOCOL!", '#ffa500', 30);

        // Spawn the companion carp
        const carp = monCarps.get(player.x, player.y - 50, 'mon_carp');
        if (carp) {
            carp.setActive(true);
            carp.setVisible(true);

            // Allow physics and custom variables
            carp.body.enable = true;
            carp.setData('eaten_projectiles', 0);
            carp.setData('is_bursting', false);

            // Give it some floaty movement around the player using a simple update function
            const updateEvent = scene.time.addEvent({
                delay: 16, // ~60fps
                loop: true,
                callback: () => {
                    if (!carp.active) {
                        updateEvent.remove();
                        return;
                    }
                    if (carp.getData('is_bursting')) {
                        return;
                    }

                    // Orbit/follow the player
                    if (player && player.active) {
                        const targetX = player.x;
                        const targetY = player.y - 60; // Keep it slightly above the player

                        // Lerp towards the target position for smooth following
                        carp.x += (targetX - carp.x) * 0.05;
                        carp.y += (targetY - carp.y) * 0.05;

                        // Small bobbing effect
                        carp.y += Math.sin(scene.time.now / 300) * 2;
                    }
                }
            });
        }
    }

    static handleCarpEatsProjectile(scene: Phaser.Scene, carp: any, projectile: any, goldenCredits: Phaser.Physics.Arcade.Group) {
        if (!carp.active || carp.getData('is_bursting')) return;

        // Destroy the enemy projectile
        projectile.destroy();

        // Increment eaten counter
        let eaten = carp.getData('eaten_projectiles') || 0;
        eaten++;
        carp.setData('eaten_projectiles', eaten);

        (scene as any).createFloatingText(carp.x, carp.y, "*GULP*", '#ffffff', 16);

        // Slight scale increase to show it getting full
        carp.setScale(1 + (eaten * 0.1));

        if (eaten >= 5) {
            this.burstCarp(scene, carp, goldenCredits);
        }
    }

    static burstCarp(scene: Phaser.Scene, carp: any, goldenCredits: Phaser.Physics.Arcade.Group) {
        carp.setData('is_bursting', true);

        // Freeze movement briefly and flash
        carp.body.setVelocity(0, 0);

        // Flash animation
        scene.tweens.add({
            targets: carp,
            alpha: 0,
            duration: 100,
            yoyo: true,
            repeat: 5,
            onComplete: () => {
                // Burst effect
                (scene as any).createFloatingText(carp.x, carp.y, "OVERSTUFFED!", '#ff0000', 24);

                // Spawn coins
                for (let i = 0; i < 10; i++) {
                    const credit = goldenCredits.get(carp.x, carp.y, 'golden_credit');
                    if (credit) {
                        credit.setActive(true);
                        credit.setVisible(true);
                        credit.body.enable = true;

                        // Burst outward in random directions
                        const angle = Math.random() * Math.PI * 2;
                        const speed = Phaser.Math.Between(100, 250);
                        credit.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);

                        // Give them some gravity or downward drift eventually
                        credit.setGravityY(50);
                    }
                }

                // Clean up carp
                carp.setActive(false);
                carp.setVisible(false);
                carp.body.enable = false;
                carp.setScale(1); // reset scale for object pooling
                carp.setData('eaten_projectiles', 0);
                carp.setData('is_bursting', false);
            }
        });
    }

    static handlePlayerCollectsCredit(scene: Phaser.Scene, player: any, credit: any) {
        if (!credit.active) return;

        credit.setActive(false);
        credit.setVisible(false);
        credit.body.enable = false;

        (scene as any).score += 50;
        if ((scene as any).scoreText) {
             (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }

        (scene as any).createFloatingText(credit.x, credit.y, "+50", '#ffd700', 16);
    }
}
