import { input, int, counts } from "../../utils.js";

const ids: number[] = input().split("\n").map(int);
const [a, b, c] = [...counts(ids).entries()].sort(([, a], [, b]) => b - a).map(([k, v]) => k);
console.log(a * b * c);