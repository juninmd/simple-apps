import Phaser from 'phaser';

export class PhantomWingmanService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, phantomDroids: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isPhantomWingmanActive) return;

        (scene as any).isPhantomWingmanActive = true;
        (scene as any).createFloatingText(player.x, player.y, "PHANTOM WINGMAN DEPLOYED!", '#8888ff', 30);
        scene.cameras.main.flash(300, 136, 136, 255); // Flash light blue/purple

        // Spawn Phantom Droid
        const droid = phantomDroids.get(player.x + 40, player.y - 40, 'phantom_droid');
        if (droid) {
            droid.setActive(true);
            droid.setVisible(true);
            droid.setDepth(15);
            droid.body.enable = true;
            (droid as any).targetOffsetX = 40;
            (droid as any).targetOffsetY = -40;
            (droid as any).lastScoreDrain = scene.time.now;
        }

        // Timer to revert
        scene.time.delayedCall(15000, () => {
            if (droid && droid.active) {
                (scene as any).isPhantomWingmanActive = false;
                droid.destroy();
                (scene as any).createFloatingText(player.x, player.y, "PHANTOM RETREATED", '#aaaaaa', 25);
            }
        });
    }

    static update(scene: Phaser.Scene, phantomDroids: Phaser.Physics.Arcade.Group, player: Phaser.Physics.Arcade.Sprite, time: number) {
        phantomDroids.children.each((droid: any) => {
            if (droid.active) {
                // Follow player
                const targetX = player.x + droid.targetOffsetX;
                const targetY = player.y + droid.targetOffsetY;
                scene.physics.moveTo(droid, targetX, targetY, 200);

                // Stop jittering when close
                if (Phaser.Math.Distance.Between(droid.x, droid.y, targetX, targetY) < 10) {
                    droid.body.reset(targetX, targetY);
                }

                // Periodically drain score
                if (time > droid.lastScoreDrain + 2000) { // Drain every 2 seconds
                    droid.lastScoreDrain = time;
                    if ((scene as any).score > 0) {
                        (scene as any).score = Math.max(0, (scene as any).score - 50);
                        if ((scene as any).scoreText) {
                            (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                        }
                        (scene as any).createFloatingText(droid.x, droid.y - 20, "-50 (PHANTOM)", '#ff0000', 16);
                    }
                }
            }
            return true;
        });
    }

    static hitProjectile(scene: Phaser.Scene, droid: Phaser.Physics.Arcade.Sprite, projectile: Phaser.Physics.Arcade.Sprite) {
        if (!droid.active || !projectile.active) return;

        projectile.destroy();
        (scene as any).createFloatingText(droid.x, droid.y, "BLOCKED!", '#00ffff', 16);

        // Flash visual
        droid.setTint(0xffffff);
        scene.time.delayedCall(100, () => {
            if (droid.active) droid.clearTint();
        });
    }
}
