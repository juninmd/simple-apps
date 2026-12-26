import Phaser from 'phaser';

export class BurgerFlipperService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isBurgerFlipperMode) return;

        (scene as any).isBurgerFlipperMode = true;
        (scene as any).isUnbreakable = true;

        // Visual Transformation
        player.setTint(0xffaa00);

        if ((scene as any).createFloatingText) {
            (scene as any).createFloatingText(player.x, player.y, "AMBASSADOR INITIATION!", '#ffaa00', 30);
        }

        scene.cameras.main.flash(300, 255, 170, 0);

        // State properties
        (player as any).lastSpatulaTime = 0;

        // Visual effect aura
        const auraEmitter = scene.add.particles(0, 0, 'bullet', {
            speed: { min: 20, max: 50 },
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            lifespan: 800,
            tint: 0xffaa00,
            follow: player,
            emitting: true,
            quantity: 1
        });
        auraEmitter.setDepth(14);
        (player as any).flipperAura = auraEmitter;

        // Duration timer
        scene.time.delayedCall(12000, () => {
            if (player && player.active) {
                (scene as any).isBurgerFlipperMode = false;

                // Keep Unbreakable if other major states are active
                if (!(scene as any).isTitanMode && !(scene as any).isGatorMode && !(scene as any).isSpeederMode && !(scene as any).isHitchhiking && !(scene as any).isCarbonite && !(scene as any).isExiled) {
                    (scene as any).isUnbreakable = false;
                    player.clearTint();
                }

                if ((player as any).flipperAura) {
                    (player as any).flipperAura.destroy();
                }

                if ((scene as any).createFloatingText) {
                    (scene as any).createFloatingText(player.x, player.y, "DIPLOMACY ENDED!", '#cccccc', 20);
                }
            }
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, spatulasGroup: Phaser.Physics.Arcade.Group, time: number) {
        if (!(scene as any).isBurgerFlipperMode || !player.active) return;

        // Automatically fire bouncing spatulas
        if (time > (player as any).lastSpatulaTime) {
            const spatula = spatulasGroup.get(player.x, player.y - 30, 'thermal_spatula');
            if (spatula) {
                spatula.setActive(true);
                spatula.setVisible(true);
                spatula.body.enable = true;

                // Spatulas bounce off edges
                spatula.setBounce(1, 1);
                spatula.setCollideWorldBounds(true);

                // Shoot upwards with random horizontal spread
                const vx = Phaser.Math.Between(-300, 300);
                const vy = Phaser.Math.Between(-400, -600);
                spatula.setVelocity(vx, vy);

                // Add spin
                spatula.setAngularVelocity(Phaser.Math.Between(-300, 300));

                // Set lifespan so they don't bounce forever
                (spatula as any).lifespan = time + 4000;
            }

            // Fire rate
            (player as any).lastSpatulaTime = time + 400;
        }

        // Cleanup expired spatulas
        spatulasGroup.children.each((spatula: any) => {
            if (spatula && spatula.active) {
                if (time > (spatula as any).lifespan) {
                    spatula.destroy();
                }
            }
            return true;
        });
    }

    static hitEnemy(scene: Phaser.Scene, spatula: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite) {
        if (spatula.active && enemy.active) {
            // Penetrate and damage, don't destroy spatula immediately, let it bounce

            // Deal damage or destroy enemy
            if ((enemy as any).hp !== undefined) {
                (enemy as any).hp -= 3;
                if ((enemy as any).hp <= 0) {
                    if ((scene as any).hitEnemy) {
                        (scene as any).hitEnemy(spatula, enemy);
                    } else {
                        enemy.destroy();
                    }
                } else {
                    enemy.setTint(0xff0000);
                    scene.time.delayedCall(100, () => {
                        if (enemy.active) enemy.clearTint();
                    });
                }
            } else {
                if ((scene as any).hitEnemy) {
                    (scene as any).hitEnemy(spatula, enemy);
                } else {
                    enemy.destroy();
                }
            }

            // Visual impact
            if ((scene as any).createFloatingText) {
                (scene as any).createFloatingText(enemy.x, enemy.y, "GRILLED!", '#ff5500', 15);
            }

            // Add slight recoil to spatula, unless the scene's hitEnemy already used it up
            if (spatula.active) {
                spatula.body.velocity.y *= -0.8;
                spatula.body.velocity.x += Phaser.Math.Between(-100, 100);
            }
        }
    }
}
