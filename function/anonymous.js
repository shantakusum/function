//Anonymous function wo hota hai jiska koi name nahi hota aur mostly callback ke form me use hota hai.

// Anonymous functions mostly use hote hain:

// callbacks me
// event handling me
// timers (setTimeout, setInterval)
// array methods (map, filter, forEach)

setTimeout(function(){
    console.log("hello after 2 sec")
}, 2000)

const arr = [1, 2, 3, 4]
arr.forEach(function(num){
    console.log(num)
})

// const arr2 = [1, 2, 3, 4]
// const result1 = arr2.forEach((num) => num*2)
// console.log(result1) //undefined

const arr2 = [1, 2, 3, 4]
arr2.forEach((num) => console.log(num*2)) // 2 4 6 8
console.log(arr2) //[1, 2, 3, 4]


const arr1 = [2, 4, 5, 6, 7]
const result = arr1.map((num) => num*2)
console.log(result);// [4, 8, 10, 12, 14]
console.log(arr1)  // [2, 4, 5, 6, 7]

// map() new array return karta hai aur data transform karne ke liye use hota hai.
// forEach() sirf loop chalata hai aur koi value return nahi karta.

//Event Listener Example
document.addEventListener("click", function() {
  console.log("Clicked!");
});

//Function Expression (Anonymous stored in variable)
const greet = function() {
  console.log("Hello");
};

greet();

//Callback Function Example
function process(callback) {
  callback();
}
process(function() {
  console.log("I am anonymous callback");
});