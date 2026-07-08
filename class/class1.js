// console.log() inside method
// → value print karta hai

// return
// → value wapas bhejta hai

// console.log(method())
// → return value print karta hai


class User {
     constructor(name){
        this.name = name
     }
     display(){
        console.log(`hii ${this.name}`);
     }
}
const u1 = new User("Ram");
u1.display(); // hii Ram


console.log(u1.name); //  Ram
console.log(u1.display());  //hii Ram undefined

class User1{
    constructor(name, age, color){
        this._name = name;
        this._age = age;
        this._color = color;
    }
    get name(){
        return this._name;
    }
    get age(){
        return this._age;
    }
    get color(){
        return this._color;
    }
    set name(name){
        this,_name = name;
    }
    set age(data){
        this,_age = data;
    }
    set color(value){
        this._color = value;
    }
    setColor(color){
        this._color = color;
    }
    display(){
        console.log(`${this._name} and ${this._color} and ${this._age}`);
    }
}
const v1 = new User1("sita", 20)
v1.color = "green";
v1.display();
v1.setColor("yellow");
v1.display();

class Student extends User1{
   constructor(name, age, color, standard){
    super(name, age, color);
        this._standard = standard;
   }
    display(){
        console.log(`${this.name} and ${this.color} and ${this.age} and ${this._standard}`);
    }
}
const v2 = new Student("shyam", 40, "white", 12)
v2.display();