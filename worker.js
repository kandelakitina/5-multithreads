import { parentPort, workerData } from "node:worker_threads";
import { findDivisibleByThree } from "./calc.js";

const result = findDivisibleByThree(workerData);
parentPort.postMessage(result);
