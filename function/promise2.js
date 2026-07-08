//async function hamesha Promise return karta hai, lekin "pending" kab dikhega ye function ke andar kya ho raha hai us par depend karta hai.

async function getData() {
  return "Hello";
}

console.log(getData()); //Promise {<fulfilled>: "Hello"} promise turant resolve ho gya

//////// Await k sath Delay /////////

async function getData() {
  await new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });

  return "Hello";
}

console.log(getData()); 

///turant ka output, Promise { <pending> }
// 2 sec baad ka output, Promise { <fulfilled>: "Hello" }

async function demo() {
  console.log("A");                    //A

  await Promise.resolve();           //promise{pending}

  console.log("B");                   // B
}

console.log(demo());          //A Demo B promise{fulfilled}

//////////////////////////////////////////////////////////////////

async function fn() {
  return 10;
}
/////// Equivalent ////////////////
function fn() {
  return Promise.resolve(10);
}

