// Shallow Copy
// -------------
// Outer object = New
// Inner object = Same
//const user2 = { ...user1 };


// Deep Copy
// ----------
// Outer object = New
// Inner object = New
//const copy = structuredClone(obj);

//deep copy me inner object bhi copy ho jata hai 
const user1 = {
  name: "Ram",
  address: {
    city: "Delhi"
  }
};
const user2 = structuredClone(user1);
user2.address.city = "Mumbai";

console.log(user1.address.city); //delhi
console.log(user2.address.city);   //Mumbai 

//shallow copy me inner object copy nahi hota sirf ushka reference copy hota hai

const user3 = {...user1};
user3.name = "soni"
user3.address.city = "allahabad";
console.log(user3);
console.log(user3.address.city); //allahabad
console.log(user1.address.city); //allahabad
console.log(user3.name)  //soni
console.log(user1.name)  //Ram
