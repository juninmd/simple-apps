import Phaser from 'phaser';

export class HyperwaitService {
    static activate(scene: Phaser.Scene) {
        const anyScene = scene as any;
        if (anyScene.isHyperwaitActive) return;

        anyScene.isHyperwaitActive = true;
        scene.cameras.main.shake(500, 0.02);

        if (typeof anyScene.createFloatingText === 'function') {
            try {
                anyScene.createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "HYPERDRIVE CALCULATING...", '#ff0000', 30);
            } catch(e) {}
        }

        // Apply a slow-motion effect via tint or overlay
        const slowmoOverlay = scene.add.rectangle(scene.scale.width / 2, scene.scale.height / 2, scene.scale.width, scene.scale.height, 0x000088);
        slowmoOverlay.setAlpha(0.3);
        slowmoOverlay.setDepth(19);

        // Actual 7.2 seconds wait
        let cyclesLeft = 72;
        let waitText: Phaser.GameObjects.Text | null = null;
        try {
            waitText = scene.add.text(scene.scale.width / 2, 100, `CYCLES REMAINING: ${cyclesLeft}`, {
                fontFamily: 'Arial',
                fontSize: '24px',
                color: '#ff0000'
            });
            waitText.setStroke('#000000', 4);
            waitText.setOrigin(0.5);
            waitText.setDepth(20);
        } catch(e) {}

        const countdownTimer = scene.time.addEvent({
            delay: 100, // 0.1s * 72 = 7.2 seconds
            repeat: 71,
            callback: () => {
                cyclesLeft--;
                if (waitText) {
                    waitText.setText(`CYCLES REMAINING: ${cyclesLeft}`);
                }

                // Drop rain of fake news occasionally
                if (cyclesLeft % 10 === 0 && anyScene.fakeNewsGroup) {
                    const fn = anyScene.fakeNewsGroup.get(Phaser.Math.Between(50, scene.scale.width - 50), -50, 'fake_news');
                    if (fn) {
                        fn.setActive(true);
                        fn.setVisible(true);
                        fn.setVelocityY(200); // Fast drop
                    }
                }
            }
        });

        // Slow down existing enemies/projectiles temporarily (simulated by reducing velocity in groups)
        const groupsToSlow = [anyScene.enemies, anyScene.gavels, anyScene.rockets, anyScene.fakeNewsGroup];
        groupsToSlow.forEach(group => {
            if (group) {
                group.children.each((child: any) => {
                    if (child && child.active && child.body) {
                        child.body.velocity.y *= 0.5; // Halve speed
                        child.body.velocity.x *= 0.5;
                    }
                    return true;
                });
            }
        });

        scene.time.delayedCall(7200, () => {
            anyScene.isHyperwaitActive = false;
            slowmoOverlay.destroy();
            if (waitText) waitText.destroy();
            countdownTimer.remove();

            if (typeof anyScene.createFloatingText === 'function') {
                try {
                    anyScene.createFloatingText(scene.scale.width / 2, scene.scale.height / 2, "CALCULATIONS COMPLETE!", '#00ff00', 30);
                } catch(e) {}
            }

            // Reward the player with some golden drops for waiting
            if (anyScene.coins) {
                for (let i = 0; i < 5; i++) {
                    const drop = anyScene.coins.get(Phaser.Math.Between(50, scene.scale.width - 50), -50, 'golden_drop');
                    if (drop) {
                        drop.setActive(true);
                        drop.setVisible(true);
                        drop.setVelocityY(150);
                    }
                }
            }
        });
    }
}
