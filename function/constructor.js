    // Constructor Function ka use multiple objects create karne ke liye hota hai.
    //Constructor Function ka naam usually Capital Letter se start karte hain:
function Users(name, age) {
  this.name = name;
  this.age = age;
}

const user1 = new Users("Shanta", 25);
const user2 = new Users("Rahul", 30);

console.log(user1);//User { name: 'Shanta', age: 25 }
                                    
console.log(user2);//User { name: 'Rahul', age: 30}

function User(name, age) {
  this.name = name;
  this.age = age;

  this.greet = function() {
    console.log(`Hello ${this.name}`);
  };
}

const user3 = new User("Shanta", 25);
console.log(user3) //User { name: 'Shanta', age: 25, greet: [Function (anonymous)] }

user3.greet();//Hello Shanta

function Customer(name, age){
    this.name = name; 
    this.age = age;
    this.price = function(){
        console.log(`hii`);
    }
}
const user4 = new Customer("shikha", 39);
console.log(user4);
