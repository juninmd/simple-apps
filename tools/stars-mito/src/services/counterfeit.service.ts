import { VoiceService } from './voice.service';

export class CounterfeitService {
    static activateImmunity(scene: any, player: any) {
        if (player.isImmune) return; // Prevent stacking

        player.isImmune = true;
        player.setTint(0x00ff00); // Green tint for immunity

        if (scene.createFloatingText) {
            scene.createFloatingText(player.x, player.y - 20, "SYSTEM IMMUNITY GRANTED!", '#00ff00');
        }

        // The anomaly loop
        const anomalyEvent = scene.time.addEvent({
            delay: 3000, // Check every 3 seconds
            loop: true,
            callback: () => {
                if (!player || !player.active || !player.isImmune) {
                    anomalyEvent.remove();
                    return;
                }

                // 30% chance for an anomaly to happen
                if (Math.random() < 0.3) {
                    const isSpeedGlitch = Math.random() < 0.5;

                    if (isSpeedGlitch) {
                        // Temp speed reduction
                        const originalSpeed = scene.PLAYER_SPEED || 300;
                        scene.PLAYER_SPEED = originalSpeed * 0.3; // drastic reduction
                        player.setTint(0xff0000); // Glitch red

                        if (scene.createFloatingText) {
                            scene.createFloatingText(player.x, player.y - 30, "SYSTEM ANOMALY: SPEED DROP", '#ff0000');
                        }

                        scene.time.delayedCall(1500, () => {
                            scene.PLAYER_SPEED = originalSpeed;
                            if (player && player.active && player.isImmune) {
                                player.setTint(0x00ff00);
                            } else if (player && player.active) {
                                player.clearTint();
                            }
                        });
                    } else {
                        // Score drain
                        scene.score = Math.max(0, scene.score - 50);
                        if (scene.createFloatingText) {
                            scene.createFloatingText(player.x, player.y - 30, "SYSTEM ANOMALY: DATA CORRUPTED", '#ff0000');
                        }
                    }
                }
            }
        });

        // Immunity expires after 12 seconds
        scene.time.delayedCall(12000, () => {
            if (player && player.active) {
                player.isImmune = false;
                player.clearTint();
                if (scene.createFloatingText) {
                    scene.createFloatingText(player.x, player.y - 20, "IMMUNITY EXPIRED", '#ff0000');
                }
            }
            anomalyEvent.remove();
        });
    }
}
