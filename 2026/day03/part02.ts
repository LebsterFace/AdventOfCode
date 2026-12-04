import { input, bounds } from "../../utils.js";

const grid = input().split("\n").map(r => Array.from(r, c => c === "#"));
const { x_max } = bounds(grid);

const squares = new Set<string>;

const potentialSquare = (x1: number, y1: number, x2: number, y2: number) => {
	const changeX = x2 - x1;
	const changeY = y2 - y1;

	const x3 = x2 - changeY;
	const y3 = y2 + changeX;
	const x4 = x1 - changeY;
	const y4 = y1 + changeX;

	if (grid[y3]?.[x3] && grid[y4]?.[x4]) {

		const points = [x_max * y1 + x1, x_max * y2 + x2, x_max * y3 + x3, x_max * y4 + x4].toSorted((a, b) => b - a).join(",");
		if (!squares.has(points)) {
			squares.add(points);
		}
	}
};

for (const [y1, row] of grid.entries()) {
	for (const [x1, cell] of row.entries()) {
		if (!cell) continue;

		// Simply check all other cells and require a consistent delta
		// We will order the points in the set to ensure uniqueness
		for (const [y2, row2] of grid.entries()) {
			if (y2 < y1) continue;
			for (const [x2, cell2] of row2.entries()) {
				if (x2 < x1 || (x1 === x2 && y1 === y2)) continue;
				if (cell2) {
					potentialSquare(x1, y1, x2, y2);
				}
			}
		}
	}
}

console.log(squares.size);