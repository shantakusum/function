//Async function humesha promishe return krta hai

async function greet(){
    return "hello shan";
}
console.log(greet()); //promise{hello shan} // Async function hamesha promise return krta hai

function getUser() {
  return Promise.resolve("Shanta");
}

async function showUser() {
  const user = await getUser();
  console.log(user);
}
showUser();//shanta







async function test1() {
  console.log("A");

  await Promise.resolve();

  console.log("B");
}
// A print karta hai.
// Function ko pause karta hai.
// Baaki code (B) ko Microtask Queue me daal deta hai.
// Synchronous code complete karta hai.
// Phir B execute karta hai.

console.log("1");

async function test2() {
  console.log("2");

  await Promise.resolve();

  console.log("3");
}

test2();

console.log("4");  //1 2 4 3
///////////////////////////////// fetch k sath async await///////////////////////
async function getUsers() {
  try {
    const response = await fetch(                                   //fetch() promise return krta hai await us promise k resolve hone ka wait krta hai
      "https://jsonplaceholder.typicode.com/users"
    );

    const data = await response.json();           // responce.json bhi promise return krta hai

    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}

getUsers();
/////////////////////////////////////////////////////////////////////////////////

async function test3() {
  console.log("A");

  await Promise.resolve();

  console.log("B");

  Promise.resolve().then(() => {
    console.log("C");
  });

  console.log("D");
}

console.log("E");

test3();

console.log("F"); //E A F B C D

function myUser(){
    return Promise.resolve("hi");
}
async function showMyUser(){
    const user = await myUser()
    console.log(user)
}
showMyUser();