import Phaser from 'phaser';

export class InfiniteLedgerService {
    static activateLedger(scene: Phaser.Scene, player: any, auditDronesGroup: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;

        anyScene.createFloatingText(player.x, player.y - 40, "UNLIMITED LEDGER!", '#ffd700', 30);
        scene.cameras.main.flash(500, 255, 215, 0); // Gold flash

        player.setTint(0xffd700);
        anyScene.isInvulnerable = true; // Optional temporary invulnerability

        // Rapid omni-directional lasers for 7 seconds
        const laserEvent = scene.time.addEvent({
            delay: 100, // Very fast
            loop: true,
            callback: () => {
                if (!player.active) {
                    laserEvent.remove();
                    return;
                }
                // Fire in 8 directions
                const angles = [0, 45, 90, 135, 180, 225, 270, 315];
                angles.forEach(angle => {
                    const bullet = anyScene.bullets.get(player.x, player.y, 'bullet');
                    if (bullet) {
                        bullet.setActive(true);
                        bullet.setVisible(true);
                        bullet.setTint(0xffd700); // Gold bullets
                        scene.physics.velocityFromAngle(angle, 800, bullet.body.velocity);
                    }
                });
            }
        });

        // After 7 seconds, end the buff and spawn Audit Drones
        scene.time.delayedCall(7000, () => {
            laserEvent.remove();
            if (player && player.active) {
                player.clearTint();
                anyScene.isInvulnerable = false;

                anyScene.createFloatingText(player.x, player.y - 40, "AUDIT PROTOCOL ACTIVE!", '#ff0000', 30);
                scene.cameras.main.shake(500, 0.05);

                // Spawn massive wave of Audit Drones
                for (let i = 0; i < 5; i++) {
                    const spawnX = Phaser.Math.Between(0, scene.scale.width);
                    const spawnY = Phaser.Math.Between(-100, -20);
                    const drone = auditDronesGroup.get(spawnX, spawnY, 'audit_drone');

                    if (drone) {
                        drone.setActive(true);
                        drone.setVisible(true);
                        drone.body.enable = true;
                        drone.isAuditDrone = true;

                        // Time-to-live for drones
                        scene.time.delayedCall(10000, () => {
                            if (drone && drone.active) {
                                scene.tweens.add({
                                    targets: drone,
                                    alpha: 0,
                                    duration: 500,
                                    onComplete: () => drone.destroy()
                                });
                            }
                        });
                    }
                }
            }
        });
    }
}
