
let a = [1,3,5];

Array.prototype.myMap = function(cb){
    for(let i = 0;i < this.length;i++ ){
         this[i] = cb(this[i])
    }
    return this;
}

let b = a.myMap(el=> el*2).filter(el=>el>2);

console.log(b); //[6, 10]
console.log(a); //[ 2, 6, 10 ]

// Real map() original array ko modify nahi karta.

// Tumhara myMap() original array ko modify kar raha hai.

// console.log(a);

// Output:

// [2, 6, 10]


Array.prototype.myMap = function(cb) {
    let result = [];

    for(let i = 0; i < this.length; i++) {
        result.push(cb(this[i], i, this));
    }

    return result;
}

// create multiple object through function(constructor function) now we use class method

function Car(){
    this.display = function(){
        console.log('hi');
        return this;
    }
}
Car.prototype.print = function(){
    console.log('hi2')
    return this;
} 
let c = new Car();
c.display().print();

