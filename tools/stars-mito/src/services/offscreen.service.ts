import Phaser from 'phaser';

/** Past this distance from the screen, something moving away will not come back on its own. */
const MARGIN = 300;

/**
 * Destroys group members that left the screen for good. Most groups are small (`maxSize` 1 to 5), so
 * an item that the player let pass kept its slot forever and that kind of item never appeared again.
 */
export class OffscreenService {
    static watch(scene: Phaser.Scene): void {
        const groups = Object.values(scene).filter((v): v is Phaser.Physics.Arcade.Group => v instanceof Phaser.Physics.Arcade.Group);
        scene.time.addEvent({ delay: 1000, loop: true, callback: () => groups.forEach(g => this.sweep(g, scene.scale.width, scene.scale.height)) });
    }

    private static sweep(group: Phaser.Physics.Arcade.Group, w: number, h: number): void {
        for (const item of group.getChildren().slice() as Phaser.Physics.Arcade.Sprite[]) {
            // An inactive member is already free: group.get() reuses it.
            if (item.active && item.body && this.isGone(item, item.body.velocity, w, h)) item.destroy();
        }
    }

    private static isGone({ x, y }: Phaser.Physics.Arcade.Sprite, v: { x: number; y: number }, w: number, h: number): boolean {
        return (y > h + MARGIN && v.y >= 0) || (y < -MARGIN && v.y <= 0) || (x > w + MARGIN && v.x >= 0) || (x < -MARGIN && v.x <= 0);
    }
}
