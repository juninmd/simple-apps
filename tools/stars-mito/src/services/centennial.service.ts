import Phaser from 'phaser';

export class CentennialService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isCentennialSecrecyActive) return;

        (scene as any).isCentennialSecrecyActive = true;
        (scene as any).createFloatingText(player.x, player.y, "100-YEAR SECRECY!", '#888888', 30);
        scene.cameras.main.flash(500, 136, 136, 136);

        // Make the player somewhat invisible and immune to collisions
        player.setAlpha(0.3);
        (scene as any).isUnbreakable = true;

        // Disable player shooting for the duration? Actually let's let them shoot, just invisible

        // Add particles
        const secrecyEmitter = scene.add.particles(0, 0, 'bullet', {
            speed: { min: -50, max: 50 },
            scale: { start: 0.5, end: 0 },
            lifespan: 1000,
            blendMode: 'ADD',
            tint: 0x888888,
            follow: player,
            emitting: true,
            quantity: 1
        });
        secrecyEmitter.setDepth(14);

        // Deactivate after 15 seconds
        scene.time.delayedCall(15000, () => {
            if (player && player.active) {
                (scene as any).isCentennialSecrecyActive = false;

                // Keep Unbreakable if Titan, Gator, or Speeder mode is active
                if (!(scene as any).isTitanMode && !(scene as any).isGatorMode && !(scene as any).isSpeederMode && !(scene as any).isHitchhiking && !(scene as any).isCarbonite) {
                    (scene as any).isUnbreakable = false;
                }

                player.setAlpha(1);
                secrecyEmitter.destroy();
                (scene as any).createFloatingText(player.x, player.y, "SECRECY LIFTED!", '#ff0000', 25);
            }
        });
    }
}
