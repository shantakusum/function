function calculate(callback) {
  callback(10);
  console.log("hii");
  //return undefined             internal aishe work krta hai jab return nahi lagate function me
}

function double(num) {
 return num * 2;
}

console.log(calculate(double)); // hii undefined(ye undefined calculate ka hai , na ki callback ka (double ka), 
// double 20 return kar raha but value kahi store nahi kr rahe ishliye nhi show ho rahi )

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function calculate(callback) {
   return callback(10);
  
  console.log("hii");
}

function double(num) {
 return num * 2;
}

console.log(calculate(double));  // 20 (return k baad k code excecute nahi hota  yaha calculate ka return callback(10) se jo value aayegi vahi hai)

/////////////////////////////////////////////////////////////////////////////////////////

function calculate(callback) {
  const ty = callback(10);
  console.log(ty);
  console.log("hii");
}

function double(num) {
 return num * 2;
}

console.log(calculate(double));  // 20 hii undefined

/////////////////////////////////////////////////////////////////////////////////////////

function calculate(callback) {
  const ty = callback(10);
  console.log(ty);
  console.log("hii");
}

function double(num) {
 return num * 2;
}

calculate(double);  // 20 hii
/////////////////////////////////////////////////////////////////////////////////////


function calculate(callback) {
  console.log(callback(10));
  console.log("hii");
}
function double(num) {
 return num * 2;
}

calculate(double);  // 20 hii

///////////////////////////////////////////////////////////////////////////////////

function newUser(callback){
     callback("fds");
    
}
function oldUser(data){
    console.log(data);
}
console.log(newUser(oldUser)); //fds undefined

///////////////////////////////////////////////////////////////////////////

function newUser1(callback){
  return callback("fds");
}
function oldUser1(data){
    console.log(data);
}
console.log(newUser1(oldUser1)); // fds undefined ( ye undefiend olduser1 ka hai)

// return callback(...)

// ➡️ "Callback jo return karega, wahi main function bhi return karega." 🚀

///////////////////////////////////////////////////////////////////////////////////////////

function newUser2(callback){
    const name = callback("fds"); 
    console.log(name);
}
function oldUser2(data){
    console.log(data);
}
console.log(newUser2(oldUser2)); //fds undefined undefined(1st undefined oldUser2 ka hai aur 2nd undefined newUser2 ka hai )

// fds                 // oldUser2 ka console.log
// undefined           // console.log(name)
// undefined           // console.log(newUser2(...))

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////