
// Promise             → function (constructor)
// new Promise(...)    → object (Promise instance)
// Array               → function
//[]                     object
// new Array()         → object
// Date                → function
// new Date()          → object
//String               => function

//promise state
// pending, resolve(fulfilled), rejected 

function addNumbers(a, b) {
  return new Promise((resolve, reject) => {   //ye  function promise create krte hi ececute krta hai 
    resolve(a + b);                       //promise{fulfilled: 30},  
  });
}

addNumbers(10, 20)
  .then((result) => {                     // promise fulfilled ho chuka hai ishliye .then ko 30 mil gya
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });
///////////////////////////////////////////////
function multiply(a, b){
    return new Promise((resolve, reject) => {
        resolve (a+b);
    });
}
multiply(20, 3)
    .then((result) => {
        console.log(result);
    })
    .catch((err) => {
        console.log(err);
    })
////////////////////////////////////////////////
function substracton(a, b){
    return new Promise((resolve, reject) => {
        resolve(a-b);
    })
}
substracton(5,3)
    .then((data) => {
        console.log(data)
    })
    .catch((err) => {
        console.log(err)
    })   
//////////////////////////////////////////
function devide(a, b){
    return new Promise((resolve, reject) => {
        resolve(a/b);
    })
} 
devide(5, 3)
    .then((data) => {
        console.log(data)
    })
    .catch((err) => {
        console.log(err)
    })
///////////////////// fetch API ///////////////////
fetch("https://jsonplaceholder.typicode.com/users")  //ye promise return krta hai Promise { <pending> } 
  .then((response) => response.json())               // ye promise return krta hai
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });
  ///////////////////////////////////////////////////

  //fetch se jo promise aata hai vo resolve kaha hota hai?

  //Ye Promise browser (ya Node.js runtime) ke andar resolve hota hai, tumhare code me nahi.
//Browser internally kuch aisa karta hai:
// function fetch(url) {
//   return new Promise((resolve, reject) => {
//     // Network request bhejo

//     // Response mil gaya
//     resolve(response);

//     // Error aaya
//     reject(error);
//   });
// }

// Browser network request bhejta hai. fetch(url)
// Promise ko pending state me rakhta hai. promise{pendding}
// Server response bhejta hai.
// Browser Promise ko internally: resolve(response); ker deta hai

//response me ek response object aata hai

// Response {
//   type: 'cors',
//   url: 'https://jsonplaceholder.typicode.com/users',
//   status: 200,
//   ok: true,
//   body: ReadableStream
// }

//.then((response) => response.json())  ye likhte hai response k body me jo json data aata hai ushe ead karke js object banata hai


//Iske baad .then() execute hota hai.

// fetch(url)
//   .then((response) => {
//     console.log(response);
//   });

//Yahan response wahi value hai jo browser ne resolve(response) me pass ki thi.