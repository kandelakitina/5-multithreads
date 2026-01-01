import { parentPort, workerData } from "node:worker_threads";
import { findDivisibleByThree } from "./main.js";

const result = findDivisibleByThree(workerData);
parentPort.postMessage(result);
