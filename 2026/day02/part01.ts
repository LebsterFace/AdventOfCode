import { input, int } from "../../utils.js";

const program = [...input()];
const waypoints = "roygbvroygbv";
let current = "r";
let distance = 0;

for (const next of program) {
	const upcoming_waypoints = waypoints.slice(waypoints.indexOf(current) + 1);
	let travel = upcoming_waypoints.indexOf(next) + 1;
	distance += travel;
	current = next;
}

console.log(distance);