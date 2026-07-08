// its valid into only Type Script

class Vehicle{
    // private _model;  //encapsulation (doesn't access outside of class) its only worked in type script not in java script
    // private _color;
    // private _price;
    constructor(model,color,price){   //constructor create blue print of class vehicle
        this._model = model;
        this._color = color;
        this._price = price;
    }
    get model(){
        return this._model;
    }
    get color(){
        return this._color;
    }
    get price(){
        return this._price;
    }
    
    set color(color){
        this._color = color;
    }
    setColor(color)
    {                 //method
        this._color = color;
    }
    display(){
        console.log(`Model : ${this._model}, Color : ${this._color}, Price : ${this._price}.`)
    }
}
class Car extends Vehicle{   //inheritance
    private _type;
    constructor(model,color,price,type){
        super(model,color,price);
        this._type = type;
    }
    display(){
        console.log(`Model : ${this.model}, Color : ${this.color}, Price : ${this.price}, Type : ${this._type}.`)  //method overriding
    }
}

const c1 = new Car(2009,'red',500000,'sedan');   //create 
c1.color = 'green'
c1.setColor('green')
c1.display()  //Model : 2009, Color : red, Price : 500000, Type : sedan.