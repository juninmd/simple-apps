import Phaser from 'phaser';

export class ProxyService {
    static activateProxy(scene: Phaser.Scene, player: any, proxyDrones: Phaser.Physics.Arcade.Group) {
        // Find if an active drone already exists
        let drone = proxyDrones.getChildren().find((d: any) => d.active) as Phaser.Physics.Arcade.Sprite | undefined;

        if (!drone) {
            drone = proxyDrones.get(player.x, player.y - 40, 'proxy_drone');
            if (drone) {
                drone.setActive(true);
                drone.setVisible(true);
                drone.setDepth(15);
                (drone as any).hp = 5; // Can absorb 5 projectiles
                (drone as any).lastScoreTime = scene.time.now;

                (scene as any).createFloatingText(player.x, player.y - 20, "PROXY ACTIVATED!", '#00ff00', 25);
            }
        } else {
            // Restore HP if collected while already active
            (drone as any).hp = 5;
            (scene as any).createFloatingText(player.x, player.y - 20, "PROXY RESTORED!", '#00ff00', 25);
        }
    }

    static update(scene: Phaser.Scene, proxyDrones: Phaser.Physics.Arcade.Group, player: any, time: number) {
        proxyDrones.children.each((drone: any) => {
            if (drone.active && player.active) {
                // Orbit/follow the player
                const radius = 60;
                const speed = 0.003;
                drone.x = player.x + Math.cos(time * speed) * radius;
                drone.y = player.y + Math.sin(time * speed) * radius;

                // Grant score periodically
                if (time - drone.lastScoreTime > 2000) {
                    drone.lastScoreTime = time;
                    (scene as any).score += 89;
                    if ((scene as any).scoreText) {
                        (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                    }
                    (scene as any).createFloatingText(drone.x, drone.y - 20, "+89", '#ffff00', 16);
                }
            } else if (drone.active && !player.active) {
                drone.destroy(); // destroy if player is gone
            }
            return true;
        });
    }

    static hitProjectile(scene: Phaser.Scene, drone: any, projectile: any) {
        if (!drone.active || !projectile.active) return;

        projectile.destroy();
        drone.hp -= 1;

        (scene as any).createFloatingText(drone.x, drone.y, "ABSORBED", '#00ffff', 16);

        if (drone.hp <= 0) {
            drone.destroy();
            (scene as any).createFloatingText(drone.x, drone.y, "PROXY INVESTIGATED!", '#ff0000', 25);

            // Scatter coins
            for (let i = 0; i < 5; i++) {
                const coin = (scene as any).coins.get(drone.x + Phaser.Math.Between(-20, 20), drone.y + Phaser.Math.Between(-20, 20), 'golden_drop');
                if (coin) {
                    coin.setActive(true);
                    coin.setVisible(true);
                    coin.setVelocityY(100);
                    coin.body.enable = true;
                }
            }
        } else {
            // Flash color when hit
            scene.tweens.add({
                targets: drone,
                alpha: 0.5,
                duration: 100,
                yoyo: true,
                repeat: 1
            });
        }
    }
}
