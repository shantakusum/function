//Callback Function wo function hota hai jo kisi dusre function ko argument ke roop me pass kiya jata hai aur baad me execute hota hai

//map() aur filter() higher-order functions hain jo callback function accept karte hain. Callback ke through hum batate hain ki har 
// element par kya operation karna hai.
//  Same kaam for loop se bhi ho sakta hai, lekin map() aur filter() code ko zyada readable, concise aur maintainable bana dete hain.

// // Normal callback or anonymouse callback
// setTimeout(function() {}, 1000);

// // Arrow callback
// setTimeout(() => {}, 1000);

// // Named callback
// function greet() {}
// setTimeout(greet, 1000);

function greet(name){
    console.log("hello "+ name) //callback function
}
function pregreet(callback){
    callback("shanta")
}
pregreet(greet); //hello shanta

//anonymous callback

function processUser(callback) {
  callback();
}
processUser(function() {
  console.log("I am callback");
});

/////////////////////////////////////////////////////////////////

setTimeout(function() {
  console.log("Hello after 2 seconds");
}, 2000); //anonymous callback

//Arrow function callback
function hello(callback){
    callback();
}
hello(() => {
    console.log("i m Arrow callback")
})

///////////////////////////////////////////////////////////////

const arr = [1, 2, 3, 4]
arr.forEach((num) => console.log(num*3));  // foreach value return nahi krta


arr.map((num) => { 
    console.log(num*2)
})

const result = arr.map((num) =>  num*2) //ek new array return krta hai 
console.log(result)

const result2 = arr.reduce((acc, curval) => { return acc + curval}, 0)
console.log(result2) //10

//////////////////////////

Promise.resolve("success").then(function(data){
    console.log(data)
})

//////////////////////////////////
//Addition with the help of callback
function sum(a, b, callback){  //sum(10, 34, addition)
    console.log(a, b)           // a= 10, b= 34, callback= addition
    return callback(a, b)      //  addition(10, 34)
}
function addition(x, y){          //addition(10, 34)
    console.log(x, y)              // 10+34
    return x+y
} 
console.log(sum(10, 34, addition)); //44

///////////////////////////////////////////

function calculate(a, b, operation) {
  return operation(a, b);
}

function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

console.log(calculate(10, 20, add));      // 30
console.log(calculate(10, 20, multiply)); // 200
