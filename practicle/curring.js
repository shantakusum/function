//Currying ek technique hai jisme ek function multiple arguments lene ki jagah, 

// har baar sirf ek argument leta hai aur ek naya function return karta hai.

//Currying ek technique hai jisme ek function ko aise convert kiya jata hai ki woh ek time me sirf ek argument le aur har call par naya function return kare. 

// normal function / add(2,3);

// currying function / add(2)(3);  / output dono ka same hoga;


function add(a, b) {
    console.log( a + b);
}
add(2, 3);   //5

function  addSum(a){
    return function (b){
        return a+b;
    }
}
console.log(addSum(2)(3)); //5


const addSumNumber=(a, b) => a+b;
console.log(addSumNumber(3,4));  //7


const addSumNumberDefault = (a) => (b) => a+b;
console.log(addSumNumberDefault(3)(4));  //7  


