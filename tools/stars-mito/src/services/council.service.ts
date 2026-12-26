import Phaser from 'phaser';

export class CouncilService {
    static spawnShadowCouncil(scene: Phaser.Scene, player: any, enemiesGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y - 50, "THE SHADOW COUNCIL!", '#ff0000', 35);
        scene.cameras.main.shake(500, 0.02);

        const drones = ['drone_treasurer', 'drone_engineer', 'drone_enforcer', 'drone_research'];
        const radius = 250;
        const activeCouncilMembers: any[] = [];

        drones.forEach((droneKey, index) => {
            const angle = (index / drones.length) * Math.PI * 2;
            const droneX = player.x + Math.cos(angle) * radius;
            const droneY = player.y + Math.sin(angle) * radius;

            const drone = enemiesGroup.get(droneX, droneY, droneKey);
            if (drone) {
                drone.setActive(true);
                drone.setVisible(true);
                drone.body.enable = true;
                (drone as any).hp = 5; // Takes a few hits
                (drone as any).isCouncilMember = true;
                (drone as any).orbitAngle = angle;
                (drone as any).orbitRadius = radius;
                activeCouncilMembers.push(drone);
            }
        });

        // Update loop for orbiting and closing in
        const councilEvent = scene.time.addEvent({
            delay: 16, // ~60 FPS
            loop: true,
            callback: () => {
                let allDestroyed = true;
                activeCouncilMembers.forEach(drone => {
                    if (drone.active) {
                        allDestroyed = false;
                        // Move closer slowly
                        if ((drone as any).orbitRadius > 50) {
                            (drone as any).orbitRadius -= 0.5;
                        }

                        // Rotate around player
                        (drone as any).orbitAngle += 0.02;

                        // Keep relative to player position
                        drone.x = player.x + Math.cos((drone as any).orbitAngle) * (drone as any).orbitRadius;
                        drone.y = player.y + Math.sin((drone as any).orbitAngle) * (drone as any).orbitRadius;

                        // Periodically fire at player
                        if (Math.random() < 0.01 && (scene as any).fakeNewsGroup) {
                            const bullet = (scene as any).fakeNewsGroup.get(drone.x, drone.y, 'fake_news');
                            if (bullet) {
                                bullet.setActive(true);
                                bullet.setVisible(true);
                                scene.physics.moveToObject(bullet, player, 150);
                            }
                        }
                    }
                });

                if (allDestroyed) {
                    councilEvent.remove();
                    (scene as any).createFloatingText(player.x, player.y, "COUNCIL DISBANDED!", '#00ff00', 30);
                    (scene as any).score += 5000;
                    if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                }
            }
        });

        // Fallback cleanup if event lasts too long
        scene.time.delayedCall(15000, () => {
            councilEvent.remove();
            activeCouncilMembers.forEach(drone => {
                if (drone.active) {
                    drone.setVelocityY(200); // Fly away
                    (scene as any).time.delayedCall(2000, () => drone.destroy());
                }
            });
        });
    }
}
