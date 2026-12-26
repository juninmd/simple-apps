import Phaser from 'phaser';

export class NoveltyService {
    static triggerAquaDrive(scene: any, player: any) {
        if ((scene as any).isAquaDashing) return;

        (scene as any).isAquaDashing = true;
        (scene as any).isUnbreakable = true;

        // Visual Transformation
        player.setTint(0x0088ff);
        (scene as any).createFloatingText(player.x, player.y, "AQUA-SPEEDER DEPLOYED!", '#00ffff', 30);

        const dashEmitter = scene.add.particles(0, 0, 'bullet', {
            speed: { min: 200, max: 400 },
            scale: { start: 1, end: 0 },
            blendMode: 'ADD',
            lifespan: 400,
            quantity: 5,
            tint: 0x00ffff,
            follow: player
        });
        dashEmitter.setDepth(8);

        scene.time.delayedCall(8000, () => {
            if (player && player.active) {
                (scene as any).isAquaDashing = false;
                if (!(scene as any).saberActive && !(scene as any).isTitanMode && !(scene as any).isHitchhiking && !(scene as any).isImponderable) {
                    (scene as any).isUnbreakable = false;
                    player.clearTint();
                }
                dashEmitter.destroy();
                (scene as any).createFloatingText(player.x, player.y, "SPEEDER DETACHED", '#cccccc', 20);
            }
        });
    }

    static updateSiphonDrones(scene: Phaser.Scene, dronesGroup: Phaser.Physics.Arcade.Group, player: any) {
        dronesGroup.children.each((drone: any) => {
            if (drone && drone.active) {
                // Siphon Drones try to steal points by homing onto the player
                const speed = 150;
                scene.physics.moveToObject(drone, player, speed);

                // Slight wobble to make them harder to hit
                drone.x += Math.sin(scene.time.now / 200) * 2;
            }
            return true;
        });
    }

    static detonatePill(scene: Phaser.Scene, pill: any, gasCloudsGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(pill.x, pill.y - 20, "UNPROVEN REMEDY!", '#ffff00', 25);
        scene.cameras.main.flash(200, 173, 255, 47); // Greenyellow flash

        const gas = gasCloudsGroup.get(pill.x, pill.y, 'gas_cloud');
        if (gas) {
            gas.setActive(true);
            gas.setVisible(true);
            gas.body.enable = true;
            gas.setDepth(15);
            gas.setAlpha(0);

            // Expand and fade in
            scene.tweens.add({
                targets: gas,
                scale: 3,
                alpha: 0.8,
                duration: 500,
                onComplete: () => {
                    // Fade out and destroy
                    scene.tweens.add({
                        targets: gas,
                        alpha: 0,
                        duration: 3000,
                        onComplete: () => gas.destroy()
                    });
                }
            });
        }
        pill.destroy();
    }

    static hitGasCloud(scene: Phaser.Scene, player: any, cloud: any) {
        // Player gets blurred/slowed by their own unproven remedy if they touch it
        if ((scene as any).isUnbreakable || (scene as any).isTitanMode || (scene as any).isAquaDashing) return;

        if (!player.getData('isGassed')) {
            player.setData('isGassed', true);
            player.setTint(0xadff2f);
            (scene as any).gameSpeed = Math.max(50, (scene as any).gameSpeed - 100);

            // Blur effect could be added if supported, for now just shake and tint
            scene.cameras.main.shake(100, 0.01);

            scene.time.delayedCall(2000, () => {
                if (player && player.active) {
                    player.setData('isGassed', false);
                    player.clearTint();
                    (scene as any).gameSpeed = 200; // Restore
                }
            });
        }
    }
}
