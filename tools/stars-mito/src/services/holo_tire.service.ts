import Phaser from 'phaser';

export class HoloTireService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, holoTires: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y - 40, "HOLO-TIRE DEPLOYED!", '#00ff00', 30);
        scene.cameras.main.flash(300, 0, 255, 0);

        const tire = holoTires.get(player.x, player.y - 20, 'holo_tire');
        if (tire) {
            tire.setActive(true);
            tire.setVisible(true);
            tire.body.enable = true;
            tire.setTint(0x00ff00);
            tire.setAlpha(0.6);
            tire.setVelocityY(-30); // Slowly rises

            // It acts as an autonomous drone
            (tire as any).lastNoteFired = scene.time.now;
        }
    }

    static updateTires(scene: Phaser.Scene, holoTires: Phaser.Physics.Arcade.Group, anthemNotes: Phaser.Physics.Arcade.Group, enemiesGroup: Phaser.Physics.Arcade.Group) {
        holoTires.children.each((tire: any) => {
            if (tire && tire.active) {
                // Periodically fire notes
                if (scene.time.now > tire.lastNoteFired + 800) {
                    const note = anthemNotes.get(tire.x, tire.y, 'anthem_note');
                    if (note) {
                        note.setActive(true);
                        note.setVisible(true);
                        note.body.enable = true;

                        // Find closest enemy
                        let closestEnemy: any = null;
                        let minDist = 600;
                        enemiesGroup.children.each((enemy: any) => {
                            if (enemy && enemy.active) {
                                const dist = Phaser.Math.Distance.Between(tire.x, tire.y, enemy.x, enemy.y);
                                if (dist < minDist) {
                                    minDist = dist;
                                    closestEnemy = enemy;
                                }
                            }
                            return true;
                        });

                        if (closestEnemy) {
                            scene.physics.moveToObject(note, closestEnemy, 300);
                        } else {
                            note.setVelocityY(-300);
                            note.setVelocityX(Phaser.Math.Between(-100, 100));
                        }

                        // Destroy note after a while
                        scene.time.delayedCall(2000, () => {
                            if (note && note.active) {
                                note.destroy();
                            }
                        });
                    }
                    tire.lastNoteFired = scene.time.now;

                    // Cleanup tire if out of bounds
                    if (tire.y < -50) {
                        tire.destroy();
                    }
                }
            }
            return true;
        });
    }

    static hitEnemyWithNote(scene: Phaser.Scene, note: any, enemy: any) {
        if (!note.active || !enemy.active) return;

        note.destroy();
        enemy.destroy();

        (scene as any).score += 100;
        if ((scene as any).scoreText) {
             (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }
        (scene as any).createFloatingText(enemy.x, enemy.y, "PATRIOTIC HARMONY!", '#00ff00', 16);
        (scene as any).createExplosion(enemy.x, enemy.y);
    }
}
