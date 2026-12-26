import Phaser from 'phaser';

export class NumeralsService {
    static activateSquad(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, squadGroup: Phaser.Physics.Arcade.Group) {
        // Play sound or effect
        scene.cameras.main.flash(300, 255, 215, 0); // Gold flash

        // Use any to bypass strict type checking for custom method
        (scene as any).createFloatingText(player.x, player.y - 30, "THE NUMERALS ARRIVE!", '#ffd700', 25);

        const keys = ['drone_01', 'drone_02', 'drone_03'];
        const types = ['COIN', 'STUN', 'ATTACK'];

        // Spawn 3 drones
        for (let i = 0; i < 3; i++) {
            const drone = squadGroup.get(player.x, player.y, keys[i]);
            if (drone) {
                drone.setActive(true);
                drone.setVisible(true);
                drone.setDepth(15);
                drone.body.enable = true;

                // Store state in data
                drone.setData('angle', (i * (Math.PI * 2)) / 3);
                drone.setData('type', types[i]);
                drone.setData('lastAction', scene.time.now);
                drone.setData('isActive', true);
            }
        }

        // They stay for 15 seconds
        scene.time.delayedCall(15000, () => {
            squadGroup.children.each((child: any) => {
                if (child.active) {
                    child.setData('isActive', false);
                    scene.tweens.add({
                        targets: child,
                        alpha: 0,
                        duration: 500,
                        onComplete: () => {
                            child.destroy();
                        }
                    });
                }
                return true;
            });
            (scene as any).createFloatingText(player.x, player.y - 30, "NUMERALS RETREATING...", '#888888', 20);
        });
    }

    static updateSquad(scene: Phaser.Scene, squadGroup: Phaser.Physics.Arcade.Group, player: Phaser.Physics.Arcade.Sprite, time: number, coinsGroup: Phaser.Physics.Arcade.Group, stunPulsesGroup: Phaser.Physics.Arcade.Group, bulletsGroup: Phaser.Physics.Arcade.Group) {
        if (!player || !player.active) return;

        const orbitRadius = 60;
        const orbitSpeed = 0.002;

        squadGroup.children.each((drone: any) => {
            if (drone.active && drone.getData('isActive')) {
                // Update orbit position
                let currentAngle = drone.getData('angle');
                currentAngle += orbitSpeed * scene.game.loop.delta;
                drone.setData('angle', currentAngle);

                drone.x = player.x + Math.cos(currentAngle) * orbitRadius;
                drone.y = player.y + Math.sin(currentAngle) * orbitRadius;

                // Perform actions based on type
                const lastAction = drone.getData('lastAction');
                const type = drone.getData('type');

                if (type === 'COIN' && time > lastAction + 3000) {
                    // Drop a coin (Subsidy)
                    const coin = coinsGroup.get(drone.x, drone.y, 'golden_drop');
                    if (coin) {
                        coin.setActive(true);
                        coin.setVisible(true);
                        coin.setVelocityY(100);
                        coin.body.enable = true;
                    }
                    drone.setData('lastAction', time);
                }
                else if (type === 'STUN' && time > lastAction + 2000) {
                    // Emit stun pulse
                    const pulse = stunPulsesGroup.get(drone.x, drone.y, 'disinfo_pulse');
                    if (pulse) {
                        pulse.setActive(true);
                        pulse.setVisible(true);
                        pulse.setVelocityY(-300);
                        pulse.body.enable = true;
                        // Give it a green tint to distinguish from enemy pulses
                        pulse.setTint(0x00ff00);
                    }
                    drone.setData('lastAction', time);
                }
                else if (type === 'ATTACK' && time > lastAction + 1000) {
                    // Shoot bullet
                    const bullet = bulletsGroup.get(drone.x, drone.y - 10, 'bullet');
                    if (bullet) {
                        bullet.setTexture('bullet');
                        bullet.setActive(true);
                        bullet.setVisible(true);
                        bullet.setVelocityY(-600);
                        bullet.setTint(0xff0000); // Red bullet for Numeral 03
                        bullet.isFlashdrive = false;
                        bullet.isTitanBeam = false;
                    }
                    drone.setData('lastAction', time);
                }
            }
            return true;
        });
    }
}
