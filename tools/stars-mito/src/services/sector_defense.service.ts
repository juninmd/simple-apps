import Phaser from 'phaser';

export class SectorDefenseService {
    static activate(scene: any, player: any, watchTurretsGroup: Phaser.Physics.Arcade.Group) {
        if (!player || !player.active) return;

        scene.createFloatingText(player.x, player.y - 40, "GATED COMMUNITY SECURED!", '#ffff00', 30);
        scene.cameras.main.flash(300, 255, 255, 0);

        for (let i = 0; i < 4; i++) {
            const turret = watchTurretsGroup.get(player.x, player.y, 'watch_turret');
            if (turret) {
                turret.setActive(true);
                turret.setVisible(true);
                turret.setDepth(15);
                turret.body.enable = true;

                (turret as any).orbitAngle = (Math.PI / 2) * i;
                (turret as any).orbitRadius = 80;
                (turret as any).lastFired = 0;
            }
        }

        scene.time.delayedCall(12000, () => {
            watchTurretsGroup.children.each((turret: any) => {
                if (turret.active) {
                    turret.destroy();
                }
                return true;
            });
            scene.createFloatingText(player.x, player.y - 40, "MILITIA PATROL ENDED.", '#888888', 20);
        });
    }

    static update(scene: any, watchTurretsGroup: Phaser.Physics.Arcade.Group, turretLasersGroup: Phaser.Physics.Arcade.Group, player: any, time: number) {
        if (!player || !player.active) return;

        watchTurretsGroup.children.each((turret: any) => {
            if (turret && turret.active) {
                // Orbit
                turret.orbitAngle += 0.05;
                const newX = player.x + Math.cos(turret.orbitAngle) * turret.orbitRadius;
                const newY = player.y + Math.sin(turret.orbitAngle) * turret.orbitRadius;

                turret.setPosition(newX, newY);
                turret.setRotation(turret.orbitAngle);

                // Fire
                if (time > turret.lastFired) {
                    const laser = turretLasersGroup.get(turret.x, turret.y, 'turret_laser');
                    if (laser) {
                        laser.setActive(true);
                        laser.setVisible(true);
                        laser.setRotation(turret.orbitAngle);

                        const speed = 400;
                        laser.setVelocity(Math.cos(turret.orbitAngle) * speed, Math.sin(turret.orbitAngle) * speed);

                        turret.lastFired = time + 600; // Fire rate
                    }
                }
            }
            return true;
        });

        turretLasersGroup.children.each((laser: any) => {
             if (laser && laser.active) {
                 if (laser.x < -50 || laser.x > scene.scale.width + 50 || laser.y < -50 || laser.y > scene.scale.height + 50) {
                     laser.destroy();
                 }
             }
             return true;
        });
    }

    static hitEnemy(scene: any, laser: any, enemy: any) {
        if (!laser.active || !enemy.active) return;

        laser.destroy();
        enemy.destroy();

        scene.score += 150 * (scene.isInvertedDimension ? 3 : 1);
        if (scene.scoreText) scene.scoreText.setText(`SCORE: ${scene.score}`);
        scene.createFloatingText(enemy.x, enemy.y, "NEUTRALIZED", '#ffff00');
    }
}
