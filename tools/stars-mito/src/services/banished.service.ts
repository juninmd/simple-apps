import Phaser from 'phaser';

export class BanishedService {
    static activateBanishment(scene: Phaser.Scene, player: any) {
        if ((scene as any).isBanished) return;

        (scene as any).isBanished = true;
        (scene as any).createFloatingText(player.x, player.y - 40, "BANISHED BY THE SUPREME COURT!", '#ff0000', 25);
        scene.cameras.main.flash(300, 255, 0, 0);

        player.setTint(0xff0000); // Red tint for banished

        scene.time.delayedCall(15000, () => {
            if (player && player.active) {
                (scene as any).isBanished = false;
                player.clearTint();
                (scene as any).createFloatingText(player.x, player.y - 40, "BANISHMENT LIFTED!", '#00ff00', 20);
            }
        });
    }

    static convertToZealot(scene: Phaser.Scene, player: any, zealotGroup: Phaser.Physics.Arcade.Group) {
        const zealot = zealotGroup.get(player.x, player.y, 'zealot_drone');
        if (zealot) {
            zealot.setActive(true);
            zealot.setVisible(true);
            zealot.setDepth(15);
            zealot.body.enable = true;
            (zealot as any).targetEnemy = null;
            (zealot as any).attackTimer = scene.time.now;
            (scene as any).createFloatingText(player.x, player.y, "ZEALOT SUMMONED!", '#ff0000', 16);
        }
    }

    static updateZealots(scene: Phaser.Scene, zealotGroup: Phaser.Physics.Arcade.Group, enemiesGroup: Phaser.Physics.Arcade.Group, time: number) {
        zealotGroup.children.each((zealot: any) => {
            if (zealot && zealot.active) {
                if ((zealot as any).targetEnemy && (zealot as any).targetEnemy.active) {
                    scene.physics.moveToObject(zealot, (zealot as any).targetEnemy, 400);
                    zealot.rotation = Phaser.Math.Angle.Between(zealot.x, zealot.y, (zealot as any).targetEnemy.x, (zealot as any).targetEnemy.y) + Math.PI / 2;
                } else if (time > (zealot as any).attackTimer) {
                    const target = this.findClosestEnemy(scene, zealot.x, zealot.y, enemiesGroup, 600);
                    if (target) {
                        (zealot as any).targetEnemy = target;
                        (zealot as any).attackTimer = time + 1000;
                    } else {
                        zealot.setVelocity(0, -300);
                    }
                }

                if (zealot.y < -50 || zealot.y > scene.scale.height + 50 || zealot.x < -50 || zealot.x > scene.scale.width + 50) {
                     zealot.destroy();
                }
            }
            return true;
        });
    }

    static hitEnemy(scene: Phaser.Scene, zealot: any, enemy: any) {
        if (zealot.active && enemy.active) {
            zealot.destroy();
            enemy.destroy();
            (scene as any).score += 200;
            if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            (scene as any).createFloatingText(enemy.x, enemy.y, "ZEALOT STRIKE!", '#ff0000');
            scene.cameras.main.shake(100, 0.01);
        }
    }

    private static findClosestEnemy(scene: Phaser.Scene, x: number, y: number, enemiesGroup: Phaser.Physics.Arcade.Group, range: number) {
        let closestDist = range;
        let closestEnemy = null;

        enemiesGroup.children.each((enemy: any) => {
            if (enemy && enemy.active && enemy.y > 0) {
                const dist = Phaser.Math.Distance.Between(x, y, enemy.x, enemy.y);
                if (dist < closestDist) {
                    closestDist = dist;
                    closestEnemy = enemy;
                }
            }
            return true;
        });

        if ((scene as any).bossActive && (scene as any).boss && (scene as any).boss.active) {
            const dist = Phaser.Math.Distance.Between(x, y, (scene as any).boss.x, (scene as any).boss.y);
            if (dist < closestDist) {
                closestEnemy = (scene as any).boss;
            }
        }

        return closestEnemy;
    }
}
