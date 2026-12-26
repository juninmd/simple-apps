import Phaser from 'phaser';

export class ArborealVisionService {
    static activate(scene: Phaser.Scene, player: any, cyanDrones: Phaser.Physics.Arcade.Group, magentaDrones: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isArborealVisionActive) return;

        (scene as any).isArborealVisionActive = true;
        (scene as any).createFloatingText(player.x, player.y - 40, "ARBOREAL VISION ACTIVATED!", '#00ffff', 25);
        scene.cameras.main.flash(300, 255, 255, 255);

        // Spawn Cyan Drone
        const cyanDrone = cyanDrones.get(player.x, player.y, 'wingman');
        if (cyanDrone) {
            cyanDrone.setActive(true);
            cyanDrone.setVisible(true);
            cyanDrone.setTint(0x00ffff);
            cyanDrone.setDepth(15);
            (cyanDrone as any).angleOffset = 0;
            (cyanDrone as any).lastFired = scene.time.now;
        }

        // Spawn Magenta Drone
        const magentaDrone = magentaDrones.get(player.x, player.y, 'wingman');
        if (magentaDrone) {
            magentaDrone.setActive(true);
            magentaDrone.setVisible(true);
            magentaDrone.setTint(0xff00ff);
            magentaDrone.setDepth(15);
            (magentaDrone as any).angleOffset = Math.PI;
            (magentaDrone as any).lastFired = scene.time.now;
        }

        scene.time.delayedCall(15000, () => {
            if (player && player.active) {
                (scene as any).isArborealVisionActive = false;
                (scene as any).createFloatingText(player.x, player.y - 40, "VISION FADES...", '#ffffff', 20);

                cyanDrones.children.each((drone: any) => {
                    if (drone.active) {
                        scene.tweens.add({
                            targets: drone,
                            alpha: 0,
                            duration: 1000,
                            onComplete: () => drone.destroy()
                        });
                    }
                    return true;
                });

                magentaDrones.children.each((drone: any) => {
                    if (drone.active) {
                        scene.tweens.add({
                            targets: drone,
                            alpha: 0,
                            duration: 1000,
                            onComplete: () => drone.destroy()
                        });
                    }
                    return true;
                });
            }
        });
    }

    static update(scene: Phaser.Scene, player: any, cyanDrones: Phaser.Physics.Arcade.Group, magentaDrones: Phaser.Physics.Arcade.Group, cyanLasers: Phaser.Physics.Arcade.Group, magentaLasers: Phaser.Physics.Arcade.Group, time: number) {
        if (!(scene as any).isArborealVisionActive) return;

        const radius = 60;
        const speed = 0.003;

        cyanDrones.children.each((drone: any) => {
            if (drone && drone.active) {
                drone.angleOffset += speed * scene.game.loop.delta;
                drone.x = player.x + Math.cos(drone.angleOffset) * radius;
                drone.y = player.y + Math.sin(drone.angleOffset) * radius;

                if (time > drone.lastFired) {
                    this.fireCyanLaser(scene, drone, cyanLasers);
                    drone.lastFired = time + 500; // Fire every 0.5 seconds
                }
            }
            return true;
        });

        magentaDrones.children.each((drone: any) => {
            if (drone && drone.active) {
                drone.angleOffset += speed * scene.game.loop.delta;
                drone.x = player.x + Math.cos(drone.angleOffset) * radius;
                drone.y = player.y + Math.sin(drone.angleOffset) * radius;

                if (time > drone.lastFired) {
                    this.fireMagentaLaserSpread(scene, drone, magentaLasers);
                    drone.lastFired = time + 800; // Fire every 0.8 seconds
                }
            }
            return true;
        });
    }

    private static fireCyanLaser(scene: Phaser.Scene, drone: any, cyanLasers: Phaser.Physics.Arcade.Group) {
        const laser = cyanLasers.get(drone.x, drone.y - 10, 'bullet');
        if (laser) {
            laser.setActive(true);
            laser.setVisible(true);
            laser.setTint(0x00ffff);
            laser.setVelocityY(-600);
            (laser as any).isCyanLaser = true;
        }
    }

    private static fireMagentaLaserSpread(scene: Phaser.Scene, drone: any, magentaLasers: Phaser.Physics.Arcade.Group) {
        const angles = [-15, 0, 15]; // Spread shot
        angles.forEach(angle => {
            const laser = magentaLasers.get(drone.x, drone.y - 10, 'bullet');
            if (laser) {
                laser.setActive(true);
                laser.setVisible(true);
                laser.setTint(0xff00ff);
                const velocityX = Math.sin(Phaser.Math.DegToRad(angle)) * 500;
                const velocityY = -Math.cos(Phaser.Math.DegToRad(angle)) * 500;
                laser.setVelocity(velocityX, velocityY);
                (laser as any).isMagentaLaser = true;
            }
        });
    }

    static hitEnemy(scene: Phaser.Scene, laser: any, enemy: any) {
        if (laser.active && enemy.active) {
            laser.destroy();
            enemy.destroy();
            (scene as any).score += 150;
            if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            (scene as any).createFloatingText(enemy.x, enemy.y, "CYAN STRIKE!", '#00ffff', 15);
            scene.cameras.main.shake(100, 0.01);
        }
    }

    static hitProjectile(scene: Phaser.Scene, laser: any, projectile: any) {
        if (laser.active && projectile.active) {
            laser.destroy();
            projectile.destroy();
            (scene as any).createFloatingText(projectile.x, projectile.y, "MAGENTA SHIELD!", '#ff00ff', 10);
        }
    }
}
