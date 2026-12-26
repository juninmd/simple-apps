import Phaser from 'phaser';

export class GestureArtilleryService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, activeHoloHands: Phaser.Physics.Arcade.Group) {
        if ((scene as any).isGestureArtilleryActive) return;

        (scene as any).isGestureArtilleryActive = true;
        (scene as any).createFloatingText(player.x, player.y, "HOLO-ARTILLERY ENGAGED!", '#00ffff', 30);
        scene.cameras.main.flash(300, 0, 255, 255);

        // Spawn left and right hands
        const leftHand = activeHoloHands.get(player.x - 40, player.y);
        const rightHand = activeHoloHands.get(player.x + 40, player.y);

        if (leftHand) {
            leftHand.setActive(true);
            leftHand.setVisible(true);
            leftHand.setDepth(20);
            leftHand.setFlipX(true); // Point left/up somewhat
            leftHand.setAngle(-90); // point up
            (leftHand as any).offsetX = -40;
            (leftHand as any).isRecoiling = false;
        }

        if (rightHand) {
            rightHand.setActive(true);
            rightHand.setVisible(true);
            rightHand.setDepth(20);
            rightHand.setAngle(-90); // point up
            (rightHand as any).offsetX = 40;
            (rightHand as any).isRecoiling = false;
        }

        // Deactivate after 12 seconds
        scene.time.delayedCall(12000, () => {
            (scene as any).isGestureArtilleryActive = false;
            activeHoloHands.clear(true, true);
        });
    }

    static update(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite, activeHoloHands: Phaser.Physics.Arcade.Group, kineticPulses: Phaser.Physics.Arcade.Group, time: number) {
        if (!(scene as any).isGestureArtilleryActive) return;

        // Follow player
        activeHoloHands.children.each((hand: any) => {
            if (hand && hand.active) {
                // If not recoiling, stay at normal offset
                if (!hand.isRecoiling) {
                    hand.x = Phaser.Math.Linear(hand.x, player.x + hand.offsetX, 0.5);
                    hand.y = Phaser.Math.Linear(hand.y, player.y, 0.5);
                }
            }
            return true;
        });

        // Firing logic
        if (!((scene as any).lastGestureFire)) (scene as any).lastGestureFire = 0;

        if (time > (scene as any).lastGestureFire) {
            (scene as any).lastGestureFire = time + 150; // Fast fire rate

            // Fire from both hands
            activeHoloHands.children.each((hand: any) => {
                if (hand && hand.active) {
                    const pulse = kineticPulses.get(hand.x, hand.y - 20, 'kinetic_pulse');
                    if (pulse) {
                        pulse.setActive(true);
                        pulse.setVisible(true);
                        pulse.setAngle(-90); // Point upwards
                        pulse.setVelocityY(-1000); // Very fast
                        pulse.setDepth(15);
                        (pulse as any).isPiercing = true;

                        // Recoil animation
                        hand.isRecoiling = true;
                        scene.tweens.add({
                            targets: hand,
                            y: hand.y + 15, // Move down slightly
                            angle: hand.angle - 15, // Rotate back slightly
                            duration: 50,
                            yoyo: true,
                            onComplete: () => {
                                hand.isRecoiling = false;
                            }
                        });

                        // Comic text effect randomly
                        if (Math.random() > 0.7) {
                            const texts = ["PEW!", "POW!", "BLAST!"];
                            const text = texts[Math.floor(Math.random() * texts.length)];
                            (scene as any).createFloatingText(hand.x + Phaser.Math.Between(-20, 20), hand.y - 30, text, '#00ffff', 15);
                        }
                    }
                }
                return true;
            });
            // Optional: camera shake on fire
            // scene.cameras.main.shake(50, 0.005);
        }
    }

    static hitEnemy(scene: Phaser.Scene, pulse: any, enemy: any) {
        if (enemy.active && pulse.active) {
            enemy.destroy();
            (scene as any).score += 200;
            if ((scene as any).scoreText) (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
            (scene as any).createExplosion(enemy.x, enemy.y);
            (scene as any).createFloatingText(enemy.x, enemy.y, "OBLITERATED!", '#00ffff');
            // pulse doesn't destroy because it's piercing
        }
    }
}
