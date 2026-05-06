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

// problem: 2 string reversal
const reverseString = (input: string): string => {
    return input.split('').reverse().join('');
}
const result2 = reverseString("Typescript");
console.log(result2); 

// // problem: 3 is Unique// Sample Input 1:
// checkType("Hello");
// // Sample Output 1:
// "String";
// // Sample Input 2:
// checkType(42);
// // Sample Output 2:
// "Number";
const checkType = (input: string | number): string => {
    if (typeof input === 'string') {
        return "String";
    } else if (typeof input === 'number') {
        return "Number";
    } else {
        return "Unknown";
    }
}
// Problem 4: Write a generic function
function getProperty<T, k extends keyof T>(obj: T, key: k): T[k] {
    return obj[key];
}
const sampleUser = {id: 1, name: "John Doe", age: 21};
const userName = getProperty(sampleUser, 'name');
const userAge = getProperty(sampleUser, 'age');
console.log(userName, "name"); // Output: John Doe
console.log(userAge, "age"); // Output: 21

// problem: 5 Write a interface and object
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

const toggleReadStatus = (book: Book): Book & {isRead: boolean} => {
    return {
        ...book,
        isRead: true,
    };
};
const myBook = {
    title: "The Great Gatsby",
    author: "Jane Doe", 
    publishedYear: 1925
};
const result5 = toggleReadStatus(myBook); 
console.log(result5); 
// Output: { title: "The Great Gatsby", author: "Jane Doe", publishedYear: 1925, isRead: true }

// problem: 6 Write a class and object oop
class Person {
    constructor(public name: string, public age: number) { }
}
class student extends Person {
    constructor(name: string, age: number, public grade: string) {
        super(name, age);
    }
    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }   
}
const student1 = new student("Alice", 20, "A");
console.log(student1.getDetails()); 
// Output: Name: Alice, Age: 20, Grade: A

// problem: 7 interface and Array
const getIntersection = (arr1: number[], arr2: number[]): number[] => {
    const intersection = arr1.filter(item => arr2.includes(item));
    return intersection;
};
const result7 = getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
console.log(result7); 
// Output: [3, 4, 5]