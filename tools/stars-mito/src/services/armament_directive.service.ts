import Phaser from 'phaser';

export class ArmamentDirectiveService {
    static activate(scene: Phaser.Scene, player: any, blastersGroup: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;

        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y - 40, "WHY RATIONS? PROCURE BLASTERS!", '#ffaa00', 25);
        }

        // Spawn 3 civilian blasters that orbit the player
        for (let i = 0; i < 3; i++) {
            const blaster = blastersGroup.get(player.x, player.y, 'civilian_blaster');
            if (blaster) {
                blaster.setActive(true);
                blaster.setVisible(true);
                blaster.body.enable = true;
                blaster.setData('orbitAngle', i * ((Math.PI * 2) / 3));
                blaster.setData('orbitRadius', 70);
                blaster.setData('lastFired', 0);
            }
        }

        // Penalty for armament: Drains score every second, while blasters are active
        const costEvent = scene.time.addEvent({
            delay: 1000,
            loop: true,
            callback: () => {
                if (blastersGroup.countActive(true) > 0) {
                    anyScene.score = Math.max(0, anyScene.score - 50);
                    if (anyScene.scoreText) {
                        anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
                    }
                    // Visual feedback of score drain
                    anyScene.createFloatingText(player.x, player.y + 40, "-50 CREDITS", '#ff0000', 15);
                } else {
                    costEvent.remove();
                }
            }
        });

        // Blasters break after 15 seconds
        scene.time.delayedCall(15000, () => {
            blastersGroup.children.each((blaster: any) => {
                if (blaster && blaster.active) {
                    if (anyScene.createExplosion) {
                        anyScene.createExplosion(blaster.x, blaster.y);
                    }
                    blaster.destroy();
                }
                return true;
            });
            costEvent.remove();
        });
    }

    static update(scene: Phaser.Scene, player: any, blastersGroup: Phaser.Physics.Arcade.Group, bulletsGroup: Phaser.Physics.Arcade.Group) {
        if (!player || !player.active) return;

        const anyScene = scene as any;
        const now = scene.time.now;

        blastersGroup.children.each((blaster: any) => {
            if (blaster && blaster.active) {
                let angle = blaster.getData('orbitAngle') || 0;
                const radius = blaster.getData('orbitRadius') || 70;

                angle += 0.04;
                blaster.setData('orbitAngle', angle);

                blaster.x = player.x + Math.cos(angle) * radius;
                blaster.y = player.y + Math.sin(angle) * radius;

                // Point away from player
                blaster.rotation = angle;

                // Fire independently
                const lastFired = blaster.getData('lastFired') || 0;
                if (now - lastFired > 800) { // Fire every 800ms
                    blaster.setData('lastFired', now);

                    const bullet = bulletsGroup.get(blaster.x, blaster.y, 'bullet');
                    if (bullet) {
                        bullet.setActive(true);
                        bullet.setVisible(true);
                        bullet.setTint(0xffaa00); // Orange civilian blasters

                        // Fire outward from the orbit
                        const speed = 400;
                        bullet.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);
                        bullet.rotation = angle + Math.PI / 2;

                        // Destroy after a while
                        scene.time.delayedCall(1500, () => {
                            if (bullet && bullet.active) bullet.destroy();
                        });
                    }
                }
            }
            return true;
        });
    }
}
