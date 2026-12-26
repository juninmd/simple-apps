import Phaser from 'phaser';

export class FlatGalaxyService {
    static triggerFlatMode(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isFlatMode) return;

        (scene as any).isFlatMode = true;
        (scene as any).createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "A TERRA É PLANA!", '#87ceeb', 40);
        scene.cameras.main.shake(300, 0.02);

        // Flatten player
        scene.tweens.add({
            targets: player,
            scaleY: 0.3,
            duration: 500,
            ease: 'Sine.easeInOut'
        });

        // Adjust player hitbox
        player.body.setSize(player.width, player.height * 0.3);
        player.body.setOffset(0, player.height * 0.35);

        // Flatten all current active groups (enemies, projectiles, etc) that might pose a threat
        const groupsToFlatten = [
             (scene as any).enemies,
             (scene as any).fakeNewsGroup,
             (scene as any).gavels,
             (scene as any).soundwaves,
             (scene as any).disinfoPulses,
             (scene as any).rockets,
             (scene as any).taxOrbs
        ];

        groupsToFlatten.forEach((group: Phaser.Physics.Arcade.Group) => {
             group.children.each((child: any) => {
                  if (child.active) {
                       scene.tweens.add({ targets: child, scaleY: 0.3, duration: 500 });
                  }
                  return true;
             });
        });

        scene.time.delayedCall(12000, () => {
             if (player && player.active) {
                 (scene as any).isFlatMode = false;
                 (scene as any).createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "A VERDADE RETORNA (GLOBO)", '#00ff00', 30);

                 scene.tweens.add({
                     targets: player,
                     scaleY: 1,
                     duration: 500,
                     ease: 'Sine.easeInOut'
                 });

                 // Revert player hitbox
                 // Using specific size to revert based on titan or gator mode is tricky, assume normal for simplicity or let next transformation handle it
                 if (!(scene as any).isTitanMode && !(scene as any).isGatorMode) {
                     player.body.setSize(player.width, player.height);
                     player.body.setOffset(0, 0);
                 }

                 // For simplicity, we just reset scaleY for active enemies. Future spawns will be normal scale.
                 groupsToFlatten.forEach((group: Phaser.Physics.Arcade.Group) => {
                     group.children.each((child: any) => {
                          if (child.active) {
                               scene.tweens.add({ targets: child, scaleY: 1, duration: 500 });
                          }
                          return true;
                     });
                 });
             }
        });
    }
}
