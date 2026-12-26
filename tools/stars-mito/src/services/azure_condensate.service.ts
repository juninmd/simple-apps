import Phaser from 'phaser';

export class AzureCondensateService {
    static activate(scene: Phaser.Scene, player: any) {
        if ((scene as any).isAzureCondensateActive) return;

        (scene as any).isAzureCondensateActive = true;
        (scene as any).isImponderableMode = true; // High fire rate from another powerup reuse

        (scene as any).createFloatingText(player.x, player.y, "AZURE CONDENSATE!", '#00bfff', 30);
        scene.cameras.main.flash(300, 0, 191, 255);

        // Visual effects on player
        player.setTint(0x00bfff);

        // Save original scale to restore later
        const originalScale = player.scaleX || 1;

        scene.tweens.add({
            targets: player,
            scaleX: originalScale * 1.5,
            scaleY: originalScale * 1.5,
            duration: 300,
            yoyo: false
        });

        // Effect wears off after 6 seconds
        scene.time.delayedCall(6000, () => {
            if (player && player.active) {
                (scene as any).isAzureCondensateActive = false;
                if (!(scene as any).isImponderable) {
                   (scene as any).isImponderableMode = false;
                }
                player.clearTint();

                scene.tweens.add({
                    targets: player,
                    scaleX: originalScale,
                    scaleY: originalScale,
                    duration: 300,
                    yoyo: false
                });

                (scene as any).createFloatingText(player.x, player.y, "EFFECT SUBSIDED", '#aaaaaa', 20);
            }
        });
    }
}
