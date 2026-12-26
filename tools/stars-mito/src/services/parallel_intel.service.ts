import Phaser from 'phaser';
import { GameScene } from '../scenes/game.scene';

export class ParallelIntelService {
    static activate(scene: GameScene, player: Phaser.Physics.Arcade.Sprite, intelProbes: Phaser.Physics.Arcade.Group) {
        scene.createFloatingText(player.x, player.y, "SHADOW PROBES DISPATCHED!", '#8b0000', 25);

        for (let i = 0; i < 2; i++) {
            const probe = intelProbes.get(player.x + (i === 0 ? -30 : 30), player.y - 30, 'intel_probe');
            if (probe) {
                probe.setActive(true);
                probe.setVisible(true);
                probe.body.enable = true;
                probe.setVelocityY(-200);
                probe.setTint(0xffaaaa);

                // Track state
                (probe as any).target = null;
                (probe as any).isAttached = false;
                (probe as any).attachTimer = 0;
            }
        }
    }

    static update(scene: GameScene, intelProbes: Phaser.Physics.Arcade.Group, enemies: Phaser.Physics.Arcade.Group, dataBytes: Phaser.Physics.Arcade.Group, time: number) {
        intelProbes.children.each((probe: any) => {
            if (probe.active) {
                if (probe.isAttached && probe.target && probe.target.active) {
                    // Stick to the target
                    probe.x = probe.target.x;
                    probe.y = probe.target.y - 20;

                    // Drain health/score over time
                    if (time > probe.attachTimer) {
                        // Drop a data byte as 'intel'
                        const byte = dataBytes.get(probe.x, probe.y, 'data_byte');
                        if (byte) {
                            byte.setActive(true);
                            byte.setVisible(true);
                            byte.body.enable = true;
                            byte.setVelocityY(50); // Fall down for player to collect
                        }

                        probe.attachTimer = time + 1000;

                        // Small chance to outright destroy the enemy if it's not a boss
                        if (Math.random() > 0.8 && probe.target.texture.key !== 'boss') {
                            probe.target.destroy();
                            probe.destroy();
                            scene.createFloatingText(probe.x, probe.y, "INTEL EXTRACTED!", '#00ffcc');
                        }
                    }
                } else if (!probe.isAttached) {
                    // Find closest enemy
                    let closestEnemy: any = null;
                    let closestDist = 999999;

                    enemies.children.each((enemy: any) => {
                        if (enemy.active) {
                            const dist = Phaser.Math.Distance.Between(probe.x, probe.y, enemy.x, enemy.y);
                            if (dist < closestDist) {
                                closestDist = dist;
                                closestEnemy = enemy;
                            }
                        }
                        return true;
                    });

                    if (closestEnemy && closestDist < 300) {
                        scene.physics.moveToObject(probe, closestEnemy, 300);

                        // Check for attach overlap manually if very close
                        if (closestDist < 30) {
                            probe.isAttached = true;
                            probe.target = closestEnemy;
                            probe.setVelocity(0, 0);
                        }
                    } else {
                        probe.setVelocityY(-200);
                        probe.setVelocityX(0);
                    }

                    // Cleanup if goes off screen
                    if (probe.y < -50 || probe.y > scene.scale.height + 50) {
                        probe.destroy();
                    }
                } else if (probe.isAttached && (!probe.target || !probe.target.active)) {
                     // Target died from other means, destroy probe or detach
                     probe.destroy();
                }
            }
            return true;
        });
    }
}
