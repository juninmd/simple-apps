import Phaser from 'phaser';

export class SenateDebateService {
    static activate(scene: any, player: Phaser.Physics.Arcade.Sprite, debatePods: Phaser.Physics.Arcade.Group, enemies: Phaser.Physics.Arcade.Group) {
        scene.isDebatePhase = true;
        scene.cameras.main.flash(500, 0, 0, 255); // Blue flash for hologram/senate vibe
        scene.createFloatingText(player.x, player.y - 40, "GALACTIC DEBATE INITIATED!", '#00aaff', 25);

        let podCount = 0;
        const activeEnemies = enemies.getChildren().filter((e: any) => e.active);

        // Limit to 5 enemies for the debate
        activeEnemies.slice(0, 5).forEach((enemy: any, index: number) => {
            if (enemy && enemy.active) {
                // Immobilize enemy
                enemy.setVelocity(0, 0);
                enemy.setData('isDebating', true);

                // Position them in a semi-circle around the top like senate pods
                const angle = Phaser.Math.DegToRad(180 + (index * 45) - (activeEnemies.length > 3 ? 90 : 45));
                const radius = 250;

                const targetX = scene.scale.width / 2 + Math.cos(angle) * radius;
                const targetY = 250 + Math.sin(angle) * (radius * 0.5); // Elliptical arrangement

                // Move enemy smoothly to debate position
                scene.tweens.add({
                    targets: enemy,
                    x: targetX,
                    y: targetY,
                    duration: 1000,
                    ease: 'Sine.easeInOut'
                });

                // Spawn a debate pod under them
                const pod = debatePods.get(targetX, targetY + 30, 'debate_pod');
                if (pod) {
                    pod.setActive(true);
                    pod.setVisible(true);
                    pod.body.enable = true;
                    // Pod slowly hovers up and down
                    scene.tweens.add({
                        targets: pod,
                        y: targetY + 40,
                        duration: 1500 + Math.random() * 500,
                        yoyo: true,
                        repeat: -1,
                        ease: 'Sine.easeInOut'
                    });

                    // Link enemy and pod to destroy them together
                    enemy.setData('debatePod', pod);
                    pod.setData('debater', enemy);
                }

                // Add some "debating" text floating above the enemies periodically
                scene.time.addEvent({
                    delay: 2000 + Math.random() * 1000,
                    callback: () => {
                        if (enemy && enemy.active && enemy.getData('isDebating')) {
                            const phrases = ["FAKE NEWS!", "DADOS FORJADOS!", "MUITO BARULHO!", "CANDIDATO..."];
                            scene.createFloatingText(enemy.x, enemy.y - 30, phrases[Math.floor(Math.random() * phrases.length)], '#ff0000', 14);
                        }
                    },
                    repeat: 4
                });

                podCount++;
            }
        });

        // Debate phase ends after 10 seconds
        scene.time.delayedCall(10000, () => {
            if (scene && scene.isDebatePhase) {
                scene.isDebatePhase = false;
                scene.createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "DEBATE CONCLUDED!", '#00aaff', 30);

                // Release remaining enemies and drop the pods
                enemies.getChildren().forEach((enemy: any) => {
                    if (enemy.active && enemy.getData('isDebating')) {
                        enemy.setData('isDebating', false);
                        enemy.setVelocityY(scene.gameSpeed); // Resume attack

                        const pod = enemy.getData('debatePod');
                        if (pod && pod.active) {
                            pod.setVelocityY(200); // Fall down
                            scene.tweens.killTweensOf(pod);
                        }
                    }
                });
            }
        });
    }
}
