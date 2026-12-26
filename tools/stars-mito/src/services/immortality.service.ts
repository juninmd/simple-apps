import Phaser from 'phaser';

export class ImmortalityService {
    static activate(scene: Phaser.Scene, player: any) {
        if (player.scene && (scene as any).isImmortalMode) return;

        (scene as any).isImmortalMode = true;
        (scene as any).isUnbreakable = true;

        // Visual Transformation
        player.setTexture('immortality_motorcycle');
        player.body.setSize(80, 40); // Motorcyle is wider, less tall

        (scene as any).createFloatingText(player.x, player.y, "IMMORTAL!", '#00ff00', 40);
        scene.cameras.main.flash(500, 0, 255, 0);

        // Add water ripple / jet-ski wake effect or fire effect
        const wakeEmitter = scene.add.particles(0, 0, 'bullet', {
            speed: { min: 50, max: 150 },
            scale: { start: 0.8, end: 0 },
            lifespan: 600,
            blendMode: 'ADD',
            tint: 0x00ff00,
            follow: player,
            followOffset: { x: 0, y: 20 },
            angle: { min: 80, max: 100 },
            emitting: true,
            quantity: 2
        });
        wakeEmitter.setDepth(8);

        // Timer to revert
        scene.time.delayedCall(15000, () => {
            if (player && player.active) {
                (scene as any).isImmortalMode = false;
                if (!(scene as any).isTitanMode && !(scene as any).isHitchhiking && !(scene as any).isImponderable && !(scene as any).isSpeederMode) {
                    (scene as any).isUnbreakable = false;
                }
                player.setTexture('player');
                player.body.setSize(50, 60); // Reset size
                wakeEmitter.destroy();
                (scene as any).createFloatingText(player.x, player.y, "MORTALITY RESTORED", '#ff0000', 25);
            }
        });
    }

    static hitEnemyPiercing(scene: Phaser.Scene, player: any, enemy: any) {
        if (!(scene as any).isImmortalMode || !enemy.active) return;

        enemy.destroy();
        (scene as any).score += 250;
        if ((scene as any).scoreText) {
             (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }
        (scene as any).createFloatingText(enemy.x, enemy.y, "RAMMED!", '#00ff00');
        scene.cameras.main.shake(100, 0.01);
    }
}
