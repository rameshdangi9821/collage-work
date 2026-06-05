// Immutable operation examples for tasks 1-10

// 1. Update an object's `age` from 25 to 26 immutably using spread operator
const person1 = { name: 'John', age: 25 };
const person1Updated = { ...person1, age: 26 };
console.log('1. person1Updated ->', person1Updated);

// 2. Add a new hobby to a person's `hobbies` array immutably
const person2 = { name: 'Anna', hobbies: ['reading', 'swimming'] };
const person2WithHobby = { ...person2, hobbies: [...person2.hobbies, 'coding'] };
console.log('2. person2WithHobby ->', person2WithHobby);

// 3. Remove the last element from an array immutably
const arr3 = [1, 2, 3, 4];
const withoutLast = arr3.slice(0, -1);
console.log('3. withoutLast ->', withoutLast);

// 4. Replace the second element in an array immutably
const arr4 = ['a', 'b', 'c', 'd'];
const replacedSecond = [...arr4.slice(0, 1), 'Z', ...arr4.slice(2)];
console.log('4. replacedSecond ->', replacedSecond);

// 5. Change a nested property `address.city` in an object immutably
const person5 = { name: 'Sam', address: { city: 'Oldtown', zip: 12345 } };
const person5Updated = { ...person5, address: { ...person5.address, city: 'Newcity' } };
console.log('5. person5Updated ->', person5Updated);

// 6. Add a new key-value pair to an object immutably
const base6 = { a: 1 };
const withNewKey = { ...base6, b: 2 };
console.log('6. withNewKey ->', withNewKey);

// 7. Remove a property `deletedAt` from an object immutably
const obj7 = { id: 1, name: 'file', deletedAt: '2026-06-05' };
const { deletedAt, ...obj7Clean } = obj7;
console.log('7. obj7Clean ->', obj7Clean);

// 8. Merge two arrays immutably into a new array
const arrA = [1, 2];
const arrB = [3, 4];
const mergedArr = [...arrA, ...arrB];
console.log('8. mergedArr ->', mergedArr);

// 9. Merge two objects immutably into a new object
const objA = { x: 1 };
const objB = { y: 2 };
const mergedObj = { ...objA, ...objB };
console.log('9. mergedObj ->', mergedObj);

// 10. Update a specific object in an array of objects immutably (by id)
const items10 = [
  { id: 1, value: 'one' },
  { id: 2, value: 'two' },
  { id: 3, value: 'three' }
];
const updatedItems10 = items10.map(it => (it.id === 2 ? { ...it, value: 'TWO' } : it));
console.log('10. updatedItems10 ->', updatedItems10);
