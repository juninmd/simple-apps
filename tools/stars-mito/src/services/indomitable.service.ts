import Phaser from 'phaser';

export class IndomitableService {

    // "Imbrochável, Incomível, Imorrível"
    static triggerIndomitableCore(scene: Phaser.Scene, player: any) {
        if ((scene as any).isGatorMode || (scene as any).isTitanMode) return;

        // Visuals
        scene.cameras.main.flash(500, 255, 255, 0); // Yellow flash
        (scene as any).createFloatingText(player.x, player.y - 40, "INDOMITABLE CORE!", '#ffd700', 30);
        player.setTint(0xffd700);

        // State Flags
        (scene as any).isUnbreakable = true; // Imorrível
        (scene as any).isLegendMode = true; // Imbrochável (fast fire rate, repels enemies on contact)

        // Visual Aura
        const aura = scene.add.circle(player.x, player.y, 60, 0xffd700, 0.3);
        scene.physics.add.existing(aura);

        const auraEvent = scene.time.addEvent({
            delay: 16,
            loop: true,
            callback: () => {
                if (!player.active) {
                    auraEvent.remove();
                    aura.destroy();
                    return;
                }
                aura.x = player.x;
                aura.y = player.y;

                // Repel nearby enemies (Incomível)
                (scene as any).enemies.getChildren().forEach((enemy: any) => {
                    if (enemy.active) {
                        const dist = Phaser.Math.Distance.Between(player.x, player.y, enemy.x, enemy.y);
                        if (dist < 80) {
                            const angle = Phaser.Math.Angle.Between(player.x, player.y, enemy.x, enemy.y);
                            scene.physics.velocityFromAngle(angle * Phaser.Math.RAD_TO_DEG, 500, enemy.body.velocity);
                            (scene as any).createFloatingText(enemy.x, enemy.y, "REPELLED!", '#ff0000', 16);
                        }
                    }
                });
            }
        });

        scene.time.delayedCall(15000, () => {
            if (player && player.active) {
                if (!(scene as any).isTitanMode && !(scene as any).isHitchhiking) {
                    player.clearTint();
                    (scene as any).isUnbreakable = false;
                }
                (scene as any).isLegendMode = false;
                (scene as any).createFloatingText(player.x, player.y - 40, "CORE DEPLETED", '#aaaaaa', 20);
            }
            auraEvent.remove();
            aura.destroy();
        });
    }

    // "Joias Contrababandeadas" and "Receita Federal"
    static triggerSmuggledJewel(scene: Phaser.Scene, player: any, auditDronesGroup: Phaser.Physics.Arcade.Group) {
        // Massive reward
        (scene as any).score += 5000;
        if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        (scene as any).creditsScore += 5000;
        if ((scene as any).creditsText) (scene as any).creditsText.setText(`CREDITS: ${(scene as any).creditsScore}`);

        (scene as any).createFloatingText(player.x, player.y - 40, "SMUGGLED JEWELS!", '#00ffff', 30);
        scene.cameras.main.flash(300, 0, 255, 255);

        // Spawn Audit Drone (Receita Federal) to chase player
        const droneX = player.x > scene.scale.width / 2 ? 0 : scene.scale.width;
        const drone = auditDronesGroup.get(droneX, 100, 'audit_drone');

        if (drone) {
            drone.setActive(true);
            drone.setVisible(true);
            drone.body.enable = true;
            (drone as any).isAuditDrone = true;

            (scene as any).createFloatingText(drone.x, drone.y + 40, "AUDIT PROTOCOL ACTIVE!", '#ff0000', 25);

            // Audit Drone logic is handled in the main update loop, but we destroy it after 10s
            scene.time.delayedCall(10000, () => {
                if (drone && drone.active) {
                    scene.tweens.add({
                        targets: drone,
                        alpha: 0,
                        duration: 500,
                        onComplete: () => drone.destroy()
                    });
                    (scene as any).createFloatingText(player.x, player.y, "AUDIT EVADED!", '#00ff00', 20);
                }
            });
        }
    }

    static updateAuditDrones(scene: Phaser.Scene, auditDronesGroup: Phaser.Physics.Arcade.Group, player: any) {
        auditDronesGroup.children.each((drone: any) => {
            if (drone && drone.active) {
                // Chase the player
                scene.physics.moveToObject(drone, player, 150);

                // Sway
                drone.rotation = Math.sin(scene.time.now / 200) * 0.2;
            }
            return true;
        });
    }

    static hitAuditDrone(scene: Phaser.Scene, player: any, drone: any) {
        if ((scene as any).isExiled) return; // Intangible

        // Confiscate credits/score
        (scene as any).score = Math.max(0, (scene as any).score - 5000);
        if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        (scene as any).creditsScore = Math.max(0, (scene as any).creditsScore - 5000);
        if ((scene as any).creditsText) (scene as any).creditsText.setText(`CREDITS: ${(scene as any).creditsScore}`);

        (scene as any).createFloatingText(player.x, player.y, "ASSETS CONFISCATED!", '#ff0000', 30);
        scene.cameras.main.shake(300, 0.05);

        drone.destroy();
    }
}
