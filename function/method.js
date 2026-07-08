//method function object k andar use hota hai
//Jab koi function object ke andar property ke roop me hota hai, use method kehte hain.
//moder way syntax
// const user = {
//   greet() {
//     console.log("Hello");
//   }
// };

//old way syntax
// const user = {
//   greet: function() {
//     console.log("Hello");
//   }
// };

const user = {
  name: "Shanta",

  greet: function() { //method
    console.log(`Hello ${this.name}`);
  }
};

user.greet();

// multiple method
const calculator = {
  add(a, b) {
    return a + b;
  },

  subtract(a, b) {
    return a - b;
  }
};

console.log(calculator.add(10, 5));      // 15
console.log(calculator.subtract(10, 5)); // 5