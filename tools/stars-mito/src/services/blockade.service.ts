import Phaser from 'phaser';

export class BlockadeService {
    static spawnBlockade(scene: Phaser.Scene, blockadeGroup: Phaser.Physics.Arcade.Group) {
        const numShips = Phaser.Math.Between(3, 5);
        const startX = (scene.scale.width - (numShips * 100)) / 2 + 50;

        for (let i = 0; i < numShips; i++) {
            const ship = blockadeGroup.get(startX + (i * 100), -50, 'blockade_ship');
            if (ship) {
                ship.setActive(true);
                ship.setVisible(true);
                ship.setVelocityY(50); // Move slowly downwards
                ship.body.enable = true;
                ship.body.setImmovable(true);

                // Blockade ships are tough
                ship.setData('hp', 5);
                ship.setData('isBlockade', true);
            }
        }

        if ((scene as any).createFloatingText) {
            (scene as any).createFloatingText(scene.scale.width / 2, scene.scale.height / 3, "TRADE BLOCKADE DETECTED!", '#ff0000', 30);
        }
    }

    static hitBlockade(scene: Phaser.Scene, ship: Phaser.Physics.Arcade.Sprite, projectile: Phaser.Physics.Arcade.Sprite, blockadeGroup: Phaser.Physics.Arcade.Group) {
        if (!ship.active || !projectile.active) return;

        // Destroy projectile (unless it's a piercing one, handle that logic in game scene)
        if (!(projectile as any).isTitanBeam && !(projectile as any).isAstralBeam && !(projectile as any).isFlashdrive) {
            projectile.destroy();
        }

        let hp = ship.getData('hp') - 1;

        // Flash ship
        ship.setTint(0xff0000);
        scene.time.delayedCall(100, () => {
            if (ship.active) ship.clearTint();
        });

        if (hp <= 0) {
            this.destroyShip(scene, ship, blockadeGroup);
        } else {
            ship.setData('hp', hp);
        }
    }

    private static destroyShip(scene: Phaser.Scene, ship: Phaser.Physics.Arcade.Sprite, blockadeGroup: Phaser.Physics.Arcade.Group) {
        const x = ship.x;
        const y = ship.y;
        ship.destroy();

        if ((scene as any).score !== undefined) {
            (scene as any).score += 200;
            if ((scene as any).scoreText) {
                (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            }
        }

        scene.cameras.main.shake(100, 0.01);

        // Create an explosion effect
        const explosion = scene.add.circle(x, y, 10, 0xffaa00);
        scene.tweens.add({
            targets: explosion,
            scale: 5,
            alpha: 0,
            duration: 300,
            onComplete: () => explosion.destroy()
        });

        // Chain reaction: Damage nearby blockades
        blockadeGroup.getChildren().forEach((otherShip: any) => {
            if (otherShip.active && otherShip !== ship) {
                const dist = Phaser.Math.Distance.Between(x, y, otherShip.x, otherShip.y);
                if (dist < 150) { // If close enough
                    let otherHp = otherShip.getData('hp') - 2; // Explosive damage

                    otherShip.setTint(0xff0000);
                    scene.time.delayedCall(100, () => {
                        if (otherShip.active) otherShip.clearTint();
                    });

                    if (otherHp <= 0) {
                        // Delay the chain reaction slightly for visual effect
                        scene.time.delayedCall(100, () => {
                            if (otherShip.active) {
                                this.destroyShip(scene, otherShip, blockadeGroup);
                            }
                        });
                    } else {
                        otherShip.setData('hp', otherHp);
                    }
                }
            }
        });
    }
}
