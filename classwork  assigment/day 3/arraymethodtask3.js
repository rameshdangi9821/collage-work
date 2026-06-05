// Array method examples for tasks 1-10

// 1. Use `map` to double all numbers
const nums = [1, 2, 3, 4, 5];
const doubled = nums.map(n => n * 2);
console.log('1. doubled ->', doubled);

// 2. Use `filter` to get all even numbers
const nums2 = [1, 2, 3, 4, 5, 6];
const evens = nums2.filter(n => n % 2 === 0);
console.log('2. evens ->', evens);

// 3. Use `reduce` to calculate the sum
const arr3 = [10, 20, 30, 40];
const sum = arr3.reduce((acc, cur) => acc + cur, 0);
console.log('3. sum ->', sum);

// 4. Use `find` to get the first object with age > 18
const users = [
	{ name: 'Alice', age: 17 },
	{ name: 'Bob', age: 20 },
	{ name: 'Carol', age: 16 }
];
const firstAdult = users.find(u => u.age > 18);
console.log('4. firstAdult ->', firstAdult);

// 5. Use `forEach` to log each element with its index
const fruits = ['apple', 'banana', 'orange'];
fruits.forEach((item, index) => console.log(`5. ${index}: ${item}`));

// 6. Use `map` to extract only names from user objects
const names = users.map(u => u.name);
console.log('6. names ->', names);

// 7. Use `filter` to get products with price > 20
const products = [
	{ name: 'Pen', price: 10 },
	{ name: 'Notebook', price: 25 },
	{ name: 'Backpack', price: 45 }
];
const expensive = products.filter(p => p.price > 20);
console.log('7. products with price > 20 ->', expensive);

// 8. Use `reduce` to find the maximum value
const nums4 = [5, 12, 3, 21, 8];
const max = nums4.reduce((a, b) => (a > b ? a : b), -Infinity);
console.log('8. max ->', max);

// 9. Use `map` and `filter` together to get names of adults (age >= 18) in uppercase
const people = [
	{ name: 'Tom', age: 17 },
	{ name: 'Jane', age: 18 },
	{ name: 'Bill', age: 22 }
];
const adultNamesUpper = people
	.filter(p => p.age >= 18)
	.map(p => p.name.toUpperCase());
console.log('9. adult names uppercase ->', adultNamesUpper);

// 10. Use `forEach` to build an HTML unordered list string
const items = ['Home', 'About', 'Contact'];
let html = '<ul>';
items.forEach(it => { html += `<li>${it}</li>`; });
html += '</ul>';
console.log('10. html list ->', html);

