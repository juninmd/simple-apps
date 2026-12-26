import Phaser from 'phaser';

export class RebellionService {

    // 1. The Slicer's Leak (Hacker de Araraquara + Jedi Mind Trick)
    static activateMindTrick(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemiesGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y - 20, "THE SLICER'S LEAK!", '#00ff00', 30);
        scene.cameras.main.flash(300, 0, 255, 0);

        // Play sound if possible
        if ((scene as any).playSound) {
            (scene as any).playSound('powerup');
        }

        const wave = scene.add.circle(player.x, player.y, 10, 0x00ff00, 0.4);
        wave.setDepth(20);

        scene.tweens.add({
            targets: wave,
            scale: 40,
            alpha: 0,
            duration: 800,
            onUpdate: () => {
                const waveRadius = 10 * wave.scale;
                enemiesGroup.children.each((enemy: any) => {
                    if (enemy && enemy.active && !enemy.getData('isHacked') && !enemy.getData('isAlly')) {
                        const dist = Phaser.Math.Distance.Between(wave.x, wave.y, enemy.x, enemy.y);
                        if (dist <= waveRadius) {
                            this.hackEnemy(scene, enemy);
                        }
                    }
                    return true;
                });
            },
            onComplete: () => wave.destroy()
        });
    }

    private static hackEnemy(scene: Phaser.Scene, enemy: any) {
        enemy.setData('isHacked', true);
        enemy.setTint(0x00ff00);
        enemy.setVelocityY(-150);
        enemy.setFlipY(true);

        (scene as any).createFloatingText(enemy.x, enemy.y, "NARRATIVE FLIPPED!", '#00ff00', 14);

        enemy.hackedShootTimer = scene.time.addEvent({
            delay: 1000,
            loop: true,
            callback: () => {
                if (enemy && enemy.active && enemy.getData('isHacked')) {
                    if ((scene as any).bullets) {
                        const bullet = (scene as any).bullets.get(enemy.x, enemy.y - 20, 'bullet');
                        if (bullet) {
                            bullet.setActive(true);
                            bullet.setVisible(true);
                            bullet.setVelocityY(-400);
                            bullet.setTint(0x00ff00);
                        }
                    }
                } else {
                    if (enemy.hackedShootTimer) enemy.hackedShootTimer.remove();
                }
            }
        });
    }

    static updateHackedEnemies(scene: Phaser.Scene, enemiesGroup: Phaser.Physics.Arcade.Group) {
        enemiesGroup.children.each((enemy: any) => {
            if (enemy && enemy.active && enemy.getData('isHacked')) {
                if (enemy.y < -50) enemy.destroy();
            }
            return true;
        });
    }

    // 2. The Patriot Camp / Rebel Base Force Field
    static deployRebelCamp(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, campsGroup: Phaser.Physics.Arcade.Group) {
        const camp = campsGroup.get(player.x, scene.scale.height - 30, 'rebel_tent');
        if (camp) {
            camp.setActive(true);
            camp.setVisible(true);
            camp.setDepth(5);

            (scene as any).createFloatingText(camp.x, camp.y - 50, "REBEL CAMP ESTABLISHED!", '#00ffff', 25);

            // Force Field Aura
            const aura = scene.add.circle(camp.x, camp.y, 150, 0x00ffff, 0.2);
            aura.setStrokeStyle(2, 0x00ffff, 0.8);
            aura.setDepth(4);
            camp.setData('aura', aura);

            // Pulsing effect
            scene.tweens.add({
                targets: aura,
                alpha: 0.4,
                duration: 1000,
                yoyo: true,
                repeat: -1
            });

            scene.time.delayedCall(15000, () => {
                if (camp && camp.active) {
                    (scene as any).createFloatingText(camp.x, camp.y - 50, "CAMP CLEARED BY THE EMPIRE!", '#ff0000', 20);
                    aura.destroy();
                    camp.destroy();
                }
            });
        }
    }

    static updateRebelCamps(scene: Phaser.Scene, campsGroup: Phaser.Physics.Arcade.Group, enemiesGroup: Phaser.Physics.Arcade.Group, projectilesGroups: Phaser.Physics.Arcade.Group[]) {
        campsGroup.children.each((camp: any) => {
            if (camp && camp.active) {
                const aura = camp.getData('aura');
                if (aura) {
                    const radius = 150;

                    // Destroy enemy projectiles
                    projectilesGroups.forEach(group => {
                        if (!group) return;
                        group.children.each((proj: any) => {
                            if (proj && proj.active) {
                                if (Phaser.Math.Distance.Between(camp.x, camp.y, proj.x, proj.y) <= radius) {
                                    proj.destroy();
                                    const pop = scene.add.circle(proj.x, proj.y, 5, 0x00ffff);
                                    scene.tweens.add({ targets: pop, scale: 3, alpha: 0, duration: 200, onComplete: () => pop.destroy() });
                                }
                            }
                            return true;
                        });
                    });

                    // Slow down enemies
                    enemiesGroup.children.each((enemy: any) => {
                        if (enemy && enemy.active && !enemy.getData('isHacked') && !enemy.getData('isAlly')) {
                            if (Phaser.Math.Distance.Between(camp.x, camp.y, enemy.x, enemy.y) <= radius) {
                                if (!enemy.getData('isSlowed')) {
                                    enemy.setData('isSlowed', true);
                                    enemy.setData('originalVelocityY', enemy.body.velocity.y);
                                    enemy.setVelocityY(enemy.body.velocity.y * 0.2); // Slow down to 20%
                                    enemy.setTint(0x00ffff);
                                }
                            } else {
                                if (enemy.getData('isSlowed')) {
                                    enemy.setData('isSlowed', false);
                                    enemy.setVelocityY(enemy.getData('originalVelocityY') || 200);
                                    enemy.clearTint();
                                }
                            }
                        }
                        return true;
                    });
                }
            }
            return true;
        });
    }
}
