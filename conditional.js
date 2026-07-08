[] == 0  //true
// [] -> ""
// "" -> 0
// 0 == 0
"" == 0 //true
//0==0
false == "0" // true
// false -> 0
// "0" -> 0
[] == "" //true
//"" == ""
[1] == 1 //true
// [1] -> "1"
// "1" -> 1
// 1 == 1
[1,2] == "1,2" //true
//[1,2].toString()  => "1,2" == "1,2"

null == 0 //false

null == undefined // true

undefined == 0  // false

NaN == NaN  //false
NaN === NaN //false

console.log([] == ![]); //true

![] // false

// [] -> ""
// false -> 0
// "" -> 0

console.log([1] == true); //true

// [1] -> "1"
// true -> 1

console.log([] + []);
console.log([] + {});
console.log({} + []);

""
"[object Object]"
"[object Object]"