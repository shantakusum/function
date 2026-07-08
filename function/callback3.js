function run(callback) {
  callback();
}

run(console.log("Hello")); //yaha function exceute ho raha(call ho raha)

////////////////////////////////////////////////////////////////////////////////////////////


console.log("Hello") //hello
//console.log value sirf print hi nahi krta return bhi krta hai , aur return undefined krta hai
const result = console.log("Hello");
console.log(result); // hello, undefined

console.log("Hello")
//undedined return krta hai

run(undefined);
// means callback = undefined

callback(); // ye ho gya
undefined();
//it will throw error TypeError: callback is not a function

/////////// Correct Way //////////////////////
run(() => console.log("Hello")); //function pass ho raha
//or
run(console.log); //function pass ho raha
////////////////////////////////////////////////////////////

console.log(typeof console.log) //function
console.log(typeof console)     // object

// console → ek object hai
// log → us object ka method (function) hai

const console = {
  log: function(message) {
    // screen par print karo
  }
};
console.log("hello")// method call ho gya