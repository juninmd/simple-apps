import Phaser from 'phaser';

export class IpirangaStationService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        (scene as any).createFloatingText(player.x, player.y, "ASK THE OUTPOST CHIEF!", '#00ffff', 35);

        // Grant temporary 5-second invincibility
        if (!(scene as any).isUnbreakable) {
             (scene as any).isUnbreakable = true;
             player.setTint(0x00ffff);
             scene.time.delayedCall(5000, () => {
                 (scene as any).isUnbreakable = false;
                 if (!(scene as any).isHitchhiking && !(scene as any).isTitanMode && !(scene as any).isImponderable) {
                     player.clearTint();
                 }
             });
        }

        // Restore fuel/ammo if applicable
        if ((scene as any).fuelCount !== undefined) {
             (scene as any).fuelCount = 5;
             (scene as any).createFloatingText(player.x, player.y + 20, "SUPPLIES MAXED!", '#00ff00', 20);
        }

        // Unleash a barrage of automatic homing lasers
        const numLasers = 20;
        let delay = 0;
        for (let i = 0; i < numLasers; i++) {
             scene.time.delayedCall(delay, () => {
                 if (player.active) {
                     const laser = (scene as any).bullets.get(player.x, player.y - 40, 'bullet');
                     if (laser) {
                         laser.setActive(true);
                         laser.setVisible(true);
                         laser.setTint(0x00ffff);
                         laser.setScale(1.5);

                         // Find target
                         const target = this.getClosestEnemy(scene, player);
                         if (target) {
                             scene.physics.moveToObject(laser, target, 600);
                         } else {
                             laser.setVelocityY(-600);
                             laser.setVelocityX(Phaser.Math.Between(-200, 200));
                         }

                         // Reset scale/tint after lifetime
                         scene.time.delayedCall(2000, () => {
                             if (laser) {
                                 laser.clearTint();
                                 laser.setScale(1);
                             }
                         });
                     }
                 }
             });
             delay += 100; // 0.1s between each shot
        }
    }

    private static getClosestEnemy(scene: Phaser.Scene, source: any) {
        let closest: any = null;
        let minDistance = Infinity;

        const groups = [(scene as any).enemies, (scene as any).boss, (scene as any).crimsonLeviathans];
        groups.forEach(group => {
             if (group && group.children) {
                 group.children.each((enemy: any) => {
                     if (enemy.active) {
                         const dist = Phaser.Math.Distance.Between(source.x, source.y, enemy.x, enemy.y);
                         if (dist < minDistance) {
                             minDistance = dist;
                             closest = enemy;
                         }
                     }
                     return true;
                 });
             } else if (group && group.active) { // For boss
                 const dist = Phaser.Math.Distance.Between(source.x, source.y, group.x, group.y);
                 if (dist < minDistance) {
                     minDistance = dist;
                     closest = group;
                 }
             }
        });

        return closest;
    }
}
