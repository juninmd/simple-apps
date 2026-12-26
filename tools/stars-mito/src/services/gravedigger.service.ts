import Phaser from 'phaser';
import { GameScene } from '../scenes/game.scene';

export class GravediggerService {
    /**
     * Activates the Gravedigger Mode (E daí? Não sou coveiro).
     * @param scene The GameScene instance.
     * @param player The player sprite.
     */
    static activate(scene: GameScene, player: Phaser.Physics.Arcade.Sprite): void {
        scene.isGravediggerMode = true;
        scene.isUnbreakable = true;

        // Grey tint for the mode
        player.setTint(0x777777);

        // Create floating text notification
        const x = player.x;
        const y = player.y - 30;
        const text = scene.add.text(x, y, "GRAVEDIGGER MODE!", {
            fontSize: '25px',
            color: '#777777',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 3
        }).setOrigin(0.5);

        scene.tweens.add({
            targets: text,
            y: y - 50,
            alpha: 0,
            duration: 1500,
            onComplete: () => text.destroy()
        });

        // Revert mode after 8 seconds
        scene.time.delayedCall(8000, () => {
            if (player && player.active) {
                scene.isGravediggerMode = false;
                // Important to not clear if in another invulnerability state, but GameScene handles this normally,
                // we'll just clear the tint directly if safe.
                if (!scene.isTitanMode && !scene.isGatorMode) {
                    player.clearTint();
                    scene.isUnbreakable = false;
                }
            }
        });
    }

    /**
     * Spawn a space tombstone when an enemy is destroyed during Gravedigger mode.
     * @param scene The GameScene instance.
     * @param tombstones The physics group for space tombstones.
     * @param x X coordinate of destroyed enemy.
     * @param y Y coordinate of destroyed enemy.
     */
    static spawnTombstone(scene: GameScene, tombstones: Phaser.Physics.Arcade.Group, x: number, y: number): void {
        const tombstone = tombstones.get(x, y, 'space_tombstone');
        if (tombstone) {
            tombstone.setActive(true);
            tombstone.setVisible(true);
            tombstone.setVelocityY(100);
            tombstone.body.enable = true;
        }
    }
}
