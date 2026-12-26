import Phaser from 'phaser';

export class LivestockService {
    static triggerStampede(scene: Phaser.Scene, cruisersGroup: Phaser.Physics.Arcade.Group) {
        // Spawn a wave of bovine cruisers from the bottom of the screen
        const screenWidth = scene.scale.width;
        const screenHeight = scene.scale.height;

        (scene as any).createFloatingText(screenWidth / 2, screenHeight / 2, "HERD BYPASS INITIATED!", '#8b4513', 25);

        for (let i = 0; i < 5; i++) {
            scene.time.delayedCall(i * 300, () => {
                const xPos = Phaser.Math.Between(50, screenWidth - 50);
                const cruiser = cruisersGroup.get(xPos, screenHeight + 50, 'bovine_cruiser');

                if (cruiser) {
                    cruiser.setActive(true);
                    cruiser.setVisible(true);

                    // Add some wobble to the movement
                    (cruiser as any).wobble = Math.random() * Math.PI * 2;

                    cruiser.setVelocity(0, -300); // Move straight up

                    // Setup an update event for the cruiser to wobble slightly and clean up
                    const updateEvent = scene.time.addEvent({
                        delay: 16,
                        loop: true,
                        callback: () => {
                            if (!cruiser.active) {
                                updateEvent.remove();
                                return;
                            }

                            (cruiser as any).wobble += 0.1;
                            cruiser.setVelocityX(Math.sin((cruiser as any).wobble) * 50);

                            if (cruiser.y < -50) {
                                cruiser.setActive(false);
                                cruiser.setVisible(false);
                                updateEvent.remove();
                            }
                        }
                    });
                }
            });
        }
    }
}
