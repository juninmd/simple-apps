import Phaser from 'phaser';

export class DiplomaticAsylumService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, diplomatDrones: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;
        if (anyScene.isSeekingAsylum || anyScene.isExiled || anyScene.isGatorMode || anyScene.isSpeederMode) return;

        anyScene.isSeekingAsylum = true;
        anyScene.isUnbreakable = true;
        anyScene.isSilenced = true; // Cannot shoot

        // Stop player movement
        player.setVelocity(0, 0);

        anyScene.createFloatingText(player.x, player.y - 40, "DIPLOMATIC ASYLUM!", '#00ff00', 30);
        scene.cameras.main.flash(300, 255, 255, 255);

        // Spawn shield
        const shield = scene.add.sprite(player.x, player.y, 'embassy_shield');
        shield.setDepth(player.depth + 1);
        shield.setAlpha(0.8);
        anyScene.activeEmbassyShield = shield;

        // Shield pulse effect
        scene.tweens.add({
            targets: shield,
            scaleX: 1.1,
            scaleY: 1.1,
            alpha: 0.5,
            duration: 800,
            yoyo: true,
            repeat: -1
        });

        // Spawn diplomat drones
        const droneCount = 2;
        for (let i = 0; i < droneCount; i++) {
            const drone = diplomatDrones.get(player.x, player.y, 'diplomat_drone');
            if (drone) {
                drone.setActive(true);
                drone.setVisible(true);
                drone.body.enable = true;
                (drone as any).angleOffset = (i * Math.PI * 2) / droneCount;
            }
        }

        // Score tick event
        const scoreEvent = scene.time.addEvent({
            delay: 1000,
            repeat: 4, // 5 ticks total
            callback: () => {
                if (anyScene.isSeekingAsylum) {
                    anyScene.score += 100;
                    if (anyScene.scoreText) {
                        anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
                    }
                    anyScene.createFloatingText(player.x, player.y - 60, "+100 INT. SUPPORT", '#ffffff', 15);
                }
            }
        });

        // Revert after 4.8 seconds (2 nights)
        scene.time.delayedCall(4800, () => {
            if (player && player.active) {
                anyScene.isSeekingAsylum = false;
                if (!anyScene.isTitanMode && !anyScene.isHitchhiking && !anyScene.isImponderable) {
                    anyScene.isUnbreakable = false;
                }
                anyScene.isSilenced = false;

                shield.destroy();
                anyScene.activeEmbassyShield = null;

                // Drones fly away
                diplomatDrones.children.each((drone: any) => {
                    if (drone.active) {
                        drone.setVelocity(Phaser.Math.Between(-100, 100), -300);
                        scene.time.delayedCall(1000, () => {
                            if (drone.active) drone.destroy();
                        });
                    }
                    return true;
                });

                anyScene.createFloatingText(player.x, player.y, "ASYLUM CONCLUDED!", '#ff0000', 25);
            }
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, diplomatDrones: Phaser.Physics.Arcade.Group, time: number) {
        const anyScene = scene as any;
        if (anyScene.isSeekingAsylum) {
            // Keep player completely still
            player.setVelocity(0, 0);

            if (anyScene.activeEmbassyShield && anyScene.activeEmbassyShield.active) {
                anyScene.activeEmbassyShield.x = player.x;
                anyScene.activeEmbassyShield.y = player.y;
            }

            // Drones orbit the player
            diplomatDrones.children.each((drone: any) => {
                if (drone.active && !drone.body.velocity.y) {
                    const radius = 60;
                    const speed = 0.003;
                    const currentAngle = (time * speed) + (drone.angleOffset || 0);

                    const targetX = player.x + Math.cos(currentAngle) * radius;
                    const targetY = player.y + Math.sin(currentAngle) * radius;

                    drone.x = targetX;
                    drone.y = targetY;
                    drone.rotation = currentAngle + Math.PI / 2;
                }
                return true;
            });
        }
    }

    static hitEnemyProjectile(scene: Phaser.Scene, drone: Phaser.Physics.Arcade.Sprite, projectile: Phaser.Physics.Arcade.Sprite) {
        if (!drone.active || !projectile.active) return;

        projectile.destroy();
        (scene as any).createFloatingText(drone.x, drone.y, "VETOED!", '#ff0000', 12);

        scene.cameras.main.flash(100, 255, 0, 0);
    }
}
