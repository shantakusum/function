// extends + constructor present
// → super() mandatory

// extends + constructor absent
// → super() ki zarurat nahi

abstract class Animal1 {
  abstract speak(): void;

  eat() {
    console.log("Eating...");
  }
}
class Dog1 extends Animal1 {
  speak(): void {
    console.log("Bark");
  }
}
const dog1 = new Dog1();

dog1.eat();  //Eating..
dog1.speak(); //Bark
////////////////////////////////////////////////////////////////////////
abstract class Shape {
  abstract area(): number;
}

class Circle extends Shape {
    private _radius;
  constructor(private radius: number) {
    super();
    this._radius = radius;
    
  }

  area() {
    return 3.14 * this._radius * this._radius;
  }
}
//////////////////////////////////////////////////////////////////////////

//Jab koi class kisi dusri class ko extends karti hai, to child class ke constructor me super() call karna mandatory hota hai.

class Shape1 {
  constructor() {
    console.log("Shape constructor");
  }
}

class Circle1 extends Shape1 {
  constructor() {
    super(); // Parent constructor call
    console.log("Circle constructor");
  }
}

const c = new Circle1();

///////////////////////////// Agar child class me constructor hi na ho /////////////////////////////////////

class Circle2 extends Shape1 {
  area(): number {                    //super() use nahi hoga child me
    return 100;
  }
}

/////////// Agar parent class me constructor nahi hai, but child class me constructor hai//////////////////

abstract class Shape3 {
  abstract area(): number;         // parent class me construcor nahi hai
}

class Circle3 extends Shape3 {
  constructor(private radius: number) {
    super(); // ✅ Required                // phir bhi super use hoga
  }

  area(): number {
    return 3.14 * this.radius * this.radius;
  }
}

// Kyun?

// JavaScript/TypeScript internally parent class ka constructor call karta hai.

// Agar parent me constructor nahi hai, to JavaScript internally kuch aisa maanta hai:

// class Shape {
//   constructor() {}
// }

// Isliye child constructor me super() call karna zaruri hai.