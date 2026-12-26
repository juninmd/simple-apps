import Phaser from 'phaser';

export class MilitiaEnforcerService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enforcers: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isMilitiaActive) return;

        (scene as any).isMilitiaActive = true;
        (scene as any).createFloatingText(player.x, player.y, "MILITIA DEPLOYED!", '#ff0000', 30);
        scene.cameras.main.shake(200, 0.02);

        // Spawn 2 allied militia ships
        const offsets = [-60, 60];
        offsets.forEach(offset => {
            const ship = enforcers.get(player.x + offset, player.y + 40, 'militia_enforcer');
            if (ship) {
                ship.setActive(true);
                ship.setVisible(true);
                ship.setData('offsetX', offset);
                ship.setData('lastFired', 0);
                ship.body.enable = true;
            }
        });

        scene.time.delayedCall(15000, () => {
            (scene as any).isMilitiaActive = false;
            enforcers.clear(true, true);
            (scene as any).createFloatingText(player.x, player.y, "MILITIA RETREATED", '#aaaaaa', 25);
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, enforcers: Phaser.Physics.Arcade.Group, bullets: Phaser.Physics.Arcade.Group, time: number) {
        if (!(scene as any).isMilitiaActive) return;

        enforcers.children.each((ship: any) => {
            if (ship && ship.active) {
                // Follow player
                const targetX = player.x + ship.getData('offsetX');
                const targetY = player.y + 40;

                ship.x = Phaser.Math.Linear(ship.x, targetX, 0.1);
                ship.y = Phaser.Math.Linear(ship.y, targetY, 0.1);

                // Auto-fire
                if (time > ship.getData('lastFired')) {
                    const bullet = bullets.get(ship.x, ship.y - 20, 'bullet');
                    if (bullet) {
                        bullet.setActive(true);
                        bullet.setVisible(true);
                        bullet.setVelocityY(-600);
                        bullet.setTint(0xff0000); // Red laser
                        (bullet as any).isFlashdrive = false;
                    }
                    ship.setData('lastFired', time + 400); // Fire every 400ms
                }
            }
            return true;
        });
    }

    static hitEnemy(scene: Phaser.Scene, enforcer: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite) {
        if (!enforcer.active || !enemy.active) return;

        enemy.destroy();
        (scene as any).createExplosion(enemy.x, enemy.y);

        // Militia steals some of the points
        (scene as any).score += 50 * ((scene as any).isInvertedDimension ? 3 : 1);
        if (!(scene as any).isCorporateCreditActive && (scene as any).scoreText) {
            (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }
        (scene as any).createFloatingText(enemy.x, enemy.y, "ENFORCED", '#ff0000');
    }
}
