// Array Literals
const arr = [1, 2, 3, 4];

console.log(arr);

// new Array()

const arr = new Array(1, 2, 3, 4);

console.log(arr);

// empty array

const arr = [];

arr.push(10);
arr.push(20);

console.log(arr);

//Array.of()

const arr = Array.of(1, 2, 3, 4);

console.log(arr); //[1, 2, 3, 4]

//Array.from()
const arr = Array.from("hello");

console.log(arr); //['h', 'e', 'l', 'l', 'o']

//special case
const arr = new Array(5);

console.log(arr); //[ <5 empty items> ] ye array ki length 5 hai element  nahi

const arr = Array.of(5);

console.log(arr); //[5]