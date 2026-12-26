import Phaser from 'phaser';

export class AllocationService {
    static spawnCruiser(scene: any, cruisersGroup: Phaser.Physics.Arcade.Group) {
        if (cruisersGroup.countActive(true) > 0) return;

        const x = Phaser.Math.Between(150, scene.scale.width - 150);
        const cruiser = cruisersGroup.get(x, -100, 'allocation_cruiser');
        if (cruiser) {
            cruiser.setActive(true);
            cruiser.setVisible(true);
            cruiser.setVelocityY(40); // Moves very slowly down
            cruiser.body.enable = true;
            cruiser.body.setSize(180, 80);
            cruiser.setDepth(15);

            scene.createFloatingText(x, 50, "SECRET ALLOCATION DETECTED!", '#ffd700', 25);
            scene.cameras.main.shake(300, 0.01);
        }
    }

    static handlePlayerCollision(scene: any, player: any, cruiser: any, enemiesGroup: Phaser.Physics.Arcade.Group) {
        // Player pays the "toll"
        cruiser.destroy();

        const cost = Phaser.Math.Between(300, 800);
        scene.score = Math.max(0, scene.score - cost);
        if (scene.scoreText) scene.scoreText.setText(`SCORE: ${scene.score}`);

        scene.createFloatingText(player.x, player.y - 30, "BUDGET APPROVED!", '#00ff00', 40);
        scene.createFloatingText(player.x, player.y + 10, `-${cost} CREDITS`, '#ff0000', 20);

        scene.cameras.main.flash(500, 0, 255, 0); // Green flash

        // Wipe out all enemies
        enemiesGroup.children.each((enemy: any) => {
            if (enemy.active && enemy.y > 0 && enemy.y < scene.scale.height) {
                scene.createExplosion(enemy.x, enemy.y);
                enemy.destroy();

                // Turn enemies into cash/drops
                if (scene.goldenDrops) {
                    const drop = scene.goldenDrops.get(enemy.x, enemy.y, 'golden_drop');
                    if (drop) {
                        drop.setActive(true);
                        drop.setVisible(true);
                        drop.body.enable = true;
                        drop.setVelocityY(100);
                    }
                }
            }
            return true;
        });

        // Temporary invincibility (The Center protects you)
        scene.isUnbreakable = true;
        player.setTint(0x00ff00);

        scene.time.delayedCall(4000, () => {
            if (player && player.active) {
                if (!scene.isTitanMode && !scene.isAquaDashing) {
                    scene.isUnbreakable = false;
                    player.clearTint();
                }
            }
        });
    }

    static handleBulletCollision(scene: any, cruiser: any, bullet: any) {
        // Reflect bullets back towards the player
        bullet.setVelocityY(-bullet.body.velocity.y);
        bullet.setVelocityX(Phaser.Math.Between(-100, 100));
        bullet.setTint(0xff0000); // Turns red (hostile)

        // Let it hit the player by taking it out of the player's bullets group and into enemy projectiles (or fake news)
        // Since we can't easily change groups in this context without breaking iterators, we'll destroy the bullet and spawn a fake news
        if (scene.fakeNewsGroup) {
            const fakeNews = scene.fakeNewsGroup.get(bullet.x, bullet.y + 20, 'fake_news');
            if (fakeNews) {
                fakeNews.setActive(true);
                fakeNews.setVisible(true);
                fakeNews.setTint(0xff0000);
                scene.physics.moveToObject(fakeNews, scene.player, 300);
            }
        }

        bullet.destroy();

        // Randomly show text
        if (Math.random() > 0.7) {
            scene.createFloatingText(cruiser.x, cruiser.y + 30, "IMMUNE TO SCRUTINY!", '#ff0000', 20);
        }
    }
}
