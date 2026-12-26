import Phaser from 'phaser';

export class SpeederService {
    static activateSpeeder(scene: Phaser.Scene, player: any) {
        if (player.scene && (scene as any).isSpeederMode) return;

        (scene as any).isSpeederMode = true;
        (scene as any).isUnbreakable = true;

        // Visual Transformation
        player.setTexture('player_speeder');
        player.body.setSize(80, 40); // Speeder is wider, less tall

        (scene as any).createFloatingText(player.x, player.y, "MYTHIC SPEEDER!", '#00ffff', 40);

        // Add water ripple / jet-ski wake effect
        const wakeEmitter = scene.add.particles(0, 0, 'bullet', {
            speed: { min: 50, max: 150 },
            scale: { start: 0.8, end: 0 },
            lifespan: 600,
            blendMode: 'ADD',
            tint: 0x00aaff,
            follow: player,
            followOffset: { x: 0, y: 20 },
            angle: { min: 80, max: 100 },
            emitting: true,
            quantity: 2
        });
        wakeEmitter.setDepth(8);

        // Timer to revert
        scene.time.delayedCall(12000, () => {
            if (player && player.active) {
                (scene as any).isSpeederMode = false;
                if (!(scene as any).isTitanMode && !(scene as any).isHitchhiking && !(scene as any).isImponderable) {
                    (scene as any).isUnbreakable = false;
                }
                player.setTexture('player');
                player.body.setSize(50, 60); // Reset size
                wakeEmitter.destroy();
                (scene as any).createFloatingText(player.x, player.y, "SPEEDER LOST!", '#ffaa00', 25);
            }
        });
    }

    static update(scene: Phaser.Scene, player: any, projectileGroups: Phaser.Physics.Arcade.Group[]) {
        if (!(scene as any).isSpeederMode || !player.active) return;

        // Auto-deflect projectiles while in speeder mode
        projectileGroups.forEach(group => {
            group.children.each((projectile: any) => {
                if (projectile && projectile.active) {
                    const distance = Phaser.Math.Distance.Between(player.x, player.y, projectile.x, projectile.y);
                    if (distance < 100) {
                        // Repulse projectiles
                        projectile.body.velocity.y = -Math.abs(projectile.body.velocity.y);
                        projectile.body.velocity.x += Phaser.Math.Between(-200, 200);
                        projectile.setTint(0x00ffff); // Show it's deflected
                    }
                }
                return true;
            });
        });
    }

    static hitEnemyPiercing(scene: Phaser.Scene, speeder: any, enemy: any) {
        if (!(scene as any).isSpeederMode || !enemy.active) return;

        enemy.destroy();
        (scene as any).score += 250;
        if ((scene as any).scoreText) {
             (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }
        (scene as any).createFloatingText(enemy.x, enemy.y, "RAMMED!", '#00ffff');
        scene.cameras.main.shake(100, 0.01);
    }
}
