import Phaser from 'phaser';

export class ShadowCabinetService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, shadowClones: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isShadowCabinetActive) return;

        (scene as any).isShadowCabinetActive = true;

        if ((scene as any).createFloatingText) {
            (scene as any).createFloatingText(player.x, player.y, "SHADOW CABINET ASSEMBLED!", '#4a0080', 25);
        }

        scene.cameras.main.flash(300, 74, 0, 128); // Purple flash

        // Spawn 3 clones around the player
        for (let i = 0; i < 3; i++) {
            const clone = shadowClones.get(player.x, player.y, 'player');
            if (clone) {
                clone.setActive(true);
                clone.setVisible(true);
                clone.setTint(0x800080); // Purple/Shadow tint
                clone.setAlpha(0.7);
                clone.body.enable = true;

                // Store angle for rotation
                clone.setData('orbitAngle', (Math.PI * 2 / 3) * i);
                clone.setData('orbitRadius', 70);
            }
        }

        // Deactivate after 15 seconds
        scene.time.delayedCall(15000, () => {
            ShadowCabinetService.deactivate(scene, shadowClones);
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, shadowClones: Phaser.Physics.Arcade.Group, bullets: Phaser.Physics.Arcade.Group, time: number) {
        if (!(scene as any).isShadowCabinetActive || !player.active) return;

        let activeClones = 0;

        shadowClones.children.each((clone: any) => {
            if (clone && clone.active) {
                activeClones++;

                // Rotate around player
                let angle = clone.getData('orbitAngle') || 0;
                let radius = clone.getData('orbitRadius') || 70;

                angle += 0.05;
                clone.setData('orbitAngle', angle);

                clone.x = player.x + Math.cos(angle) * radius;
                clone.y = player.y + Math.sin(angle) * radius;

                // Sync firing with player (assuming player firing logic sets (scene as any).isFiring or we just check if it's time to fire based on some logic. We'll add autonomous firing for simplicity)
                if (!clone.lastFired || time > clone.lastFired) {
                    clone.lastFired = time + 400; // Fire every 400ms

                    const bullet = bullets.get(clone.x, clone.y - 20, 'bullet');
                    if (bullet) {
                        bullet.setActive(true);
                        bullet.setVisible(true);
                        bullet.body.enable = true;
                        bullet.setVelocityY(-400);
                        bullet.setTint(0x800080); // Shadow lasers
                        (scene as any).playSound('shoot');
                    }
                }
            }
            return true;
        });

        if (activeClones === 0) {
            (scene as any).isShadowCabinetActive = false;
        }
    }

    static hitClone(scene: Phaser.Scene, clone: Phaser.Physics.Arcade.Sprite, projectile: Phaser.Physics.Arcade.Sprite) {
        if (!clone.active || !projectile.active) return;

        projectile.destroy();

        // Clone flashes red and takes a hit (assume 1 hit destruction for simplicity)
        scene.cameras.main.shake(100, 0.01);
        (scene as any).createExplosion(clone.x, clone.y);
        clone.destroy();

        if ((scene as any).createFloatingText) {
            (scene as any).createFloatingText(clone.x, clone.y, "MINISTER RESIGNED!", '#ff0000', 15);
        }
    }

    static deactivate(scene: Phaser.Scene, shadowClones: Phaser.Physics.Arcade.Group) {
        if (!(scene as any).isShadowCabinetActive) return;

        (scene as any).isShadowCabinetActive = false;

        shadowClones.children.each((clone: any) => {
            if (clone && clone.active) {
                (scene as any).createExplosion(clone.x, clone.y);
                clone.destroy();
            }
            return true;
        });

        if ((scene as any).createFloatingText && (scene as any).player) {
            (scene as any).createFloatingText((scene as any).player.x, (scene as any).player.y, "CABINET DISSOLVED!", '#800080', 25);
        }
    }
}
