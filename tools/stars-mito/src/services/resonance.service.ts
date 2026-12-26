import Phaser from 'phaser';

export class ResonanceService {
    static activate(scene: Phaser.Scene, player: any, dronesGroup: Phaser.Physics.Arcade.Group) {
        if (dronesGroup.countActive(true) > 0) return; // Already active

        (scene as any).createFloatingText(player.x, player.y, "RESONANCE ARRAY DEPLOYED!", '#ff00ff', 25);
        if ((scene as any).playSound) (scene as any).playSound('powerup');

        // Spawn 2 drones
        for (let i = 0; i < 2; i++) {
            const drone = dronesGroup.get(player.x, player.y, 'resonance_drone');
            if (drone) {
                drone.setActive(true);
                drone.setVisible(true);
                drone.setDepth(15);
                drone.body.enable = true;
                (drone as any).orbitAngle = i * Math.PI; // Opposite sides
            }
        }
    }

    static update(scene: Phaser.Scene, dronesGroup: Phaser.Physics.Arcade.Group, player: any, time: number, bullets: Phaser.Physics.Arcade.Group) {
        let isAnyActive = false;

        dronesGroup.children.each((drone: any) => {
            if (drone && drone.active) {
                isAnyActive = true;
                if (!player.active) {
                    drone.destroy();
                    return true;
                }

                // Update orbit
                (drone as any).orbitAngle += 0.05;
                const radius = 60;
                drone.x = player.x + Math.cos((drone as any).orbitAngle) * radius;
                drone.y = player.y + Math.sin((drone as any).orbitAngle) * radius;

                // Add floating bounce
                drone.y += Math.sin(time / 150) * 8;
            }
            return true;
        });

        return isAnyActive;
    }

    static fire(scene: Phaser.Scene, dronesGroup: Phaser.Physics.Arcade.Group, bullets: Phaser.Physics.Arcade.Group) {
        dronesGroup.children.each((drone: any) => {
             if (drone && drone.active) {
                 const bullet = bullets.get(drone.x, drone.y - 20, 'bullet');
                 if (bullet) {
                     bullet.setTexture('bullet');
                     bullet.setActive(true);
                     bullet.setVisible(true);
                     bullet.setVelocityY(-800);
                     bullet.setTint(0xff00ff); // Magenta resonance beam
                     (bullet as any).isFlashdrive = false;
                     (bullet as any).isTitanBeam = false;
                 }
             }
             return true;
        });
    }

    static triggerSacrifice(scene: Phaser.Scene, dronesGroup: Phaser.Physics.Arcade.Group, player: any, enemies: Phaser.Physics.Arcade.Group) {
        if (dronesGroup.countActive(true) === 0) return false;

        (scene as any).createFloatingText(player.x, player.y, "RESONANCE OVERLOAD!", '#ff00ff', 35);
        scene.cameras.main.flash(500, 255, 0, 255);
        scene.cameras.main.shake(300, 0.03);

        // Visual explosion
        const explosion = scene.add.circle(player.x, player.y, 10, 0xff00ff, 0.8);
        explosion.setDepth(20);
        scene.tweens.add({
            targets: explosion,
            scale: 20,
            alpha: 0,
            duration: 800,
            onComplete: () => explosion.destroy()
        });

        // Clear nearby enemies
        const explosionRadius = 300;
        enemies.children.each((enemy: any) => {
            if (enemy && enemy.active) {
                const dist = Phaser.Math.Distance.Between(player.x, player.y, enemy.x, enemy.y);
                if (dist < explosionRadius) {
                    if ((scene as any).hitEnemy) {
                        // Mock a projectile hit
                        (scene as any).hitEnemy({active: true, isTitanBeam: true, destroy: () => {}}, enemy);
                    } else {
                        enemy.destroy();
                    }
                }
            }
            return true;
        });

        // Destroy drones
        dronesGroup.clear(true, true);

        return true; // Indicates sacrifice occurred and player should be spared
    }
}