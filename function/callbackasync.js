function newGetData1(callback){
    setTimeout(() => {
        callback(' i m shanta..');
    }, 0)
    console.log("hello...");
    //return undefined             internall aishe work krta hai jab return nahi lagate function me
}
function checkData1(data){
    console.log(data);
    console.log("hii...");
    return "my name..."
}
console.log(newGetData1(checkData1));  // hello... undefined  i m shanta... hii

// output me jo undefined aa raha hai vo newGetData ko call kr rahe us function ka udefined hai, na ki setTimeout() function ka, 
// setTimeout apne andar ke return keyword ko ignore kr deta hai krta
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function getData() {
  setTimeout(() => {
    return "Shanta";
  }, 1000);
}

console.log(getData()); // undefined

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function newGetData1(callback){
    setTimeout(() => {
        callback(' i m shanta...');
    }, 0)
    console.log("hello...");
}
function checkData1(data){
    console.log(data);
    console.log("hii...");
    return "my name"
}
newGetData1(checkData1); //hello... i m shanta... hii...

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function newGetData(callback){
    setTimeout(() => {
         return callback(' i m shanta')  // seTimeout ish return ki value ko ignore kr deta hai isliye yaha return lagane ka koi fayeda nahi
        console.log("hello")
    }, 0)
}
function checkData(data){
    console.log(data);
    console.log("hii");
    return "my name"
}
newGetData(checkData); //hello... i m shanta... hii...

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function newGetData(callback){
    setTimeout(() => {
        const result = callback(' i m shanta....')   //setTimeout k andar checkData('i m shanta') value return kr raha hai ushe print krne k liye ishe variable me stor krna hoga
        console.log(result);                        // console.log(checkData('i m shanta'));
    }, 0)
    console.log("hello...");
}
function checkData(data){
    console.log(data);
    console.log("hii...");
    return "my name..."
}
console.log(newGetData(checkData)); //hello... undefined  i m shanta... hii... my name...

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function newGetData(callback){
        setTimeout(() => {
            const result = callback(' i m shanta....')
            console.log(result);
           console.log("hello...");
        }, 0)
    }
    function checkData(data){
        console.log(data);
        console.log("hii...");
        return "my name..."
    }
    console.log(newGetData(checkData)); // undefined hello... i m shanta... hii... my name...

//////////////////////////////////////////////////////////////////////////////////////////////////





