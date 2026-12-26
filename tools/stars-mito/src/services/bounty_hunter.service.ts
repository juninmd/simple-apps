import Phaser from 'phaser';

export class BountyHunterService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, mercenaryGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y, "CAC-DALORIANS ASSEMBLE!", '#ff8c00', 30);
        scene.cameras.main.flash(300, 255, 140, 0);

        for (let i = 0; i < 3; i++) {
            const offsetX = (i - 1) * 40;
            const mercenary = mercenaryGroup.get(player.x + offsetX, player.y + 30, 'cac_mercenary') as Phaser.Physics.Arcade.Sprite;
            if (mercenary) {
                mercenary.setActive(true);
                mercenary.setVisible(true);
                mercenary.setTint(0xff8c00);
                mercenary.setData('hp', 3);
                mercenary.setData('target', null);
            }
        }
    }

    static update(scene: Phaser.Scene, mercenaryGroup: Phaser.Physics.Arcade.Group, enemiesGroup: Phaser.Physics.Arcade.Group, time: number) {
        mercenaryGroup.children.each((mercObj) => {
            const merc = mercObj as Phaser.Physics.Arcade.Sprite;
            if (!merc.active) return true;

            let target = merc.getData('target') as Phaser.Physics.Arcade.Sprite;

            // Retarget if no target or target is dead
            if (!target || !target.active) {
                target = this.findNearestEnemy(merc, enemiesGroup);
                merc.setData('target', target);
            }

            if (target && target.active) {
                // Home in on target
                scene.physics.moveToObject(merc, target, 250);
            } else {
                // Idle drift up
                merc.setVelocity(0, -100);
            }

            // Cleanup offscreen
            if (merc.y < -50 || merc.y > scene.scale.height + 50 || merc.x < -50 || merc.x > scene.scale.width + 50) {
                merc.destroy();
            }

            return true;
        });
    }

    static hitEnemy(scene: Phaser.Scene, mercenary: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite) {
        if (!mercenary.active || !enemy.active) return;
        enemy.destroy();

        let hp = (mercenary as any).hp - 1;
        (mercenary as any).hp = hp;

        // Explosion/hit effect
        (scene as any).createFloatingText(enemy.x, enemy.y, "BOUNTY CLAIMED!", '#ff8c00', 20);

        // Flash white
        mercenary.setTintFill(0xffffff);
        scene.time.delayedCall(100, () => {
            if (mercenary.active) mercenary.setTint(0xff8c00);
        });

        if (hp <= 0) {
            mercenary.destroy();
        } else {
            // Retarget
            mercenary.setData('target', null);
        }
    }

    private static findNearestEnemy(source: Phaser.Physics.Arcade.Sprite, enemiesGroup: Phaser.Physics.Arcade.Group): Phaser.Physics.Arcade.Sprite | null {
        let nearest: Phaser.Physics.Arcade.Sprite | null = null;
        let minDistance = Number.MAX_VALUE;

        enemiesGroup.children.each((enemyObj) => {
            const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;
            if (enemy.active && enemy.y > 0) {
                const distance = Phaser.Math.Distance.Between(source.x, source.y, enemy.x, enemy.y);
                if (distance < minDistance) {
                    minDistance = distance;
                    nearest = enemy;
                }
            }
            return true;
        });

        return nearest;
    }
}
