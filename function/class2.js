    interface IVehicle{
    display();
}

abstract class Vehicle implements IVehicle{
   abstract display();
}

class Car extends Vehicle {
    private _model; 
    private _color;
    private _price;
    private _type;
    
    constructor(model,color,price,type){
        super()
        this._model = model;
        this._color = color;
        this._price = price;
        this._type = type;
    }
    
    display(){
        console.log(`Model : ${this._model}, Color : ${this._color}, Price : ${this._price}, Type : ${this._type}.`);
    }

}

const c1 = new Car(2009,'red',500000,'sedan');   //create object
c1.display() 