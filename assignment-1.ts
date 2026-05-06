// problem: 1 event number

// // Sample Input:
// filterEvenNumbers([1, 2, 3, 4, 5, 6])

// // Sample Output:
// [2, 4, 6]
// Problem 1: Filter Even Numbers
const filterEvenNumbers = (numbers: number[]): number[] => {
    return numbers.filter(num => num % 2 === 0);
}
const result = filterEvenNumbers([1, 2, 3, 4, 5, 6]);
console.log(result); // Output: [2, 4, 6]