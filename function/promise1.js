//way to write promise
////// new Promise() (Manual Promise)////////
const promise = new Promise((resolve, reject) => {
  resolve("Success");
});

promise.then((data) => {
  console.log(data);
}); //success

////////////// Promise.resolve() ///////////////
Promise.resolve("Hello")
  .then((data) => {
    console.log(data);
  }); //hello

  //////////////// Promise.reject() ///////////////
  Promise.reject("Error")
  .catch((err) => {
    console.log(err);
  }); // error

///////////////////// Function jo Promise return kare//////////
function getUser() {
  return Promise.resolve("Shanta");
}

getUser().then((data) => {
  console.log(data);
}); //shanta

//////////////// Async Function///////////(async function automatically Promise return karta hai.)

async function getUser() {
  return "Shanta";
}

getUser().then((data) => {
  console.log(data);
}); //shanta

// ye internally aishe work krta hai///
function getUser() {
  return Promise.resolve("Shanta");
}

/////////////// Promise with Async/Await /////////////////
function getUser() {
  return Promise.resolve("Shanta");
}

async function showUser() {
  const user = await getUser();
  console.log(user);
}

showUser();

//////////////////////// Promise Chain ////////////////

fetch(url)
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
