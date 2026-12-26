import Phaser from 'phaser';

export class BananaSaberService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, orbitingSabers: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isBananaSaberActive) return;

        (scene as any).isBananaSaberActive = true;
        (scene as any).isUnbreakable = true;
        (scene as any).createFloatingText(player.x, player.y, "LUMINOUS BANANAS PROTOCOL!", '#ffff00', 30);
        scene.cameras.main.flash(300, 255, 255, 0);

        // Spawn 3 orbiting sabers
        for (let i = 0; i < 3; i++) {
            const saber = orbitingSabers.get(player.x, player.y, 'bananas_saber') as Phaser.Physics.Arcade.Sprite;
            if (saber) {
                saber.setActive(true);
                saber.setVisible(true);
                saber.setDepth(15);
                saber.body.enable = true;
                (saber.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);

                (saber as any).angleOffset = (i * (Math.PI * 2)) / 3;
                (saber as any).radius = 80;
                (saber as any).playerRef = player;
            }
        }

        // Deactivate after 12 seconds
        scene.time.delayedCall(12000, () => {
            if (player && player.active) {
                (scene as any).isBananaSaberActive = false;

                if (!(scene as any).isTitanMode && !(scene as any).isGatorMode && !(scene as any).isSpeederMode && !(scene as any).isHitchhiking && !(scene as any).isCarbonite && !(scene as any).isAquaDashing) {
                    (scene as any).isUnbreakable = false;
                }

                (scene as any).createFloatingText(player.x, player.y, "PROTOCOL ENDED!", '#ffaa00', 25);

                orbitingSabers.children.each((saberObj: any) => {
                    if (saberObj && saberObj.active) {
                        saberObj.destroy();
                    }
                    return true;
                });
            }
        });
    }

    static update(scene: Phaser.Scene, orbitingSabers: Phaser.Physics.Arcade.Group, time: number) {
        orbitingSabers.children.each((saberObj) => {
            const saber = saberObj as Phaser.Physics.Arcade.Sprite;
            if (!saber.active) return true;

            const player = (saber as any).playerRef as Phaser.Physics.Arcade.Sprite;

            if (!player || !player.active || !(scene as any).isBananaSaberActive) {
                saber.destroy();
                return true;
            }

            // Orbit the player
            (saber as any).angleOffset += 0.05;
            const targetX = player.x + Math.cos((saber as any).angleOffset) * (saber as any).radius;
            const targetY = player.y + Math.sin((saber as any).angleOffset) * (saber as any).radius;

            saber.setPosition(targetX, targetY);
            saber.rotation = (saber as any).angleOffset + Math.PI / 2;

            return true;
        });
    }

    static hitEnemyOrProjectile(scene: Phaser.Scene, saber: Phaser.Physics.Arcade.Sprite, target: Phaser.Physics.Arcade.Sprite) {
        if (!saber.active || !target.active) return;

        target.destroy();

        // Add score for enemies, maybe not for projectiles
        if (target.texture && !['rocket', 'gavel', 'fake_news', 'soundwave', 'disinfo_pulse'].includes(target.texture.key)) {
            (scene as any).score += 150;
            if ((scene as any).scoreText) {
                (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            }
            (scene as any).createFloatingText(target.x, target.y, "SLICED!", '#ffff00', 20);
        }
    }
}
