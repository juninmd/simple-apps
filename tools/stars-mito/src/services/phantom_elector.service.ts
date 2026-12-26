import Phaser from 'phaser';

export class PhantomElectorService {
static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, phantomElectors: Phaser.Physics.Arcade.Group) {
        const anyScene = scene as any;
        if (anyScene.createFloatingText) {
            anyScene.createFloatingText(player.x, player.y - 40, "PHANTOM ELECTORS ONLINE!", '#00ffff', 25);
        }
        scene.cameras.main.flash(300, 0, 255, 255);
        // scene.sound.play('powerup', { volume: 0.5 }); // Assuming generic powerup sound

        // Create two phantom clones
        const leftClone = phantomElectors.get(player.x - 60, player.y, 'player');
        const rightClone = phantomElectors.get(player.x + 60, player.y, 'player');

        const clones = [leftClone, rightClone];

        clones.forEach(clone => {
            if (clone) {
                clone.setActive(true);
                clone.setVisible(true);
                clone.setAlpha(0.5); // Translucent
                clone.setTint(0x00ffff); // Cyan tint
                clone.setDepth(player.depth - 1);

                // Set metadata
                clone.setData('isPhantomElector', true);
                clone.setData('offsetX', clone === leftClone ? -60 : 60);
                clone.setData('offsetY', 0);
                clone.setData('expirationTime', scene.time.now + 12000); // 12 seconds duration
                clone.setData('lastFired', 0);
            }
        });
    }

static update(scene: Phaser.Scene, phantomElectors: Phaser.Physics.Arcade.Group, player: Phaser.Physics.Arcade.Sprite, time: number, bullets: Phaser.Physics.Arcade.Group) {
        phantomElectors.children.each((clone: any) => {
            if (clone && clone.active && clone.getData('isPhantomElector')) {
                // Check expiration
                if (time > clone.getData('expirationTime')) {
                    clone.destroy();
                    return true;
                }

                // Follow player
                if (player.active) {
                    // Smooth follow or strict follow. Strict follow to mimic exactly.
                    clone.x = player.x + clone.getData('offsetX');
                    clone.y = player.y + clone.getData('offsetY');

                    // Mimic Firing
                    // Since GameScene has auto-fire logic, we mimic it if the player is active and not silenced.
                    const anyScene = scene as any;
                    if (!anyScene.isSilenced && !anyScene.isNebulaSlowed && !anyScene.isGatorMode && !anyScene.isExiled) {
                        let delay = (anyScene.isLegendMode || anyScene.isImponderable) ? 80 : 250;
                        if (anyScene.isVeteranMode) delay *= 0.5;

                        if (time > clone.getData('lastFired')) {
                            // Fire clone bullet
                            const bullet = bullets.get(clone.x, clone.y - 40, 'bullet');
                            if (bullet) {
                                bullet.setTexture('bullet');
                                bullet.setActive(true);
                                bullet.setVisible(true);
                                bullet.setVelocityY(-800);
                                bullet.setTint(0x00ffff); // Match clone color
                                bullet.setData('isPhantomBullet', true);
                            }
                            clone.setData('lastFired', time + delay);
                        }
                    }
                } else {
                    // If player dies, clones die
                    clone.destroy();
                }
            }
            return true;
        });
    }
}
