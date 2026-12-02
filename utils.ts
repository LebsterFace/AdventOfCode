import { readFileSync } from "node:fs";

export const input = (filename = "./input.txt") => readFileSync(filename, "utf-8").trim().replaceAll("\r", "");

export const differences = (array: number[]): number[] => {
	const result: number[] = [];
	for (let i = 1; i < array.length; i++) {
		result.push(array[i] - array[i - 1]);
	}

	return result;
};

export function unzip<T>(array: [T, T][]): [T[], T[]];
export function unzip<T>(array: T[][]): T[][] {
	const result: T[][] = [];
	for (const subarray of array) {
		for (const [index, element] of subarray.entries()) {
			if (index in result) {
				result[index].push(element);
			} else {
				result[index] = [element];
			}
		}
	}

	return result;
}

export function zip<T>(array1: T[], array2: T[]): [T[], T[]];
export function zip<T>(...arrays: T[][]): T[][] {
	if (arrays.length === 0) throw new Error("No arrays to zip");

	const result: T[][] = Array.from(arrays[0], () => []);
	for (const array of arrays) {
		for (const [index, element] of array.entries()) {
			if (!(index in result)) throw new Error(`Array length mismatch (index ${index})`);
			result[index].push(element);
		}
	}

	return result;
}

export const int = (str: string) => parseInt(str.trim(), 10);
type CompareFn<T> = Parameters<Array<T>["sort"]>[0];
export const ascending: CompareFn<number> = (a, b) => b - a;
export const descending: CompareFn<number> = (a, b) => a - b;

export const counts = <T>(array: T[]): Map<T, number> => {
	let results = new Map<T, number>();
	for (const element of array) {
		const value = results.get(element) ?? 0;
		results.set(element, value + 1);
	}

	return results;
};

export const count = <T>(array: T[], value: T): number => {
	let result = 0;
	for (const element of array)
		if (element === value)
			result++;

	return result;
};

export const swap = <T extends unknown[]>(array: T, index1: number, index2: number) => {
	const temp = array[index2];
	array[index2] = array[index1];
	array[index1] = temp;
};

export const buildMap = <K, V>(pairs: [K, V][]): Map<K, V[]> => {
	const result = new Map<K, V[]>();
	for (const [k, v] of pairs) {
		const existing = result.get(k);
		if (existing) {
			existing.push(v);
		} else {
			result.set(k, [v]);
		}
	}

	return result;
};

export const buildUniqueMap = <K, V>(pairs: [K, V][]): Map<K, V> => {
	const result = new Map<K, V>();
	for (const [k, v] of pairs) {
		if (result.has(k)) {
			throw new Error("Duplicate key in unique map");
		} else {
			result.set(k, v);
		}
	}

	return result;
};

export const comparePosition = <T>(array: T[], a: T, b: T) => {
	const aIndex = array.indexOf(a);
	if (aIndex === -1) return 0;
	const bIndex = array.indexOf(b);
	if (bIndex === -1) return 0;
	return aIndex - bIndex;
};

export const findInGrid = <T>(grid: T[][], value: T): Array<readonly [number, number]> => grid.flatMap((row, y) =>
	row.map((cell, x) => [cell, x] as const)
		.filter(([cell, x]) => cell === value)
		.map(([cell, x]) => [x, y] as const)
);

export const pairs = <T>(array: T[]): T[][] => array.flatMap((first, firstIndex) => array.toSpliced(0, firstIndex + 1).map(second => [first, second]));

export const chunkify = <T>(arr: T[], size: number): T[][] => {
	const result = [];
	for (let i = 0; i < arr.length; i += size) {
		result.push(arr.slice(i, i + size));
	}

	return result;
};

export const bounds = <T>(grid: T[][]) => {
	const y_max = grid.length - 1;
	const x_max = grid[y_max].length - 1;
	if (!grid.every(row => row.length === x_max + 1))
		throw new Error("Irregular grid");
	return { y_max, x_max };
};

export const cardinalNeighbours = <T>(x: number, y: number, grid: T[][]) => {
	return [
		/*[ x - 1, y - 1 ],*/[x, y - 1], /*[ x + 1, y - 1 ],*/
		[x - 1, y], [x + 1, y],
		/*[ x - 1, y + 1 ],*/[x, y + 1], /*[ x + 1, y + 1 ]*/
	].filter(([x, y]) => y in grid && x in grid[y]);
};

export const neighbours = <T>(x: number, y: number, grid: T[][]) => {
	return [
		[x - 1, y - 1], [x, y - 1], [x + 1, y - 1],
		[x - 1, y], [x + 1, y],
		[x - 1, y + 1], [x, y + 1], [x + 1, y + 1]
	].filter(([x, y]) => y in grid && x in grid[y]);
};

export class TwoDimensionalMap<V> {
	public map = new Map<`${number},${number}`, V>;
	constructor() { }

	public set(x: number, y: number, value: V): V {
		this.map.set(`${x},${y}`, value);
		return value;
	}

	public get(x: number, y: number) {
		return this.map.get(`${x},${y}`);
	}

	public has(x: number, y: number) {
		return this.map.has(`${x},${y}`);
	}

	public clear() {
		return this.map.clear();
	}

	public get size() {
		return this.map.size;
	}
}

export class BinaryHeap<T> {
	private readonly nodes: T[] = [];
	constructor(
		private readonly compareFn: (a: T, b: T) => number
	) {}

	public push(value: T): void {
		this.nodes.push(value);
		this.siftUp(this.nodes.length - 1);
	}

	private siftUp(index: number): void {
		while (index > 0) {
			const parent = index - 1 >>> 1;
			if (this.compareFn(this.nodes[index], this.nodes[parent]) < 0) {
				swap(this.nodes, index, parent);
				index = parent;
			} else {
				break;
			}
		}
	}

	private siftDown(index: number): void {
		while (true) {
			const left = index * 2 + 1;
			const right = index * 2 + 2;

			let target = index;
			if (left < this.nodes.length && this.compareFn(this.nodes[left], this.nodes[target]) < 0) {
				target = left;
			}

			if (right < this.nodes.length && this.compareFn(this.nodes[right], this.nodes[target]) < 0) {
				target = right;
			}

			if (target === index) {
				break;
			}

			swap(this.nodes, index, target);
			index = target;
		}
	}

	public pop() {
		if (this.nodes.length === 0) return undefined;
		if (this.nodes.length === 1) return this.nodes.pop();
		const root = this.nodes[0];
		this.nodes[0] = this.nodes.pop()!;
		this.siftDown(0);
		return root;
	}

	public peek(): T | undefined {
		return this.nodes[0];
	}

	public get size() {
		return this.nodes.length;
	}

	public isEmpty() {
		return this.nodes.length === 0;
	}
}