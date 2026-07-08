async function getUser() {
  return "Shanta";
}

getUser().then((data) => {
  console.log(data);
});   //getUser ko direct call krne me aur .then laga k call krne me kya diffrence hai

/////////////////////////////////////////////////////////////////////////////////////////////////////

async function getUser() {
  return "Shanta";
}

//async function hamesha Promise return karta hai.

//Ye internally kuch aisa hai:

function getUser() {
  return Promise.resolve("Shanta");
}
////////////////////////////////////////////
1. Direct Call
console.log(getUser());

//Output:

Promise { 'Shanta' }

//Ya browser me:

//Promise { <fulfilled>: 'Shanta' }

//Kyuki tum Promise object print kar rahe ho, uske andar ki value nahi.

2. .then() ke saath
getUser().then((data) => {
  console.log(data);
});

//Output:

Shanta

//Yahan .then() Promise ke resolve hone par uski value nikal deta hai.

Promise { "Shanta" }
          ↓
       .then()
          ↓
       "Shanta"

///////////////////////////////////////////////       
Example
async function getUser() {
  return "Shanta";
}

const result = getUser();

console.log(result);

Output:

Promise { 'Shanta' }

Same Promise ki value nikalne ke liye:

result.then((data) => {
  console.log(data);
});

Output:

Shanta