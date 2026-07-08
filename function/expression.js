let add = function(a, b){
    return a+b;
}
console.log(add(6, 7));

let square = function(e){
    return e*e;
}
console.log(square(7))

let evenOdd = function(e){
    if(e%2 == 0){
        console.log(`${e} is even number`)
    }else{
         console.log(`${e} is odd number`)
    }
}
evenOdd(3)