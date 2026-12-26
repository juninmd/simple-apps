import Phaser from 'phaser';

export class DataCourierService {
    static activateMirage(scene: Phaser.Scene, player: any, dataBytesGroup: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isMirageActive) return; // Prevent multiple activations

        (scene as any).isMirageActive = true;
        (scene as any).createFloatingText(player.x, player.y, "DESERT MIRAGE ACTIVATED!", '#ffd700', 25);

        // Save original stats
        const originalTint = player.tintTopLeft; // Could be no tint
        const originalSpeed = (scene as any).playerSpeed;

        // Apply buffs
        (scene as any).playerSpeed = originalSpeed * 1.5;
        player.setTint(0xffd700);
        player.setAlpha(0.7);

        // Make player invincible
        (scene as any).isInvincible = true;

        // Periodic drops
        const dropEvent = scene.time.addEvent({
            delay: 500,
            loop: true,
            callback: () => {
                if (!player.active) {
                    dropEvent.remove();
                    return;
                }
                const dataByte = dataBytesGroup.get(player.x, player.y, 'data_byte');
                if (dataByte) {
                    dataByte.setActive(true);
                    dataByte.setVisible(true);
                    dataByte.setVelocity(0, 50); // Slowly fall down
                }
            }
        });

        // Cleanup after 8 seconds
        scene.time.delayedCall(8000, () => {
            dropEvent.remove();
            if (player && player.active) {
                (scene as any).playerSpeed = originalSpeed;
                player.clearTint();
                player.setAlpha(1.0);
                (scene as any).isInvincible = false;
                (scene as any).isMirageActive = false;
                (scene as any).createFloatingText(player.x, player.y, "MIRAGE FADED", '#ffffff', 20);
            }
        });
    }

    static collectDataByte(scene: Phaser.Scene, player: any, dataByte: any) {
        dataByte.destroy();
        (scene as any).score += 150;
        if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        (scene as any).createFloatingText(player.x, player.y, "+150 DATA", '#00ffcc', 16);
    }
}
