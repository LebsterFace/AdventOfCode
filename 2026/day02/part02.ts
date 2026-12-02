import { count, counts, input, int } from "../../utils.js";

const program = counts([...input()]);
const waypoints = "roygbvroygbv";
let current = "r";
let distance = 0;

const distance_to = (next: string) => {
	const upcoming_waypoints = waypoints.slice(waypoints.indexOf(current) + 1);
	return upcoming_waypoints.indexOf(next) + 1;
};

while (program.size > 0) {
	let next = "";
	let best_distance = 0;
	for (const key of program.keys()) {
		const travel = distance_to(key);
		if (travel > best_distance) {
			next = key;
			best_distance = travel;
		}
	}

	const remaining = program.get(next)!;
	if (remaining === 1) {
		program.delete(next);
	} else {
		program.set(next, remaining - 1);
	}
	
	distance += best_distance;
	current = next;
}

console.log(distance);