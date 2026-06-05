// 1. Use map to double all numbers
const doubled = [1, 2, 3, 4, 5].map(num => num * 2);
console.log('doubled:', doubled);

// 2. Use filter to get all even numbers
const evens = [1, 2, 3, 4, 5, 6].filter(num => num % 2 === 0);
console.log('even numbers:', evens);

// 3. Use reduce to calculate the sum
const sum = [10, 20, 30, 40].reduce((total, num) => total + num, 0);
console.log('sum:', sum);

// 4. Use find to get the first object with age > 18
const users = [
  { name: 'Alice', age: 17 },
  { name: 'Bob', age: 22 },
  { name: 'Charlie', age: 19 }
];
const adult = users.find(user => user.age > 18);
console.log('first adult:', adult);

// 5. Use forEach to log each element with its index
['apple', 'banana', 'orange'].forEach((fruit, index) => {
  console.log(`${index}: ${fruit}`);
});

// 6. Use map to extract only names from an array of user objects
const names = users.map(user => user.name);
console.log('names:', names);

// 7. Use filter to get products with price < 50 from an array of product objects
const products = [
  { name: 'Pen', price: 10 },
  { name: 'Notebook', price: 55 },
  { name: 'Mug', price: 25 }
];
const affordableProducts = products.filter(product => product.price < 50);
console.log('affordable products:', affordableProducts);

// 8. Use reduce to find the maximum value in an array of numbers
const maxValue = [5, 12, 8, 20, 3].reduce((max, num) => Math.max(max, num), -Infinity);
console.log('max value:', maxValue);

// 9. Use map and filter together to get names of adults in uppercase
const adultNamesUppercase = users
  .filter(user => user.age >= 18)
  .map(user => user.name.toUpperCase());
console.log('adult names uppercase:', adultNamesUppercase);

// 10. Use forEach to build an HTML unordered list string from an array of items
const items = ['HTML', 'CSS', 'JavaScript'];
let listHtml = '<ul>';
items.forEach(item => {
  listHtml += `<li>${item}</li>`;
});
listHtml += '</ul>';
console.log('unordered list HTML:', listHtml);



