const user1 = {
    name: "shanta",
    age: 25
}

const user2 = {
    name: "soni",
    age: 29
}

function showDetails(standared){

    console.log(`my name is ${this.name} my age is ${this.age} and i am in ${standared}th`);

}
showDetails.call(user1, 12); //my name is shanta my age is 25 and i am in 12th
showDetails.call(user2, 8);  //my name is soni my age is 29 and i am in 8th

//...................borrowing method..................................

const person = {
    name: "shanta",
    showData(message){
        console.log(this.name, `${message}`);
    }
}
const person1 =  {
    name: "soni"
}
//showData.call(person1) yaha ashe nahi hoga hume function ko borrow lena padega person se

person.showData.call(person1, "hello"); // soni hello

//..................................................................


const person2 = {
    name: "shanta",
    showData(){
        console.log(this.name);
    }
}
const person3 =  {
    name: "soni"
}
//showData.call(person1) yaha ashe nahi hoga hume function ko borrow lena padega person se

person2.showData.call(person3);  // soni