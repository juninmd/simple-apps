import Phaser from 'phaser';

export class SatelliteService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, broadcasterDrones: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isBroadcastingNetworkActive) return;

        (scene as any).isBroadcastingNetworkActive = true;
        (scene as any).createFloatingText(player.x, player.y, "BROADCASTING NETWORK ONLINE!", '#00ff00', 30);
        scene.cameras.main.flash(300, 0, 255, 0); // Flash green

        // Spawn 2 drones
        for (let i = 0; i < 2; i++) {
            const drone = broadcasterDrones.get(player.x, player.y);
            if (drone) {
                drone.setActive(true);
                drone.setVisible(true);
                drone.setDepth(15);
                drone.body.enable = true;
                (drone as any).angleOffset = i * Math.PI; // Opposite sides
                (drone as any).lastBroadcastTime = scene.time.now;
            }
        }

        // Timer to deactivate
        scene.time.delayedCall(15000, () => {
            (scene as any).isBroadcastingNetworkActive = false;
            broadcasterDrones.children.each((drone: any) => {
                if (drone && drone.active) {
                    scene.tweens.add({
                        targets: drone,
                        y: -100, // Fly away
                        duration: 1000,
                        onComplete: () => drone.destroy()
                    });
                }
                return true;
            });
            (scene as any).createFloatingText(player.x, player.y, "NETWORK DISCONNECTED", '#888888', 25);
        });
    }

    static update(scene: Phaser.Scene, broadcasterDrones: Phaser.Physics.Arcade.Group, broadcastWaves: Phaser.Physics.Arcade.Group, player: Phaser.Physics.Arcade.Sprite, time: number) {
        if (!(scene as any).isBroadcastingNetworkActive) return;

        broadcasterDrones.children.each((drone: any) => {
            if (drone.active && player.active) {
                // Orbit player
                const radius = 60;
                const speed = 0.003;
                drone.x = player.x + Math.cos(time * speed + drone.angleOffset) * radius;
                drone.y = player.y + Math.sin(time * speed + drone.angleOffset) * radius;

                // Fire broadcast wave
                if (time > drone.lastBroadcastTime + 2000) { // Every 2 seconds
                    drone.lastBroadcastTime = time;

                    const wave = broadcastWaves.get(drone.x, drone.y, 'broadcast_wave');
                    if (wave) {
                        wave.setActive(true);
                        wave.setVisible(true);
                        wave.setScale(0.1);
                        wave.setDepth(14);
                        wave.body.enable = true;

                        // Treat body as circle
                        wave.body.setCircle(48);

                        // Pulse effect
                        scene.tweens.add({
                            targets: wave,
                            scale: 3,
                            alpha: 0,
                            duration: 1000,
                            onUpdate: () => {
                                // Scale the physics body to match the visual scale
                                if(wave.body) {
                                    wave.body.setCircle(48 * wave.scale);
                                    // re-center body
                                    wave.body.setOffset(
                                        -(48 * wave.scale) + 50 * wave.scale,
                                        -(48 * wave.scale) + 50 * wave.scale
                                    );
                                }
                            },
                            onComplete: () => {
                                wave.destroy();
                            }
                        });

                        // Play sound
                        (scene as any).playSound('shoot'); // Can use shoot or some other sound
                    }
                }
            }
            return true;
        });
    }

    static hitEnemy(scene: Phaser.Scene, wave: any, enemy: any) {
        if (!wave.active || !enemy.active) return;

        // Push enemies back and damage them
        if (enemy.body) {
            const angle = Phaser.Math.Angle.Between(wave.x, wave.y, enemy.x, enemy.y);
            const force = 300;
            scene.physics.velocityFromAngle(Phaser.Math.RadToDeg(angle), force, enemy.body.velocity);
        }

        if (enemy.hp !== undefined) {
             enemy.hp -= 1;
             if (enemy.hp <= 0) {
                 enemy.destroy();
                 (scene as any).score += 50;
                 if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                 (scene as any).createFloatingText(enemy.x, enemy.y, "CANCELED!", '#00ff00');
             } else {
                 enemy.setTint(0x00ff00);
                 scene.time.delayedCall(100, () => { if(enemy.active) enemy.clearTint(); });
             }
        } else {
            enemy.destroy();
            (scene as any).score += 50;
            if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            (scene as any).createFloatingText(enemy.x, enemy.y, "CANCELED!", '#00ff00');
        }
    }

    static hitProjectile(scene: Phaser.Scene, wave: any, projectile: any) {
        if (!wave.active || !projectile.active) return;
        projectile.destroy();
        (scene as any).createFloatingText(projectile.x, projectile.y, "SILENCED", '#00ff00', 12);
    }
}
