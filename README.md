# 4-Multithreads

A Node.js project demonstrating the performance difference between single-threaded and multi-threaded processing using worker threads.

## Description

This project creates an array of 300,000 numbers and counts how many are divisible by 3. It compares the execution time of:

- **Single-threaded approach**: Processes the entire array in the main thread.
- **Multi-threaded approach**: Splits the array into chunks based on the number of CPU cores and processes each chunk in a separate worker thread.

## Requirements

- Node.js (with ES modules support)

## Installation

```bash
npm install
```

## Usage

Run the main script to see the performance comparison:

```bash
node main.js
```

The output will show the results and execution times for both approaches.

## Files

- `main.js`: Entry point that runs both single-threaded and multi-threaded versions.
- `calc.js`: Contains the function to count numbers divisible by 3.
- `main_worker.js`: Handles splitting the array and managing worker threads.
- `worker.js`: Worker thread script that processes a chunk of the array.

## Notes

- The project uses Node.js worker threads for parallelism.
- Array size and processing logic can be modified in `main.js`.