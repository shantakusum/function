// Arrow function important points:

// this lexical hota hai (own this nahi hota)
// hoisting nahi hoti
// short syntax possible
// callback functions me widely use hota hai

// Arrow function me agar single expression ho aur {} na use ho, to value automatically return ho jati hai (implicit return).
// Agar {} use karte ho to return explicitly likhna padta hai.

const add = (a, b) => a+b;
console.log(add(3, 4))

const square = d => d*d;
console.log(square(3));

const evenOdd = num => num%2 == 0 ? "even": "odd";
console.log(evenOdd(5))

const max = (a, b) => a > b ? a : b;
console.log(max(6, 8))

const reverce = str => str.split("").reverse().join("")
console.log(reverce("hello"))

const sumArray = arr => arr.reduce((acc, curval) => acc+curval , 0)
console.log(sumArray([1, 2, 3, 4]));

const prime = num => {
    for(let i=2; i<num; i++){
        if(num%i === 0){
            return false
        }
    }
    return true
}
console.log(prime(3))