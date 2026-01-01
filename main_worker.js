import os from "node:os";
import { Worker } from "node:worker_threads";

function splitArrayForCores(arr) {
	const coresNumber = os.cpus().length;
	console.log(`Number of cores is: ${coresNumber}`);
	const chunkSize = Math.ceil(arr.length / coresNumber);
	const chunks = [];
	for (let i = 0; i < arr.length; i += chunkSize) {
		chunks.push(arr.slice(i, i + chunkSize));
	}
	return chunks;
}

async function processChunks(chunks) {
	const promises = chunks.map((chunk) => {
		return new Promise((resolve) => {
			const worker = new Worker("./worker.js", { workerData: chunk });
			worker.on("message", (result) => {
				resolve(result);
				worker.terminate();
			});
		});
	});
	const results = await Promise.all(promises);
	const result = results.reduce((sum, val) => sum + val, 0);
	console.log(`Result with workers: ${result}`);
	return result;
}

export async function splitAndProcess(arr) {
	const chunks = splitArrayForCores(arr);
	let result = await processChunks(chunks);
	console.log(`Result with workers is: ${result}`);
	return result;
}
