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
	const promises = chunks.map(chunk => {
		return new Promise((resolve) => {
			const worker = new Worker("./worker.js");
			worker.postMessage(chunk);
			worker.on("message", (result) => {
				resolve(result);
			});
		});
	});
	const results = await Promise.all(promises);
	return results.flat();
}

export async function splitAndProcess(arr) {
	const chunks = splitArrayForCores(arr);
	return await processChunks(chunks);
}
