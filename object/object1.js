//object literals
const user = {
    nmae: "shanta",
    age: 25
}

// new Object

const user1 = new Object();
user1.name = "soni";
user1.age = 25
console.log(user1);

// constructor function

function User(name, age) {
  this.name = name;
  this.age = age;
}

const user1 = new User("Ram", 25);

console.log(user1);

//ES6
class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const user1 = new User("Ram", 25);

console.log(user1);

// Object.create()
const person = {
  greet() {
    console.log("Hello");
  }
};

const user = Object.create(person);
user.name = "Ram";
console.log(user.name);
user.greet();

// Factory function

function createUser(name, age) {
  return {
    name,
    age
  };
}
const user1 = createUser("Ram", 25);
console.log(user1);
