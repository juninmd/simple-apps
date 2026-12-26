import Phaser from 'phaser';

export class RubberSignalService {
    static activateSignal(scene: Phaser.Scene, player: any, beaconGroup: Phaser.Physics.Arcade.Group, enemiesGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y - 40, "SIGNALING TO THE STARS!", '#ff0000', 30);

        // Deploy stationary beacon
        const beacon = beaconGroup.create(player.x, player.y + 50, 'tread_beacon');
        if (beacon) {
            beacon.setActive(true);
            beacon.setVisible(true);
            beacon.body.enable = true;
            beacon.setImmovable(true);
            beacon.setVelocityY((scene as any).gameSpeed / 2); // Moves down slowly with screen

            // Emit musical notes
            const emitEvent = scene.time.addEvent({
                delay: 500,
                loop: true,
                callback: () => {
                    if (beacon.active) {
                        const note = scene.add.sprite(beacon.x, beacon.y - 20, 'musical_note');
                        scene.tweens.add({
                            targets: note,
                            y: note.y - 100,
                            x: note.x + Phaser.Math.Between(-50, 50),
                            alpha: 0,
                            angle: Phaser.Math.Between(-45, 45),
                            duration: 1500,
                            onComplete: () => note.destroy()
                        });
                    } else {
                        emitEvent.remove();
                    }
                }
            });

            // Saucer arrives after 4 seconds
            scene.time.delayedCall(4000, () => {
                if (!beacon.active) return;

                scene.cameras.main.flash(500, 0, 255, 255);
                const saucer = scene.add.sprite(beacon.x, beacon.y - 300, 'unknown_saucer');

                // Tractor beam effect
                const beam = scene.add.rectangle(saucer.x, saucer.y + 150, 80, 300, 0x00ffff, 0.3);

                // Abduct enemies
                let enemiesAbducted = 0;
                enemiesGroup.children.each((enemy: any) => {
                    if (enemy.active && enemy.y > 0 && enemy.y < scene.scale.height) {
                        enemy.body.enable = false; // Disable collisions
                        scene.tweens.add({
                            targets: enemy,
                            x: saucer.x,
                            y: saucer.y,
                            scaleX: 0.1,
                            scaleY: 0.1,
                            angle: 360,
                            duration: 1000,
                            onComplete: () => {
                                enemy.destroy();
                                enemiesAbducted++;
                                (scene as any).score += 200;
                            }
                        });
                    }
                    return true;
                });

                // Update score text after abduction
                scene.time.delayedCall(1200, () => {
                     if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                });

                // Warps away
                scene.time.delayedCall(2000, () => {
                    scene.tweens.add({
                        targets: [saucer, beam],
                        y: -100,
                        alpha: 0,
                        duration: 500,
                        onComplete: () => {
                            saucer.destroy();
                            beam.destroy();
                            beacon.destroy();
                            emitEvent.remove();
                        }
                    });
                });
            });
        }
    }
}
