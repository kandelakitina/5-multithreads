import { performance } from "node:perf_hooks";
import { findDivisibleByThree } from "./calc.js";
import { splitAndProcess } from "./main_worker.js";

// Helpers
function createArray(n) {
	const array = [];
	for (let i = 1; i <= n; i++) {
		array.push(i);
	}
	return array;
}

// Data
const array = createArray(300_000);

// Single-thread run
performance.mark("cycling:start");
const cycledResult = findDivisibleByThree(array);
performance.mark("cycling:end");

performance.measure("Cycling", "cycling:start", "cycling:end");

// Worker run
performance.mark("workers:start");
const workersResult = await splitAndProcess(array);
performance.mark("workers:end");

performance.measure("Workers", "workers:start", "workers:end");

// Results
console.log(`Cycled result: ${cycledResult}`);
console.log(`Workers result: ${workersResult}`);

// Print durations
for (const entry of performance.getEntriesByType("measure")) {
	console.log(`${entry.name} took ${entry.duration.toFixed(2)} ms`);
}

// Cleanup
performance.clearMarks();
performance.clearMeasures();
