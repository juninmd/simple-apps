import Phaser from 'phaser';

export class PatriotCellService {
    static activateBeacon(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enemiesGroup: Phaser.Physics.Arcade.Group) {
        // Create the beacon
        const beacon = scene.physics.add.sprite(player.x, player.y, 'patriot_cell');
        beacon.setActive(true);
        beacon.setVisible(true);
        beacon.setDepth(15);

        // Add visual flair
        (scene as any).createFloatingText(beacon.x, beacon.y - 40, "SIGNAL BEACON DEPLOYED!", '#00ff00', 25);
        scene.cameras.main.shake(100, 0.01);

        // Flash animation
        scene.tweens.add({
            targets: beacon,
            alpha: 0.5,
            yoyo: true,
            repeat: -1,
            duration: 200
        });

        // Pulsing radius effect
        const pulse = scene.add.graphics();
        pulse.setDepth(14);

        let radius = 10;
        const pulseEvent = scene.time.addEvent({
            delay: 30,
            loop: true,
            callback: () => {
                if (!beacon.active) {
                    pulseEvent.remove();
                    pulse.destroy();
                    return;
                }
                pulse.clear();
                pulse.lineStyle(2, 0x00ff00, 1 - (radius / 300));
                pulse.strokeCircle(beacon.x, beacon.y, radius);
                radius += 10;
                if (radius > 300) radius = 10;

                // Draw enemies
                enemiesGroup.children.each((enemyObj: any) => {
                    const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
                    if (enemy.active) {
                        const dist = Phaser.Math.Distance.Between(beacon.x, beacon.y, enemy.x, enemy.y);
                        if (dist < 300) {
                            scene.physics.moveToObject(enemy, beacon, 150);
                            // Disable their normal firing/movement logic temporarily if possible,
                            // but moving them towards the beacon is usually enough to disrupt them.
                        }
                    }
                    return true;
                });
            }
        });

        // Explode after 5 seconds
        scene.time.delayedCall(5000, () => {
            if (beacon.active) {
                (scene as any).createExplosion(beacon.x, beacon.y);
                scene.cameras.main.shake(300, 0.03);

                // Destroy enemies in range
                let hitCount = 0;
                enemiesGroup.children.each((enemyObj: any) => {
                    const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
                    if (enemy.active) {
                        const dist = Phaser.Math.Distance.Between(beacon.x, beacon.y, enemy.x, enemy.y);
                        if (dist < 150) {
                            enemy.destroy();
                            hitCount++;
                        }
                    }
                    return true;
                });

                if (hitCount > 0) {
                    (scene as any).score += hitCount * 150;
                    if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                    (scene as any).createFloatingText(beacon.x, beacon.y, "SIGNAL OVERLOAD!", '#00ff00', 30);
                }

                beacon.destroy();
            }
        });
    }
}
