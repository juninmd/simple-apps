import Phaser from 'phaser';

export class ReptilianService {
    static transform(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isReptilianMode) return;

        (scene as any).isReptilianMode = true;

        // Save original states if they aren't saved by another transformation
        if (!(player as any).originalTexture) {
            (player as any).originalTexture = player.texture.key;
        }

        // Visual Transformation
        player.setTexture('reptilian_ship');
        player.setTint(0x00ff00); // Give it an extra green glow
        player.body.setSize(70, 70); // Make it slightly larger/bulkier

        // Text notification
        (scene as any).createFloatingText(player.x, player.y, "SWAMP MODE INITIATED!", '#00ff00', 30);

        // Add some score for finding the secret
        (scene as any).score += 500;
        if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);

        // Set a timer to revert
        scene.time.delayedCall(15000, () => {
            if (player && player.active) {
                (scene as any).isReptilianMode = false;
                player.setTexture((player as any).originalTexture || 'player');
                player.clearTint();
                player.body.setSize(50, 60); // Reset to default size
                (scene as any).createFloatingText(player.x, player.y, "MUTATION SUBSIDED", '#aaaaaa', 20);
            }
        });
    }
}
