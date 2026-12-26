import Phaser from 'phaser';

export class TelekineticService {
    static activatePhantomPen(scene: Phaser.Scene, player: any, kyberInk: any, pensGroup: Phaser.Physics.Arcade.Group) {
        kyberInk.destroy();

        (scene as any).createFloatingText(player.x, player.y, "PHANTOM PEN SUMMONED!", '#00ffff', 25);
        scene.cameras.main.flash(200, 0, 255, 255);

        const pen = pensGroup.get(player.x, player.y, 'phantom_pen');
        if (pen) {
            pen.setActive(true);
            pen.setVisible(true);
            pen.body.enable = true;
            pen.setDepth(15);
            (pen as any).isOrbiting = true;
            (pen as any).orbitAngle = 0;
            (pen as any).targetEnemy = null;
            (pen as any).attackTimer = 0;

            // Optional: particle trail
            // Optional: particle trail
            if (!(pen as any).trailEmitter) {
                (pen as any).trailEmitter = scene.add.particles(0, 0, 'bullet', {
                    speed: { min: 50, max: 100 },
                    scale: { start: 0.5, end: 0 },
                    blendMode: 'ADD',
                    lifespan: 300,
                    tint: 0x00ffff,
                    follow: pen,
                    emitting: true
                });
                (pen as any).trailEmitter.setDepth(14);
            } else {
                (pen as any).trailEmitter.start();
            }

            scene.time.delayedCall(12000, () => {
                if (pen && pen.active) {
                    if ((pen as any).trailEmitter) {
                        (pen as any).trailEmitter.stop();
                        (scene as any).time.delayedCall(300, () => (pen as any).trailEmitter.destroy());
                    }
                    pen.destroy();
                }
            });
        }
    }

    static updatePhantomPens(scene: Phaser.Scene, pensGroup: Phaser.Physics.Arcade.Group, player: any, enemiesGroup: Phaser.Physics.Arcade.Group, time: number) {
        pensGroup.children.each((pen: any) => {
            if (pen && pen.active && player && player.active) {
                if ((pen as any).isOrbiting) {
                    // Orbit the player
                    (pen as any).orbitAngle += 0.05;
                    const radius = 80;
                    pen.x = player.x + Math.cos((pen as any).orbitAngle) * radius;
                    pen.y = player.y + Math.sin((pen as any).orbitAngle) * radius;
                    pen.rotation = (pen as any).orbitAngle + Math.PI / 2;

                    // Look for target every second
                    if (time > (pen as any).attackTimer) {
                        const target = this.findClosestEnemy(scene, pen.x, pen.y, enemiesGroup, 400);
                        if (target) {
                            (pen as any).isOrbiting = false;
                            (pen as any).targetEnemy = target;
                            (pen as any).attackTimer = time + 2000; // Attack cooldown
                        } else {
                            (pen as any).attackTimer = time + 500; // Check again soon
                        }
                    }
                } else {
                    // Attacking target
                    if ((pen as any).targetEnemy && (pen as any).targetEnemy.active) {
                        scene.physics.moveToObject(pen, (pen as any).targetEnemy, 400);
                        // Point towards enemy
                        pen.rotation = Phaser.Math.Angle.Between(pen.x, pen.y, (pen as any).targetEnemy.x, (pen as any).targetEnemy.y) + Math.PI / 2;

                        // If it missed or passed, return to orbit after cooldown
                        if (time > (pen as any).attackTimer) {
                            (pen as any).isOrbiting = true;
                            (pen as any).targetEnemy = null;
                            (pen as any).attackTimer = time + 500;
                        }
                    } else {
                        // Enemy died or lost, return to orbit
                        (pen as any).isOrbiting = true;
                        (pen as any).targetEnemy = null;
                        (pen as any).attackTimer = time + 500;
                    }
                }
            }
            return true;
        });
    }

    private static findClosestEnemy(scene: Phaser.Scene, x: number, y: number, enemiesGroup: Phaser.Physics.Arcade.Group, range: number) {
        let closestDist = range;
        let closestEnemy = null;

        enemiesGroup.children.each((enemy: any) => {
            if (enemy && enemy.active && enemy.y > 0) {
                const dist = Phaser.Math.Distance.Between(x, y, enemy.x, enemy.y);
                if (dist < closestDist) {
                    closestDist = dist;
                    closestEnemy = enemy;
                }
            }
            return true;
        });

        // Also check boss
        if ((scene as any).bossActive && (scene as any).boss && (scene as any).boss.active) {
            const dist = Phaser.Math.Distance.Between(x, y, (scene as any).boss.x, (scene as any).boss.y);
            if (dist < closestDist) {
                closestEnemy = (scene as any).boss;
            }
        }

        return closestEnemy;
    }
}
