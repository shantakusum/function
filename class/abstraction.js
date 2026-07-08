//Abstract Class ek base class hoti hai jiska object nahi ban sakta aur jo child classes ko kuch methods implement karne ke liye force karti hai.

// JavaScript me abstract keyword nahi hai. ❌

// Lekin hum abstract class jaisa behavior bana sakte hain.

//"No, JavaScript does not have built-in interfaces. Interfaces are a TypeScript feature. In JavaScript,
//  similar behavior can be achieved using abstract classes, conventions, or runtime checks." ✅

class Animal {
  eat() {
    console.log("Eating");
  }

  sleep() {
    console.log("Sleeping");
  }

  speak() {
    throw new Error("Implement speak()");
  }
}


class Dog extends Animal {
  speak() {
    console.log("Bark");
  }
  sleep() {
    console.log("Sleeping");
  }
}

const dog = new Dog();

dog.speak();
dog.sleep();

class Cat extends Animal {
  speak() {
    console.log("Bark....");
  }
  sleep() {
    console.log("Sleeping....");
  }
}

const cat = new Cat();

cat.speak();
cat.sleep();