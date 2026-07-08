//  return likha
// → wahi value return hogi

// return nahi likha
// → undefined return hoga
 
 
 //function declretion
 
 function sum(a, b){
    let add = a + b;
    return add;
}
console.log(sum(2, 3));

//square of number

function square(d){
    let power = d*d
    return power;
}
console.log(square(10));

//check even or odd
function evenOdd(e){
    
    if(e%2 == 0){
        console.log(`${e} is even number`)
    }else{
        console.log(`${e} is odd number`)
    }
    
}
evenOdd(100)

//max of two number
function max(a, b){
    if(a>b){
        console.log(`${a} is max`)
    }else{
        console.log(`${b} is max`)
    }
}
max(4, 5)
//prime number

function prime(e){
    for(let i = 2; i < e; i++){
        if(e % i === 0 ){
            return false
        }
    }
    return true;
}
console.log(prime(4));