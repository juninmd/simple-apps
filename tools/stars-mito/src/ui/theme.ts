/** Shared look & feel: Brazilian flag palette on a dark navy base. */
export const COLORS = {
    green: 0x009c3b, greenLight: 0x2bd96b, yellow: 0xffdf00, blue: 0x002776, blueLight: 0x2a6bff,
    navy: 0x07122e, panel: 0x0c1b45, white: 0xffffff, danger: 0xff3b3b, muted: 0x8fa3d1,
};

export const css = (n: number): string => '#' + n.toString(16).padStart(6, '0');

export const FONT = 'Trebuchet MS, Verdana, Arial, sans-serif';

export const textStyle = (size: number, color: number = COLORS.white, bold = true): Phaser.Types.GameObjects.Text.TextStyle => ({
    fontFamily: FONT, fontSize: `${size}px`, color: css(color), fontStyle: bold ? 'bold' : 'normal',
    stroke: '#000a1e', strokeThickness: Math.max(2, Math.round(size / 9)),
});
