import { PerformanceObserver, performance } from "node:perf_hooks";
import { splitAndProcess } from "./main_worker.js";

// Observer setup
const performanceObserver = new PerformanceObserver((items) => {
	items.getEntries().forEach((entry) => {
		console.log(`${entry.name}: ${entry.duration}`);
	});
});
performanceObserver.observe({ entryTypes: ["measure"] });

// Create array
function createArray(n) {
	const array = [];
	let i = 1;
	while (i <= n) {
		array.push(i);
		i++;
	}
	return array;
}
const array = createArray(300_000);

export function findDivisibleByThree(arr) {
	const result = arr.filter((num) => num % 3 === 0).length;
	console.log(`Result of cycled calculation: ${result}`);
	return result;
}

performance.mark("cycling start");
findDivisibleByThree(array);
performance.mark("cycling end");
performance.measure("Cycling", "cycling start", "cycling end");

// Workers
performance.mark("With_workers start");
await splitAndProcess(array);
performance.mark("With_workers end");
performance.measure("With_workers", "With_workers start", "With_workers end");

performanceObserver.disconnect();
