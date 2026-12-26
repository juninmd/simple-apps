import Phaser from 'phaser';

export class CoupDraftService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        const anyScene = scene as any;
        if (anyScene.isDraftActive) return;

        anyScene.isDraftActive = true;

        if (typeof anyScene.createFloatingText === 'function') {
            try {
                anyScene.createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "NEW RULES DRAFTED!", '#ffff00', 35);
            } catch(e) {}
        }

        // Sepia/Gold overlay for "historical document" feel
        const overlay = scene.add.rectangle(scene.scale.width / 2, scene.scale.height / 2, scene.scale.width, scene.scale.height, 0xd2b48c);
        overlay.setAlpha(0.2);
        overlay.setDepth(19);
        anyScene.draftOverlay = overlay;

        // Effect lasts for 6 seconds
        scene.time.delayedCall(6000, () => {
            anyScene.isDraftActive = false;
            if (anyScene.draftOverlay) {
                anyScene.draftOverlay.destroy();
                anyScene.draftOverlay = null;
            }
            if (typeof anyScene.createFloatingText === 'function') {
                try {
                    anyScene.createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "DRAFT REJECTED!", '#ff0000', 35);
                } catch(e) {}
            }

            // Revert enemy velocities back to normal downwards direction
            const groupsToRevert = [anyScene.enemies, anyScene.gavels, anyScene.rockets, anyScene.togaEnemies, anyScene.fakeNewsGroup];
            groupsToRevert.forEach(group => {
                if (group) {
                    group.children.each((child: any) => {
                        if (child && child.active && child.body) {
                            if (child.body.velocity.y < 0) {
                                child.body.velocity.y *= -1; // Flip back
                            }
                        }
                        return true;
                    });
                }
            });
        });
    }

    static update(scene: Phaser.Scene, enemiesGroup: Phaser.Physics.Arcade.Group, boss: Phaser.Physics.Arcade.Sprite) {
        const anyScene = scene as any;
        if (!anyScene.isDraftActive) return;

        // Force enemies to move upwards (rewriting the rules of physics)
        const groupsToUp = [anyScene.enemies, anyScene.gavels, anyScene.rockets, anyScene.togaEnemies, anyScene.fakeNewsGroup];

        groupsToUp.forEach(group => {
            if (group) {
                group.children.each((child: any) => {
                    if (child && child.active && child.body) {
                        // If it's moving down, make it move up
                        if (child.body.velocity.y > 0) {
                            child.body.velocity.y = -Math.abs(child.body.velocity.y);
                        }

                        // If they go off the top, destroy them and give points
                        if (child.y < -50) {
                            child.destroy();
                            anyScene.score += 15;
                            if (anyScene.scoreText) {
                                anyScene.scoreText.setText(`SCORE: ${anyScene.score}`);
                            }
                        }
                    }
                    return true;
                });
            }
        });

        if (boss && boss.active && anyScene.bossActive && boss.body) {
             // Boss slowly moves away instead of attacking
             boss.body.velocity.y = -50;
        }
    }
}
