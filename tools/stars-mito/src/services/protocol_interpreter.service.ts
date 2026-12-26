import Phaser from 'phaser';

export class ProtocolInterpreterService {
    static activate(scene: Phaser.Scene, player: Phaser.Physics.Arcade.Sprite) {
        if ((scene as any).isInterpreterActive) return;

        (scene as any).createFloatingText(player.x, player.y, "PROTOCOL INTERPRETER DEPLOYED!", '#d4af37', 30);

        const interpreter = scene.add.sprite(player.x, player.y - 40, 'protocol_interpreter');
        interpreter.setDepth(player.depth + 1);
        scene.physics.world.enable(interpreter);
        const body = interpreter.body as Phaser.Physics.Arcade.Body;
        body.setAllowGravity(false);

        (scene as any).activeInterpreter = interpreter;
        (scene as any).isInterpreterActive = true;

        scene.time.delayedCall(12000, () => {
            (scene as any).isInterpreterActive = false;
            if (interpreter && interpreter.active) {
                scene.tweens.add({
                    targets: interpreter,
                    alpha: 0,
                    scale: 0,
                    duration: 500,
                    onComplete: () => {
                        interpreter.destroy();
                        if ((scene as any).activeInterpreter === interpreter) {
                            (scene as any).activeInterpreter = null;
                        }
                    }
                });
            }
        });
    }

    static update(
        scene: Phaser.Scene,
        player: Phaser.Physics.Arcade.Sprite,
        projectileGroups: Phaser.Physics.Arcade.Group[],
        time: number
    ) {
        if (!(scene as any).isInterpreterActive) return;

        const interpreter = (scene as any).activeInterpreter;
        if (!interpreter || !interpreter.active) return;

        // Follow player smoothly
        scene.physics.moveTo(interpreter, player.x + 30, player.y - 40, 400);

        // Add a slight bobbing effect
        interpreter.y += Math.sin(time / 200) * 1.5;

        const translationRadius = 100;

        // Interpret (destroy) projectiles
        projectileGroups.forEach(group => {
            if (!group) return;
            group.children.each((proj: any) => {
                if (proj && proj.active) {
                    const dist = Phaser.Math.Distance.Between(interpreter.x, interpreter.y, proj.x, proj.y);
                    if (dist < translationRadius) {
                        proj.destroy();
                        (scene as any).createFloatingText(proj.x, proj.y, "TRANSLATED!", '#d4af37', 12);
                        (scene as any).score += 50;
                        if ((scene as any).scoreText) {
                             (scene as any).scoreText.setText(`SCORE: ${(scene as any).score}`);
                        }
                    }
                }
                return true;
            });
        });
    }
}
