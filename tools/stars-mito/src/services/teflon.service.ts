import Phaser from 'phaser';

export class TeflonService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isTeflonActive) return;

        (scene as any).isTeflonActive = true;
        (scene as any).createFloatingText(player.x, player.y, "TEFLON ARMOR: NOTHING STICKS!", '#aaaaaa', 25);
        scene.cameras.main.flash(300, 200, 200, 200);

        // Visual Transformation: Shiny, frictionless grey tint
        player.setTint(0xdddddd);

        // Slippery aura effect
        const aura = scene.add.circle(player.x, player.y, 40, 0xffffff, 0.2);
        aura.setStrokeStyle(2, 0xaaaaaa, 0.8);
        aura.setDepth(player.depth - 1);

        const auraUpdateEvent = scene.time.addEvent({
            delay: 16, // roughly 60fps
            loop: true,
            callback: () => {
                if (player && player.active && (scene as any).isTeflonActive) {
                    aura.x = player.x;
                    aura.y = player.y;
                } else {
                    aura.destroy();
                    auraUpdateEvent.remove();
                }
            }
        });

        // Timer to revert
        scene.time.delayedCall(10000, () => {
            if (player && player.active) {
                (scene as any).isTeflonActive = false;
                player.clearTint();
                (scene as any).createFloatingText(player.x, player.y, "TEFLON WORE OFF!", '#ff0000', 20);
                aura.destroy();
                auraUpdateEvent.remove();
            }
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, projectileGroups: Phaser.Physics.Arcade.Group[]) {
        if (!(scene as any).isTeflonActive || !player.active) return;

        // Auto-deflect projectiles while in Teflon mode
        projectileGroups.forEach(group => {
            if (!group) return; // safety check
            group.children.each((projectile: any) => {
                if (projectile && projectile.active && projectile.body) {
                    const distance = Phaser.Math.Distance.Between(player.x, player.y, projectile.x, projectile.y);
                    if (distance < 60) {
                        // Reflect projectiles: send them upwards really fast
                        projectile.body.velocity.y = -Math.abs(projectile.body.velocity.y) * 1.5 - 200;
                        projectile.body.velocity.x += Phaser.Math.Between(-100, 100);
                        projectile.setTint(0xaaaaaa); // Show it's deflected (grey teflon sheen)
                        // It can now hit enemies!
                        projectile.isDeflected = true;
                    }
                }
                return true;
            });
        });
    }
}
