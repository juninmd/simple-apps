import Phaser from 'phaser';

export class HydroBypassService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, hydroRivers: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y - 40, "HYDRO-BYPASS PROTOCOL!", '#00aaff', 25);
        scene.cameras.main.flash(300, 0, 170, 255);

        (scene as any).isHydroBypassActive = true;

        // Create the river extending vertically down the screen
        // Positioned roughly in the middle, wide enough to provide a corridor
        const riverWidth = 120;
        const riverHeight = scene.scale.height;
        const xPos = scene.scale.width / 2;
        const yPos = scene.scale.height / 2;

        const river = hydroRivers.get(xPos, yPos, 'hydro_river') as Phaser.Physics.Arcade.Sprite;
        if (river) {
            river.setActive(true);
            river.setVisible(true);
            river.setAlpha(0.6);
            river.setDepth(1); // Keep it behind most objects
            river.setScale(riverWidth / 30, riverHeight / 30); // Base texture is 30x30
            river.body.enable = true;
            (river.body as Phaser.Physics.Arcade.Body).setSize(30, 30);

            // Add a visual ripple effect
            scene.tweens.add({
                targets: river,
                alpha: 0.3,
                duration: 500,
                yoyo: true,
                repeat: -1
            });
        }

        // River lasts for 8 seconds
        scene.time.delayedCall(8000, () => {
            (scene as any).isHydroBypassActive = false;

            // Fade out rivers and destroy
            hydroRivers.children.each((r: any) => {
                if (r && r.active) {
                    scene.tweens.add({
                        targets: r,
                        alpha: 0,
                        duration: 500,
                        onComplete: () => {
                            r.destroy();
                        }
                    });
                }
                return true;
            });

            if (player && player.active) {
                player.clearTint();
                (scene as any).createFloatingText(player.x, player.y - 40, "BYPASS DRAINED", '#00aaff', 20);
            }
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, hydroRivers: Phaser.Physics.Arcade.Group, enemiesGroup: Phaser.Physics.Arcade.Group) {
        if (!(scene as any).isHydroBypassActive) return;

        let playerInRiver = false;

        hydroRivers.children.each((riverObj: any) => {
            if (!riverObj.active) return true;
            const river = riverObj as Phaser.Physics.Arcade.Sprite;

            // Check if player is overlapping with the river bounds
            const riverBounds = river.getBounds();
            if (Phaser.Geom.Intersects.RectangleToRectangle(player.getBounds(), riverBounds)) {
                playerInRiver = true;

                // Boost player speed slightly by pulling them up
                // Limit the upward pull so they don't lose control
                if (player.body.velocity.y > -200) {
                     player.setVelocityY(player.body.velocity.y - 50);
                }

                // Heal/Invuln visual while in river
                player.setTint(0x00aaff);
            }

            // Push enemies up and away if they touch the river
            enemiesGroup.children.each((enemyObj: any) => {
                if (enemyObj && enemyObj.active && enemyObj.body) {
                    const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
                    if (Phaser.Geom.Intersects.RectangleToRectangle(enemy.getBounds(), riverBounds)) {
                        // Push them back up ("swept away by the current")
                        enemy.setVelocityY(-200);

                        // Push them slightly outward from the center
                        if (enemy.x < river.x) {
                            enemy.setVelocityX(-100);
                        } else {
                            enemy.setVelocityX(100);
                        }

                        // Optionally disable their ability to fire while tumbling in the river
                        (enemy as any).lastFired = scene.time.now + 1000;
                    }
                }
                return true;
            });

            return true;
        });

        // Manage player invulnerability state tied to being in the river
        if (playerInRiver) {
             (player as any).isRiverProtected = true;
        } else {
            if ((player as any).isRiverProtected) {
                (player as any).isRiverProtected = false;
                if (!(scene as any).isTitanMode && !(scene as any).isHitchhiking && !(scene as any).isImponderable) {
                    player.clearTint();
                }
            }
        }
    }
}
