function execute(callback) {
  callback('callback excecutd')
}

execute((data) => {
  console.log(data);
});

function calculate(a, b, callback) {
  return callback(a, b)
}

function add(x, y) {
  return x + y;
}
console.log(calculate(20, 30, add));

function greetUser(name1, callback) {
  callback(name1, "rahul")
}
greetUser("Shanta", function(name1, name2) {
  console.log("Hello " + name1);
  console.log("Hello " + name2);
});

function delayedMessage(callback) {
  setTimeout(() => {
    callback("hello after 3 sec")
  }, 3000)
}
delayedMessage((data) => {
    console.log(data)
})

////////// Fack API ///////////////

function fetchData(callback){
    setTimeout(() => {
        callback('print after 2 sec')
    }, 0)
}
fetchData((data) => {
    console.log(data)
})

function getUser(callback) {
  setTimeout(() => {
    callback('shanta')
  }, 2000)
}
getUser((data) => {
    console.log("User: " +data)
})

/////////////// callback chaining/////////////////
function getPosts(callback){
    callback("posts Loaded")
}
function getUser(callback){
    callback("user Loaded");
}
function getUserData(callback){
    getUser((dt) => {
        console.log(dt);
        getPosts((value) => {
            console.log(value);
            callback("Done");
        });
    });
}
getUserData((data) => {
    console.log(data)
});


function getPayment(callback){
    callback('payment loaded')
}
function getOrders(callback){
    callback('order loaded')
}
function getNewUser(callback){
    callback('user loaded')
} 
function getNewData(callback){
    
    getPayment((data) => {
        console.log(data);
        getOrders((value) => {
            console.log(value);
            getNewUser((dt) => {
                console.log(dt);
                callback('success');
            })
        })
    })

}
getNewData((data) => {
    console.log(data);
})
//////callback calculater//////////////
function calculate(a, b, callback) {
  return callback(a, b)
}
function add(x, y){
    return x+y;
}
function substract(x, y){
    return x - y;
}
function multiply(x, y){
    return x * y;
}
function devide(x, y){
    return x /y;
}
console.log(calculate(10, 34, add));
console.log(calculate(10, 34, multiply));
console.log(calculate(10, 34, substract));
console.log(calculate(10, 34, devide));

////////// basic callback ///////////////
function execute(callback) {
  callback();
}

execute(() => {
  console.log("Hello Callback");
});
////////// pash data to callback//////////////
function getName(callback) {
  callback('shanta');
}

getName((name) => {
  console.log(name);
});
//////// Addition callback //////////////////////
function alculate(a, b, callback) {
  callback(a + b);
}

alculate(10, 20, (result) => {
  console.log(result);
});
////////////
function calculae(a, b, callback) {
  callback(a, b);
}

calculae(10, 20, (x, y) => {
  console.log(x + y);
});
//////////////////Delayed callback/////////////////
function delayedMessage(callback) {
  setTimeout(() => {
    callback();
  }, 2000)
}

delayedMessage(() => {
  console.log("Done");
});

/////////////////callback with data//////////////
function fetchUser(callback) {
  setTimeout(() => {
    callback('rahul')
  }, 1000);
}
fetchUser((data) => {
    console.log(data)
})
///////////callig with data////////////////
function fetchUser(callback) {
  setTimeout(() => {
    callback('rahul')
  }, 1000);
}
fetchUser((data) => {
    console.log(data)
});
//////////nested callback////////////////
function getUser(callback) {
  setTimeout(() => {
    callback("User Loaded");
  }, 1000);
}

function getPosts(callback) {
  setTimeout(() => {
    callback("Posts Loaded");
  }, 1000);
}
function getUserData(callback){
   
    getUser((value) => {
        console.log(value);
        getPosts((dt) => {
            console.log(dt);
            callback('done');
        })
    })
}

getUserData((data) => {
    console.log(data)
})

// (data) => {
//     console.log(data)
// }    //ye call back hai