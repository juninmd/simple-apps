import Phaser from 'phaser';

export class EconomyService {
    static triggerEconomicBoom(scene: Phaser.Scene, player: any) {
        // Flash text
        (scene as any).createFloatingText(player.x, player.y, "PIX RECEIVED!", '#00ffff', 30);
        scene.cameras.main.flash(300, 0, 255, 255);

        // Add credits
        (scene as any).creditsScore += 500;
        if ((scene as any).creditsText) {
            (scene as any).creditsText.setText(`CREDITS: ${(scene as any).creditsScore}`);
        }

        // Add score
        (scene as any).score += 1000;
        if ((scene as any).scoreText) {
            (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
        }

        // Apply "Economic Boom" buffs
        (scene as any).isImponderable = true; // Rapid fire
        (scene as any).gameSpeed = Math.min(800, (scene as any).gameSpeed + 100); // Faster scrolling

        scene.time.delayedCall(8000, () => {
            if (player && player.active) {
                (scene as any).isImponderable = false;
                (scene as any).gameSpeed = Math.max(200, (scene as any).gameSpeed - 100);
                (scene as any).createFloatingText(player.x, player.y, "ECONOMY STABILIZED", '#00ff00', 20);
            }
        });
    }
}
