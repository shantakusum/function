// "Can we use bind on an object?"

// Answer:

// "No. bind(), call(), and apply() are Function prototype methods, so they can only be used on functions." ✅

//fn.bind(obj);   // return new function
const a = {
    name : "shanta",
    greet(age){
        console.log(this.name, age);
    }
}
const b = {
    name : "soni",
}
const c = {
    name: "hello"
}
let ln = a.greet.bind(b);
ln();  //soni
//let mn = b.bind(a, 34) // it gave error because bind only function pe lagate hai
let mn = a.greet.bind(b, 34)
mn();





// const user = {
//   name: "Shanta"
// };

// function greet() {
//   console.log(this.name);
// }

// const newFunc = greet.bind(user);

// newFunc(); //shanta

// //.....................Bind excecute nahi krta....................
// const user = {
//   name: "Ram"
// };

// function greet() {
//   console.log(this.name);
// }

// const newFunc = greet.bind(user);

// console.log("Before");  //before
// newFunc();              //Ram
// console.log("After");   //after

// //bind() ke baad function tab tak nahi chalta jab tak tum usse call na karo.

// //...............Argument bhi bind kr shakte hai..............................

// const user = {
//   name: "Ram"
// };

// function introduce(age, city) {
//   console.log(this.name, age, city);
// }

// const intro = introduce.bind(user, 25); // yahan 25 pehle se bind ho gya

// intro("Delhi");   //Ram 25 Delhi

// //....................partial Application...............................

// function multiply(a, b) {
//   return a * b;
// }

// const double = multiply.bind(null, 2); //yaha a = 2 permanently bind ho gya 

// console.log(double(5)); // 10
// console.log(double(10)); //20

// //....................... Function Borrowing ..........................

// const person1 = {
//   name: "Ram"
// };

// function greet() {
//   console.log(`Hello ${this.name}`);
// }

// const greetRam = greet.bind(person1);

// greetRam(); //Hello Ram