import Phaser from 'phaser';

export class DiplomaticCargoService {
    static spawnEscort(scene: Phaser.Scene, escortGroup: Phaser.Physics.Arcade.Group) {
        // Spawn from left or right edge randomly
        const isLeft = Math.random() < 0.5;
        const startX = isLeft ? -50 : scene.scale.width + 50;

        // Spawn at random height near the top
        const startY = Phaser.Math.Between(50, 150);

        const escort = escortGroup.get(startX, startY, 'diplomatic_escort');
        if (!escort) return;

        escort.setActive(true);
        escort.setVisible(true);
        escort.setDepth(15);
        escort.setFlipX(!isLeft); // Face the direction it's moving

        // Fast horizontal movement
        const speedX = isLeft ? 250 : -250;

        if (!escort.body) {
            scene.physics.add.existing(escort);
        }

        escort.body.setAllowGravity(false);
        escort.setVelocity(speedX, 0);
        (escort as any).hp = 3;

        // Cleanup after it crosses the screen
        scene.time.delayedCall(8000, () => {
            if (escort && escort.active) {
                escort.destroy();
            }
        });

        if ((scene as any).createFloatingText) {
            (scene as any).createFloatingText(scene.scale.width / 2, startY + 40, "DIPLOMATIC ESCORT INBOUND", '#ffff00', 20);
        }
    }

    static hitEscort(scene: Phaser.Scene, escort: any, projectile: any, canistersGroup: Phaser.Physics.Arcade.Group) {
        if (!escort.active || !projectile.active) return;

        // Destroy projectile unless it's piercing
        if (!projectile.isTitanBeam && !projectile.isAstralBeam && !projectile.isFlashdrive) {
            projectile.destroy();
        }

        escort.hp -= 1;
        escort.setTint(0xff0000);
        scene.time.delayedCall(100, () => {
            if (escort.active) escort.clearTint();
        });

        if (escort.hp <= 0) {
            const x = escort.x;
            const y = escort.y;
            escort.destroy();

            // Explosion effect
            const explosion = scene.add.circle(x, y, 10, 0xffaa00);
            scene.tweens.add({
                targets: explosion,
                scale: 5,
                alpha: 0,
                duration: 300,
                onComplete: () => explosion.destroy()
            });

            // Drop the spice canister
            const canister = canistersGroup.get(x, y, 'spice_canister');
            if (canister) {
                canister.setActive(true);
                canister.setVisible(true);
                canister.setVelocityY(100);
                canister.setAngularVelocity(50);
                if ((scene as any).createFloatingText) {
                    (scene as any).createFloatingText(x, y - 20, "CONTRABAND DETECTED", '#ff0000', 15);
                }
            }
        }
    }

    static collectSpice(scene: Phaser.Scene, player: any, canister: any, customsGroup: Phaser.Physics.Arcade.Group) {
        if (!canister.active) return;

        canister.destroy();

        const anyScene = scene as any;

        // Spice Rush Buff
        anyScene.score += 3900; // 39kg allegory
        if (anyScene.scoreText) {
            anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
        }

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y, "SPICE RUSH! +3900", '#ffffff', 25);
        }

        // Apply temporary speed boost & visual effect
        player.setTint(0xffffff);
        const originalSpeed = anyScene.playerSpeed;
        anyScene.playerSpeed = 600; // Extreme speed

        // White dust trail
        const dustEmitter = scene.add.particles(0, 0, 'bullet', {
            speed: { min: -20, max: 20 },
            scale: { start: 0.5, end: 0 },
            lifespan: 400,
            blendMode: 'ADD',
            tint: 0xffffff,
            follow: player,
            emitting: true,
            quantity: 3
        });
        dustEmitter.setDepth(14);

        scene.time.delayedCall(8000, () => {
            if (player && player.active) {
                if (!anyScene.isStealthMode && !anyScene.isUnbreakable) player.clearTint();
                anyScene.playerSpeed = originalSpeed; // Reset to what it was
                dustEmitter.destroy();
                if (anyScene.createFloatingText) {
                    anyScene.createFloatingText(player.x, player.y, "SPICE RUSH ENDED", '#aaaaaa', 15);
                }
            } else {
                dustEmitter.destroy();
            }
        });

        // The consequence: Sector Customs (Spanish Authorities allegory)
        scene.cameras.main.flash(300, 255, 0, 0);
        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(scene.scale.width / 2, 50, "SECTOR CUSTOMS ALERTED!", '#ff0000', 30);
        }

        // Spawn 3 fast interceptors that track the player
        for (let i = 0; i < 3; i++) {
            const startX = scene.scale.width / 2 + (i - 1) * 100;
            const interceptor = customsGroup.get(startX, -50, 'drone_enforcer'); // Reusing a tough drone sprite
            if (interceptor) {
                interceptor.setActive(true);
                interceptor.setVisible(true);
                interceptor.setTint(0xff0000); // Red for customs
                (interceptor as any).hp = 4;
                (interceptor as any).isCustoms = true;

                scene.time.delayedCall(500, () => {
                    if (interceptor.active && player.active) {
                        scene.physics.moveToObject(interceptor, player, 300);
                        interceptor.rotation = Phaser.Math.Angle.Between(interceptor.x, interceptor.y, player.x, player.y) + Math.PI / 2;
                    }
                });
            }
        }
    }
}
