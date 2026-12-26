import Phaser from 'phaser';

export class BactaPouchService {
    public static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, gasClouds: Phaser.Physics.Arcade.Group) {
        // Subtle Bolsonaro allegory: "Bolsa de Colostomia" mixed with Star Wars "Bacta Tank"
        // Grants temporary invincibility and leaves a toxic/healing cloud trail

        (scene as any).isUnbreakable = true;
        player.setTint(0x00ffcc); // Bacta fluid color
        (scene as any).createFloatingText(player.x, player.y - 40, "BACTA INFUSION!", '#00ffcc', 30);
        scene.cameras.main.flash(300, 0, 255, 204);

        // State variables on player for the update loop
        (player as any).isBactaActive = true;
        (player as any).bactaTimer = scene.time.now + 8000; // 8 seconds duration
        (player as any).lastTrailDrop = scene.time.now;

        scene.time.delayedCall(8000, () => {
            if (player && player.active) {
                (player as any).isBactaActive = false;
                if (!(scene as any).isTitanMode && !(scene as any).isHitchhiking && !(scene as any).isImponderable) {
                    (scene as any).isUnbreakable = false;
                    player.clearTint();
                }
            }
        });
    }

    public static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, gasClouds: Phaser.Physics.Arcade.Group, time: number) {
        if ((player as any).isBactaActive && time > (player as any).lastTrailDrop) {
            // Drop a toxic/bacta gas cloud behind the player
            // Reusing the existing gas_cloud asset
            const cloud = gasClouds.get(player.x, player.y, 'gas_cloud');
            if (cloud) {
                cloud.setActive(true);
                cloud.setVisible(true);
                cloud.setAlpha(0.6); // Slightly transparent
                cloud.body.enable = true;
                cloud.setVelocity(0, 0);

                // Cloud dissipates after 2 seconds
                scene.time.delayedCall(2000, () => {
                    if (cloud.active) {
                        cloud.destroy();
                    }
                });
            }
            (player as any).lastTrailDrop = time + 200; // Drop trail every 200ms
        }
    }
}
