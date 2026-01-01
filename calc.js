// calc.js
export function findDivisibleByThree(arr) {
	const result = arr.filter((num) => num % 3 === 0).length;
	return result;
}
