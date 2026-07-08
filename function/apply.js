//func.apply(thisArg, argsArray) apply syntax

//Math.max.apply(numbers); yaha sirf ek arrgument diya gya to javaScript ishko aishe shamjhta hai
//Math.max.apply(numbers, undefined);
//thisArg = numbers
// argsArray = undefined

// Ab Math.max() ko koi numbers nahi mile, kyunki array second parameter me hona chahiye tha.

// Internally ye lagbhag aisa ban gaya:  Math.max(); // infinity
// shahi tarika 

// Math.max.apply(null, numbers);  //50
// Math.max.apply(numbers, numbers);  //50
// Math.max.apply({}, numbers);  //50
// Math.max.apply({name: "Ram"}, numbers); // 50
// Math.max.apply(window, numbers); // 50

// Kyunki Math.max() ko this se koi matlab nahi hai. Usse sirf second argument (argsArray) chahiye.

//.........................................................................
const person = {
  name: "Shanta"
};

function greet(city, country) {

  console.log(`Hello ${this.name} from ${city}, ${country}`);
}

greet.apply(person, ["Delhi", "India"]); //Hello Shanta from Delhi, India

//............................... function borrowing .................................

const user1 = {
    name: "shanta"
}

const user2 = {
    name: "soni"
}
function showDetails(city, contury){
    console.log(`Hello ${this.name} how are you ${city}, ${contury}`);
}
showDetails.apply(user1); // Hello shanta how are you undefined, undefined
showDetails.apply(user2); // Hello soni how are you undefined, undefined
showDetails.apply(user1, ["delhi", "india"]) // Hello shanta how are you delhi, india
//showDetails.apply(user1, "delhi", "india"); // is give error because arrgument not pass in array formate
showDetails.call(user1, "delhi", "india"); // Hello shanta how are you delhi, india

//.......................find max and min number in array .................................

const numbers = [10, 20, 50, 30];

const max = Math.max.apply(null, numbers); //50
const max1 = Math.max.apply( numbers); // infinity //Isliye numbers pass hua tha, lekin galat position me (thisArg ke roop me), argsArray ke roop me nahi.
const min2 = Math.min.apply(numbers); //infinity
const min3 = Math.min.apply(null, numbers); //10
const max2 = Math.max(...numbers) // modern method use in js
const min1 = Math.min(...numbers) // modern method use in js
console.log(max); // 50
console.log(max1); // infinity
console.log(max2); // 50
console.log(min1); // 10
console.log(min2); //infinity
console.log(min3); //10

//.................... Convert arrgument to array ...........................................

function demo() {
  const arr = Array.prototype.slice.apply(arguments);

  console.log(arr);
}

demo(1, 2, 3, 4); //[ 1, 2, 3, 4 ]

//........................ Modern way to convert Arrgument into array.......................

//1 Array.form()
function demo() {
  const arr = Array.from(arguments);
  console.log(arr);
}

demo(1, 2, 3, 4); // [ 1, 2, 3, 4 ]

//2 sperad operator
function demo() {
  const arr = [...arguments];
  console.log(arr);
}

demo(1, 2, 3, 4); //[ 1, 2, 3, 4 ]

//3 rest operator
function demo(...args) {
  console.log(args);
}

demo(1, 2, 3, 4); //[ 1, 2, 3, 4 ]