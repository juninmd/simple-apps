import Phaser from 'phaser';

export class BreachProtocolService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, swarmDrones: Phaser.Physics.Arcade.Group, stfProbes: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "BREACH PROTOCOL INITIATED!", '#ff0000', 35);
        scene.cameras.main.shake(500, 0.02);
        (scene as any).playSound('powerup');

        // Spawn riot drones
        for (let i = 0; i < 20; i++) {
            scene.time.delayedCall(i * 100, () => {
                const x = Phaser.Math.Between(20, scene.scale.width - 20);
                const drone = swarmDrones.get(x, scene.scale.height + 50, 'swarm_drone');
                if (drone) {
                    drone.setActive(true);
                    drone.setVisible(true);
                    drone.body.enable = true;
                    // Slightly erratic horizontal movement, pushing upwards strongly
                    drone.setVelocity(Phaser.Math.Between(-100, 100), Phaser.Math.Between(-500, -300));

                    // Wiggle tween
                    scene.tweens.add({
                        targets: drone,
                        angle: { from: -15, to: 15 },
                        duration: 200,
                        yoyo: true,
                        repeat: -1
                    });
                }
            });
        }

        // Backlash: Spawn STF Probes after the riot
        scene.time.delayedCall(5000, () => {
            (scene as any).createFloatingText(scene.scale.width / 2, 100, "SYSTEM BACKLASH!", '#ff0000', 30);
            for (let i = 0; i < 3; i++) {
                const x = (scene.scale.width / 4) * (i + 1);
                const probe = stfProbes.get(x, -50, 'stf_probe');
                if (probe) {
                    probe.setActive(true);
                    probe.setVisible(true);
                    probe.body.enable = true;
                    probe.setVelocityY(150);
                    // Add rotational tween
                    scene.tweens.add({
                        targets: probe,
                        angle: 360,
                        duration: 1000,
                        repeat: -1
                    });
                }
            }
        });
    }

    static update(scene: Phaser.Scene, stfProbes: Phaser.Physics.Arcade.Group, player: Phaser.Physics.Arcade.Sprite, time: number) {
        // Track the player with the backlash probes
        stfProbes.getChildren().slice().forEach((probe: any) => {
            if (probe.active && player.active) {
                // Steer towards player x position
                if (probe.x < player.x) {
                    probe.setVelocityX(Math.min(probe.body.velocity.x + 5, 100));
                } else if (probe.x > player.x) {
                    probe.setVelocityX(Math.max(probe.body.velocity.x - 5, -100));
                }

                // Despawn logic
                if (probe.y > scene.scale.height + 50) {
                    probe.destroy();
                }
            }
        });
    }

    static hitEnemy(scene: Phaser.Scene, drone: any, enemy: any) {
        if (drone.active && enemy.active) {
            drone.destroy();
            // Call the scene's hitEnemy method to properly handle score and destruction
            if (typeof (scene as any).hitEnemy === 'function') {
                (scene as any).hitEnemy(drone, enemy);
            } else {
                enemy.destroy();
            }

            // Optional explosion effect
            if (typeof (scene as any).createExplosion === 'function') {
                (scene as any).createExplosion(enemy.x, enemy.y);
            }
        }
    }
}
