/**
 * Squarified treemap (Bruls, Huizing, van Wijk): splits a width x height box into one rectangle per weight, with area
 * proportional to the weight and sides as even as possible. Weights must be positive; heaviest first gives the best shapes.
 */
export function squarify(weights, width, height) {
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    const areas = weights.map(weight => (weight / total) * width * height);
    const rects = [];
    let box = { x: 0, y: 0, w: width, h: height };
    let start = 0;

    while (start < areas.length) {
        const side = Math.min(box.w, box.h);
        // Worst aspect ratio of a row whose tiles share the short side
        const worst = (row, sum) => Math.max((side * side * Math.max(...row)) / (sum * sum), (sum * sum) / (side * side * Math.min(...row)));

        let row = [areas[start]];
        let sum = areas[start];
        for (const area of areas.slice(start + 1)) {
            const longer = [...row, area];
            if (worst(longer, sum + area) > worst(row, sum)) break;
            row = longer;
            sum += area;
        }

        const thickness = sum / side;
        const wide = box.w >= box.h;
        let offset = 0;
        for (const area of row) {
            const length = area / thickness;
            rects.push(wide
                ? { x: box.x, y: box.y + offset, w: thickness, h: length }
                : { x: box.x + offset, y: box.y, w: length, h: thickness });
            offset += length;
        }
        box = wide
            ? { ...box, x: box.x + thickness, w: box.w - thickness }
            : { ...box, y: box.y + thickness, h: box.h - thickness };
        start += row.length;
    }
    return rects;
}
