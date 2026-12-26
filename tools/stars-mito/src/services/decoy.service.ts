import Phaser from 'phaser';

export class DecoyService {
    static spawnDecoy(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite): Phaser.Physics.Arcade.Sprite | null {
        if (!player || !player.active) return null;

        // Create the decoy using the player's texture
        const decoy = scene.physics.add.sprite(player.x, player.y, player.texture.key);
        decoy.setAlpha(0.5);
        decoy.setTint(0x00ffff); // Holographic blue tint
        decoy.setDepth(player.depth - 1);
        decoy.setImmovable(true);
        decoy.body.enable = true;

        // Add a scanning line effect
        const scanline = scene.add.rectangle(decoy.x, decoy.y - 30, decoy.width, 2, 0xffffff, 0.8);
        scene.tweens.add({
            targets: scanline,
            y: decoy.y + 30,
            duration: 1000,
            yoyo: true,
            repeat: -1
        });

        // Set the active decoy on the scene to draw fire
        (scene as any).activeDecoy = decoy;
        (scene as any).createFloatingText(decoy.x, decoy.y - 40, "HOLO-DECOY DEPLOYED!", '#00ffff', 20);

        // Destroy after 5 seconds
        scene.time.delayedCall(5000, () => {
            if (decoy && decoy.active) {
                // Quick fade out
                scene.tweens.add({
                    targets: decoy,
                    alpha: 0,
                    scale: 1.5,
                    duration: 300,
                    onComplete: () => {
                        decoy.destroy();
                        scanline.destroy();
                        if ((scene as any).activeDecoy === decoy) {
                            (scene as any).activeDecoy = null;
                        }
                    }
                });
            } else {
                 scanline.destroy();
            }
        });

        return decoy;
    }

    static getTarget(scene: Phaser.Scene, defaultTarget: any): any {
        const decoy = (scene as any).activeDecoy;
        if (decoy && decoy.active) {
            return decoy;
        }
        return defaultTarget;
    }
}
