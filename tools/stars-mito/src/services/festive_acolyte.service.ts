import Phaser from 'phaser';

export class FestiveAcolyteService {
    public static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, droneGroup: Phaser.Physics.Arcade.Group) {
        if (!player || !player.active) return;

        const drone = droneGroup.get(player.x, player.y - 40, 'festive_acolyte');
        if (drone) {
            drone.setActive(true);
            drone.setVisible(true);
            drone.setDepth(15);

            // Stats
            (drone as any).angleOffset = 0;
            (drone as any).radius = 60;
            (drone as any).lastFired = scene.time.now;
            (drone as any).lifespan = scene.time.now + 12000; // Lives for 12 seconds

            // UI text effect
            const text = scene.add.text(drone.x, drone.y - 20, "FESTIVE ACOLYTE DEPLOYED!", {
                fontSize: '20px',
                color: '#ff0000',
                fontStyle: 'bold',
                stroke: '#ffffff',
                strokeThickness: 3
            }).setOrigin(0.5);
            scene.tweens.add({
                targets: text,
                y: text.y - 30,
                alpha: 0,
                duration: 1000,
                onComplete: () => text.destroy()
            });

            scene.cameras.main.flash(300, 255, 0, 0);
        }
    }

    public static update(scene: Phaser.Scene, droneGroup: Phaser.Physics.Arcade.Group, player: Phaser.Physics.Arcade.Sprite, time: number, delta: number, pulsesGroup: Phaser.Physics.Arcade.Group, enemiesGroup: Phaser.Physics.Arcade.Group) {
        if (!player || !player.active) return;

        droneGroup.children.each((droneObj: any) => {
            const drone = droneObj as Phaser.Physics.Arcade.Sprite;
            if (drone.active) {
                // Orbit mechanics
                (drone as any).angleOffset += 0.003 * delta;
                drone.x = player.x + Math.cos((drone as any).angleOffset) * (drone as any).radius;
                drone.y = player.y + Math.sin((drone as any).angleOffset) * (drone as any).radius;

                // Expiration
                if (time > (drone as any).lifespan) {
                    drone.destroy();
                    const text = scene.add.text(drone.x, drone.y, "ACOLYTE VANISHED!", { fontSize: '15px', color: '#ff0000' }).setOrigin(0.5);
                    scene.tweens.add({ targets: text, alpha: 0, y: text.y - 20, duration: 1000, onComplete: () => text.destroy() });
                }

                // Firing mechanics
                if (time > (drone as any).lastFired + 1500) { // Fires every 1.5s
                    this.firePulse(scene, drone, pulsesGroup, enemiesGroup);
                    (drone as any).lastFired = time;
                }
            }
            return true;
        });
    }

    private static firePulse(scene: Phaser.Scene, drone: Phaser.Physics.Arcade.Sprite, pulsesGroup: Phaser.Physics.Arcade.Group, enemiesGroup: Phaser.Physics.Arcade.Group) {
        // Find closest enemy to target
        let closestEnemy: Phaser.Physics.Arcade.Sprite | null = null;
        let minDistance = 500;

        enemiesGroup.children.each((enemyObj: any) => {
            const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
            if (enemy.active) {
                const dist = Phaser.Math.Distance.Between(drone.x, drone.y, enemy.x, enemy.y);
                if (dist < minDistance) {
                    minDistance = dist;
                    closestEnemy = enemy;
                }
            }
            return true;
        });

        const pulse = pulsesGroup.get(drone.x, drone.y, 'fallacy_pulse');
        if (pulse) {
            pulse.setActive(true);
            pulse.setVisible(true);
            pulse.body.enable = true;

            // Give it a special flag so we know it's an acolyte pulse
            (pulse as any).isAcolytePulse = true;

            if (closestEnemy) {
                scene.physics.moveToObject(pulse, closestEnemy, 300);
            } else {
                pulse.setVelocity(Phaser.Math.Between(-100, 100), -300);
            }

            // Pulse animation
            scene.tweens.add({
                targets: pulse,
                scale: { start: 0.5, end: 1.5 },
                alpha: { start: 1, end: 0.5 },
                duration: 1000,
                yoyo: true,
                repeat: -1
            });

            // Auto destroy pulse after a while
            scene.time.delayedCall(2000, () => {
                if (pulse && pulse.active) pulse.destroy();
            });
        }
    }

    public static hitEnemy(scene: Phaser.Scene, pulse: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite) {
        if (!pulse.active || !enemy.active) return;

        // Destroy the pulse
        pulse.destroy();

        // Stun and confuse the enemy instead of destroying them immediately
        enemy.setVelocity(0, 0); // Stop moving
        enemy.setTint(0xffa500); // Orange tint for confusion

        const text = scene.add.text(enemy.x, enemy.y - 20, "CONFUSED!", { fontSize: '15px', color: '#ffff00' }).setOrigin(0.5);
        scene.tweens.add({ targets: text, alpha: 0, y: text.y - 20, duration: 1000, onComplete: () => text.destroy() });

        // Enemy starts moving randomly
        scene.time.delayedCall(500, () => {
            if (enemy && enemy.active) {
                enemy.setVelocity(Phaser.Math.Between(-100, 100), Phaser.Math.Between(-100, 100));
            }
        });

        // Return to normal after some time
        scene.time.delayedCall(3000, () => {
             if (enemy && enemy.active) {
                 enemy.clearTint();
                 enemy.setVelocityY((scene as any).gameSpeed || 200); // Resume downward
             }
        });
    }
}
