//create an array of colors and print the third color in the array to the console   
const colors = ['red', 'blue', 'green', 'yellow', 'purple'];
console.log(colors[2]);

// create a book object with title, author, pages, and publishedYear
const book = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  pages: 180,
  publishedYear: 1925,
};

// create a new book object immutably with an added isRead property
const updatedBook = {
  ...book,
  isRead: true,
};

console.log(updatedBook);

// create an array of 3 student objects with name and grade
const students = [
  { name: 'Alice', grade: 90 },
  { name: 'Ben', grade: 85 },
  { name: 'Clara', grade: 92 },
];

console.log(students);

// create a nested company object with name, location, and employees array
const company = {
  name: 'TechCorp',
  location: 'New York',
  employees: ['Alice', 'Ben', 'Clara'],
};

console.log(company);

// create a profile object with nested address containing city and country
const profile = {
  name: 'Jane Doe',
  age: 28,
  address: {
    city: 'San Francisco',
    country: 'USA',
  },
};

console.log(profile);

// create an array of products and map to only name and price
const products = [
  { name: 'Laptop', price: 1200, category: 'Electronics' },
  { name: 'Shoes', price: 80, category: 'Apparel' },
  { name: 'Coffee Maker', price: 50, category: 'Home' },
];

const simplifiedProducts = products.map(({ name, price }) => ({ name, price }));

console.log(simplifiedProducts);

const numbers = [10, 20, 30];
const increasedNumbers = numbers.map((num) => num + 5);

console.log(increasedNumbers);

// create a new car object immutably with an added color property

const car = {
  make: 'Toyota',
  model: 'Corolla',
};

const updatedCar = {
  ...car,
  color: 'blue',
};

console.log(updatedCar);

// create a new array of fruits immutably by adding a new fruit to the existing array
const fruits = ['apple', 'banana', 'orange'];
const newFruits = [...fruits, 'grape'];

console.log(newFruits);

const shoppingList = ['eggs', 'milk', 'bread'];
const newShoppingList = ['butter', ...shoppingList];

console.log(newShoppingList);





