// call() → function ko immediately execute karta hai, arguments comma separated.
// apply() → function ko immediately execute karta hai, arguments array me.
// bind() → function execute nahi karta, naya function return karta hai with fixed this.

//.....................call().........................

const user = {
  name: "Shanta"
};

function greet(age) {
  console.log(this.name, age);
}

greet.call(user, 25);  // shanta 25

// ................. apply()..........................

const user = {
  name: "Shanta"
};

function greet(age, city) {
  console.log(this.name, age, city);
}

greet.apply(user, [25, "Delhi"]);  // shanta 25 Delhi

//.................... bind()........................

const user = {
  name: "Shanta"
};

function greet() {
  console.log(this.name);
}

const newFn = greet.bind(user);

newFn();  // shanta