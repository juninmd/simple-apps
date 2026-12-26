import Phaser from 'phaser';

export class CarboniteService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isCarbonite) return;

        (scene as any).isCarbonite = true;
        (scene as any).isUnbreakable = true;

        (scene as any).createFloatingText(player.x, player.y, "INELEGIBLE! (CARBONITE)", '#aaaaaa', 30);
        scene.cameras.main.shake(200, 0.05);

        // Visual Transformation
        player.setTexture('carbonite_block');
        player.body.setSize(40, 60);

        player.setTint(0x888888);

        // Timer to revert
        scene.time.delayedCall(8000, () => {
            if (player && player.active) {
                (scene as any).isCarbonite = false;
                if (!(scene as any).isTitanMode && !(scene as any).isHitchhiking && !(scene as any).isImponderable && !(scene as any).isSpeederMode) {
                    (scene as any).isUnbreakable = false;
                }
                player.setTexture('player');
                player.clearTint();
                player.body.setSize(50, 60); // Reset size
                (scene as any).createFloatingText(player.x, player.y, "ELIGIBLE ONCE MORE!", '#00ff00', 25);
            }
        });
    }

    static handleDeflection(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, projectile: Phaser.Physics.Arcade.Sprite) {
        if (!(scene as any).isCarbonite || !projectile.active) return;

        // Bouncing it back
        projectile.body.velocity.y = -Math.abs(projectile.body.velocity.y) * 1.5;
        projectile.body.velocity.x += Phaser.Math.Between(-100, 100);
        projectile.setTint(0xaaaaaa);
        projectile.setData('reflected', true);

        (scene as any).createFloatingText(projectile.x, projectile.y, "REFLECTED!", '#aaaaaa', 15);
    }
}
