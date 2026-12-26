import Phaser from 'phaser';

export class DimensionService {
    static activate(scene: Phaser.Scene) {
        if ((scene as any).isInvertedDimension) return; // Prevent double activation

        (scene as any).isInvertedDimension = true;

        // Flip the camera
        scene.cameras.main.setRotation(Math.PI);

        // Add visual flair
        scene.cameras.main.flash(500, 128, 0, 128);
        (scene as any).createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "INVERTED DIMENSION!", '#ff00ff', 40);

        // Reset after 10 seconds
        scene.time.delayedCall(10000, () => {
            (scene as any).isInvertedDimension = false;
            scene.cameras.main.setRotation(0);
            scene.cameras.main.flash(500, 0, 255, 0);
            (scene as any).createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "REALITY RESTORED", '#00ff00', 30);
        });
    }
}
