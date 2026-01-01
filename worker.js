import { parentPort } from "node:worker_threads";
import { findDivisibleByThree } from "./main.js";

// 1. wait for data
parentPort.on("message", (chunk) => {
	// 2. process
	const result = findDivisibleByThree(chunk);

	// 3. send back
	parentPort.postMessage(result);
});
