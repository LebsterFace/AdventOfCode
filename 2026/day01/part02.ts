import { input, int } from "../../utils.js";

const ids = input().split("\n").map(int);
const counts: Record<number, number> = {};
for (const id of ids) {
	counts[id] = (counts[id] ?? 0) + 1;
}

const [a, b, c] = Object.entries(counts).sort(([, a], [, b]) => a - b).map(([k, v]) => int(k));
console.log(a * b * c);