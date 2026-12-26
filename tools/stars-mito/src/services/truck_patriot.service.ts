import Phaser from 'phaser';

export class TruckPatriotService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, heavyTransports: Phaser.Physics.Arcade.Group) {
        const gameScene = scene as any;
        if (gameScene.createFloatingText) {
            gameScene.createFloatingText(player.x, player.y - 40, "FRONT BUMPER PROTOCOL INITIATED!", '#ffff00', 25);
        }
        scene.cameras.main.flash(300, 255, 255, 0);

        // Spawn massive heavy transport below player
        const truck = heavyTransports.get(player.x, scene.scale.height + 150, 'heavy_transport');
        if (truck) {
            truck.setActive(true);
            truck.setVisible(true);
            truck.setDepth(player.depth - 1);
            truck.body.enable = true;
            truck.setData('isPatriotTruck', true);
            truck.setData('attachedPlayer', null);

            // It moves upwards
            truck.setVelocityY(-250);

            // Big hitbox
            const body = truck.body as Phaser.Physics.Arcade.Body;
            body.setSize(100, 200);
            body.setAllowGravity(false);

            // Optional: destroy after 10 seconds to prevent lingering
            scene.time.delayedCall(10000, () => {
                if (truck && truck.active) {
                    if (truck.getData('attachedPlayer')) {
                        gameScene.isUnbreakable = false;
                        gameScene.isHitchhiking = false;
                    }
                    truck.destroy();
                }
            });
        }
    }

    static handleOverlap(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, truck: Phaser.Physics.Arcade.Sprite) {
        const gameScene = scene as any;
        if (truck.active && player.active && !truck.getData('attachedPlayer') && !gameScene.isHitchhiking) {
            truck.setData('attachedPlayer', player);
            gameScene.isHitchhiking = true;
            gameScene.isUnbreakable = true;

            if (gameScene.createFloatingText) {
                gameScene.createFloatingText(player.x, player.y, "HITCHHIKING!", '#ffff00', 20);
            }
        }
    }

    static update(scene: Phaser.Scene, heavyTransports: Phaser.Physics.Arcade.Group) {
        const gameScene = scene as any;
        heavyTransports.children.each((truck: any) => {
            if (truck && truck.active) {
                const player = truck.getData('attachedPlayer');
                if (player && player.active) {
                    // Force player to be on the front bumper
                    player.x = truck.x;
                    player.y = truck.y - 120; // 120 pixels above the center of the truck

                    // The player can only move left/right slightly or not at all
                    player.setVelocityY(0);
                }

                // If it goes off the top screen, destroy
                if (truck.y < -300) {
                    if (player && player.active) {
                        gameScene.isUnbreakable = false;
                        gameScene.isHitchhiking = false;
                        player.setVelocity(0,0);
                    }
                    truck.destroy();
                }
            }
            return true;
        });
    }

    static hitEnemy(scene: Phaser.Scene, truck: Phaser.Physics.Arcade.Sprite, enemy: Phaser.Physics.Arcade.Sprite) {
        if (!truck.active || !enemy.active) return;

        enemy.destroy();
        const gameScene = scene as any;
        gameScene.score += 150;
        if (gameScene.scoreText) {
            gameScene.scoreText.setText(`SCORE: ${gameScene.score}`);
        }

        if (gameScene.createFloatingText) {
            gameScene.createFloatingText(enemy.x, enemy.y, "BULLDOZED!", '#ffff00', 16);
        }
    }
}
