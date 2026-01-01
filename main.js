import os from "node:os";
import { PerformanceObserver, performance } from "node:perf_hooks";

const performanceObserver = new PerformanceObserver((items) => {
	items.getEntries().forEach((entry) => {
		console.log(`${entry.name}: ${entry.duration}`);
	});
});
performanceObserver.observe({ entryTypes: ["measure"] });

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

function findDivisibleByThree(arr) {
	return arr.filter((num) => num % 3 === 0);
}

performance.mark("cycling start");
findDivisibleByThree(array);
performance.mark("cycling end");
performance.measure("Cycling", "cycling start", "cycling end");
