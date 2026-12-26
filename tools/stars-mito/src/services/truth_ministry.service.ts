import Phaser from 'phaser';

export class TruthMinistryService {
    static spawnShip(scene: Phaser.Scene, group: Phaser.Physics.Arcade.Group) {
        if (group.countActive(true) > 0) return; // Only one at a time

        const x = Phaser.Math.Between(100, scene.scale.width - 100);
        const ship = group.get(x, -100, 'truth_ministry_ship');

        if (ship) {
            ship.setActive(true);
            ship.setVisible(true);
            ship.setVelocityY(50);
            ship.body.enable = true;
            (ship as any).hp = 15; // Tough to kill

            // Hover pattern
            scene.time.delayedCall(4000, () => {
                if (ship.active) {
                    ship.setVelocityY(0);
                    // Sway left and right
                    scene.tweens.add({
                        targets: ship,
                        x: ship.x + Phaser.Math.Between(50, 150) * (Math.random() > 0.5 ? 1 : -1),
                        duration: 3000,
                        yoyo: true,
                        repeat: -1,
                        ease: 'Sine.easeInOut'
                    });
                }
            });

            // Leave eventually
            scene.time.delayedCall(15000, () => {
                if (ship.active) {
                    ship.setVelocityY(-150);
                }
            });
        }
    }

    static applyCensorshipAura(scene: Phaser.Scene, player: any, group: Phaser.Physics.Arcade.Group) {
        let isPlayerNear = false;

        group.children.each((ship: any) => {
            if (ship.active && player.active) {
                const distance = Phaser.Math.Distance.Between(player.x, player.y, ship.x, ship.y);
                if (distance < 250) { // Censorship aura radius
                    isPlayerNear = true;
                    // Visual feedback: Draw a faint line or tint the player
                    if (Math.floor(scene.time.now / 100) % 2 === 0) {
                        player.setTint(0xff0000);
                    }
                }
            }
            return true;
        });

        // Store state on scene to handle logic in update
        if (isPlayerNear) {
            (scene as any).invertedControls = true;
            if (!(scene as any)._hasWarnedMinistry) {
                (scene as any).createFloatingText(player.x, player.y - 30, "TRUTH MINISTRY AURA!", '#ff0000', 25);
                (scene as any)._hasWarnedMinistry = true;
            }
        } else {
            if ((scene as any).invertedControls) {
                (scene as any).invertedControls = false;
                if (!player.getData('isSpecialTinted') && !(scene as any).isUnbreakable) {
                    player.clearTint();
                }
                (scene as any)._hasWarnedMinistry = false;
            }
        }
    }

    static hitShip(scene: Phaser.Scene, ship: any, projectile: any) {
        if (!ship.active) return;

        // Pierce through or destroy projectile
        if (!projectile.isFlashdrive && !projectile.isTitanBeam) {
            projectile.destroy();
        }

        (ship as any).hp -= 1;

        // Flash ship
        ship.setTint(0xffffff);
        scene.time.delayedCall(50, () => {
            if (ship.active) ship.clearTint();
        });

        if ((ship as any).hp <= 0) {
            ship.destroy();
            (scene as any).score += 1500;
            if ((scene as any).scoreText) {
                (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            }
            (scene as any).createFloatingText(ship.x, ship.y, "MINISTRY DOWN!", '#00ff00', 30);

            // Drop powerups as a reward
            for(let i=0; i<3; i++) {
                const coin = (scene as any).coins.get(ship.x + Phaser.Math.Between(-30, 30), ship.y + Phaser.Math.Between(-30, 30), 'golden_drop');
                if (coin) {
                    coin.setActive(true); coin.setVisible(true); coin.setVelocityY(100); coin.body.enable = true;
                }
            }
        }
    }
}
