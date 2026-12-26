import Phaser from 'phaser';

export class VanguardTransportService {
    static activateTransport(scene: Phaser.Scene, player: any, transportGroup: Phaser.Physics.Arcade.Group) {
        (scene as any).createFloatingText(player.x, player.y - 40, "THE VANGUARD ARRIVES!", '#00ff00', 30);
        scene.cameras.main.shake(1000, 0.01);

        // Spawn massive transport from the bottom
        const transport = transportGroup.create(player.x, scene.scale.height + 150, 'heavy_transport');
        if (transport) {
            transport.setActive(true);
            transport.setVisible(true);
            transport.body.enable = true;
            transport.setImmovable(true);
            transport.setVelocityY(-150); // Slow upward sweep

            // Add the clinger drone visually attached
            const clinger = scene.add.sprite(transport.x, transport.y - 100, 'clinger_drone');
            clinger.setDepth(transport.depth + 1);

            // Update clinger position with the transport
            const updateEvent = scene.time.addEvent({
                delay: 16, // roughly 60fps
                loop: true,
                callback: () => {
                    if (transport.active) {
                        clinger.setPosition(transport.x, transport.y - 100);
                        // Make clinger wiggle slightly to look like it's holding on for dear life
                        clinger.x += Phaser.Math.Between(-2, 2);
                    } else {
                        clinger.destroy();
                        updateEvent.remove();
                    }
                }
            });

            // Destroy transport when off-screen top
            scene.time.delayedCall(15000, () => {
                if (transport.active) {
                    transport.destroy();
                }
            });
        }
    }
}
