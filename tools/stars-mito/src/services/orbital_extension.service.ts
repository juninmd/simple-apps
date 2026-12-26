import Phaser from 'phaser';

export class OrbitalExtensionService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, scrapTurrets: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isOrbitalExtensionActive) return;

        (scene as any).isOrbitalExtensionActive = true;
        (scene as any).createFloatingText(player.x, player.y, "ORBITAL EXTENSION SECURED!", '#00ff00', 25);

        // Spawn the turret attached to the player
        const turret = scrapTurrets.get(player.x + 40, player.y);
        if (turret) {
            turret.setActive(true);
            turret.setVisible(true);
            turret.body.enable = true;
            turret.setDepth(11);
            turret.setData('lastFired', 0);

            // Attach turret to player visually by creating an offset
            turret.setData('offsetX', 40);
            turret.setData('offsetY', 0);
        }
    }

    static update(scene: Phaser.Scene, scrapTurrets: Phaser.Physics.Arcade.Group, player: Phaser.Physics.Arcade.Sprite, time: number, bullets: Phaser.Physics.Arcade.Group) {
        if (!(scene as any).isOrbitalExtensionActive) return;

        scrapTurrets.children.each((turret: any) => {
            if (turret && turret.active && player && player.active) {
                // Follow the player
                const offsetX = turret.getData('offsetX');
                const offsetY = turret.getData('offsetY');
                turret.setPosition(player.x + offsetX, player.y + offsetY);

                // Auto-fire
                const lastFired = turret.getData('lastFired');
                if (time > lastFired + 500) { // Fire every 500ms
                    turret.setData('lastFired', time);
                    const bullet = bullets.get(turret.x, turret.y - 20, 'bullet');
                    if (bullet) {
                        bullet.setTexture('bullet');
                        bullet.setActive(true);
                        bullet.setVisible(true);
                        bullet.setVelocityY(-800);
                        bullet.setTint(0xffa500); // Orange tint for turret bullets
                        (bullet as any).isFlashdrive = false;
                    }
                }
            }
            return true;
        });
    }

    static handleHit(scene: Phaser.Scene, turret: any, projectileOrEnemy: any, player: Phaser.Physics.Arcade.Sprite) {
        if (!turret || !turret.active || !projectileOrEnemy || !projectileOrEnemy.active) return;

        // Only absorb if we have the extension
        if (!(scene as any).isOrbitalExtensionActive) return;

        // Destroy the turret and the projectile/enemy
        turret.destroy();

        // If it's not a boss beam or something indestructible, destroy it
        if (!(projectileOrEnemy as any).isTitanBeam && !(projectileOrEnemy as any).isAstralBeam) {
             projectileOrEnemy.destroy();
        }

        (scene as any).isOrbitalExtensionActive = false;
        (scene as any).createFloatingText(player.x, player.y, "EXTENSION DESTROYED!", '#ff0000', 25);
        scene.cameras.main.shake(100, 0.02);
    }
}
