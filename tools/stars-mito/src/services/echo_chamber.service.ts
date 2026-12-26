import Phaser from 'phaser';

export class EchoChamberService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, botDronesGroup: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;
        if (anyScene.isEchoChamberActive) return;

        anyScene.isEchoChamberActive = true;
        anyScene.createFloatingText(player.x, player.y - 40, "ECHO CHAMBER ONLINE!", '#ff0055', 30);
        scene.cameras.main.flash(300, 255, 0, 85);

        const numDrones = 20;
        const orbitRadius = 120;
        const drones: any[] = [];

        // Spawn a swarm of orbiting bot drones
        for (let i = 0; i < numDrones; i++) {
            const angle = (i / numDrones) * Math.PI * 2;
            const drone = botDronesGroup.get(player.x, player.y, 'bot_drone');
            if (drone) {
                drone.setActive(true);
                drone.setVisible(true);
                drone.body.enable = true;
                drone.setTint(0xff0055);

                drone.setData('angle', angle);
                drone.setData('orbitRadius', orbitRadius);
                drone.setData('speed', 0.05);
                drone.setData('homing', false);

                drones.push(drone);
            }
        }
        anyScene.activeBotDrones = drones;

        // Periodic homing attack
        const homingEvent = scene.time.addEvent({
            delay: 1000,
            loop: true,
            callback: () => {
                if (!player.active) {
                    homingEvent.remove();
                    return;
                }

                // Find a drone that is still orbiting
                const orbitingDrones = drones.filter(d => d.active && !d.getData('homing'));
                if (orbitingDrones.length > 0) {
                    const droneToLaunch = orbitingDrones[Phaser.Math.Between(0, orbitingDrones.length - 1)];

                    // Find a random enemy
                    const enemies = anyScene.enemies.getChildren().filter((e: any) => e.active);
                    if (enemies.length > 0) {
                        const target = enemies[Phaser.Math.Between(0, enemies.length - 1)];
                        droneToLaunch.setData('homing', true);
                        scene.physics.moveToObject(droneToLaunch, target, 400);

                        // Destroy if it misses after 3 seconds
                        scene.time.delayedCall(3000, () => {
                            if (droneToLaunch && droneToLaunch.active) {
                                droneToLaunch.destroy();
                            }
                        });
                    }
                }
            }
        });

        scene.time.delayedCall(12000, () => {
            homingEvent.remove();
            anyScene.isEchoChamberActive = false;

            drones.forEach(drone => {
                if (drone && drone.active) {
                    scene.tweens.add({
                        targets: drone,
                        alpha: 0,
                        duration: 500,
                        onComplete: () => drone.destroy()
                    });
                }
            });
            anyScene.activeBotDrones = [];

            if (player && player.active) {
                anyScene.createFloatingText(player.x, player.y - 40, "ECHO CHAMBER DISMANTLED", '#888888', 25);
            }
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        const anyScene = scene as any;
        if (!anyScene.isEchoChamberActive || !anyScene.activeBotDrones) return;

        anyScene.activeBotDrones.forEach((drone: any) => {
            if (drone && drone.active && !drone.getData('homing')) {
                let angle = drone.getData('angle');
                const speed = drone.getData('speed');
                const orbitRadius = drone.getData('orbitRadius');

                angle += speed;
                drone.setData('angle', angle);

                const targetX = player.x + Math.cos(angle) * orbitRadius;
                const targetY = player.y + Math.sin(angle) * orbitRadius;

                scene.physics.moveTo(drone, targetX, targetY, 200);
            }
        });
    }

    static handleCollision(scene: Phaser.Scene, botDrone: any, enemy: any) {
        if (!botDrone.active || !enemy.active) return;

        botDrone.destroy();
        enemy.destroy();

        const anyScene = scene as any;
        anyScene.score += 50;
        if (anyScene.scoreText) {
            anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
        }
        anyScene.createFloatingText(enemy.x, enemy.y, "CANCELLED!", '#ff0055', 16);
        anyScene.createExplosion(enemy.x, enemy.y);
    }
}
