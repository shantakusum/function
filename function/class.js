//Class Method wo function hota hai jo class ke andar define kiya jata hai aur class ke objects ke through call kiya jata hai.
class User {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log(`Hello ${this.name}`);
  }
}

const user1 = new User("Shanta");

user1.greet();

//multiple method
class Calculator {
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }
}

const calc = new Calculator();

console.log(calc.add(10, 5));      // 15
console.log(calc.subtract(10, 5)); // 5

//constructor + method

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  showDetails() {
    console.log(
      `My name is ${this.name} and age is ${this.age}`
    );
  }
}

const p1 = new Person("Shanta", 25);

p1.showDetails();

//Constructor Function vs Class Method

//Constructor Function
//Constructor Function ek special function hota hai jiska use multiple objects create karne ke liye kiya jata hai.
function User(name) {
  this.name = name;
}

User.prototype.greet = function() {
  console.log(this.name);
};

const u1 = new User("Ram");
const u2 = new User("Sita");

u1.greet(); //Ram
u2.greet(); //sita

//class function

 //Class ES6 me aayi thi. Ye constructor function ka modern aur readable version hai.
class User {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log(this.name);
  }
}

const u1 = new User("Ram");
const u2 = new User("Sita");
u2.greet();//sita
u1.greet(); //Ram