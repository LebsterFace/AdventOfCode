import { input, bounds } from "../../utils.js";

const grid = input().split("\n").map(r => Array.from(r, c => c === "#"));

const squares = new Set<`${number},${number} ${number},${number} ${number},${number} ${number},${number}`>;

const potentialSquare = (x1: number, y1: number, x2: number) => {
	const width = x2 - x1;
	const y2 = y1;
	const x3 = x1;
	const y3 = y1 + width;
	const x4 = x2;
	const y4 = y1 + width;

	if (grid[y3]?.[x3] && grid[y4]?.[x4]) {
		squares.add(`${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}`);
	}
};

for (const [y, row] of grid.entries()) {
	for (const [x, cell] of row.entries()) {
		if (cell) {
			// Look for cells on the same row
			for (let x2 = x + 1; x2 < row.length; x2++) {
				if (row[x2]) {
					potentialSquare(x, y, x2);
				}
			}
		}
	}
}

console.log(squares.size);