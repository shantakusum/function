Normal Code
↓
nextTick (2)
↓
Promise (3)
↓
setTimeout (5)
↓
setImmediate (4)

console.log("1");

Promise.resolve().then(() => {
  console.log("2");

  process.nextTick(() => {
    console.log("3");
  });

  Promise.resolve().then(() => {
    console.log("4");
  });
});

process.nextTick(() => {
  console.log("5");
});

console.log("6");
//1 6 5 2 4 3
// Is waqt hum Promise callback ke execution context me hain. (2 k baad 4 aayega)

// Node.js current microtask processing ko complete karta hai.

// Isliye Promise queue me jo 4 hai, wo pehle execute ho jata hai.

//headerpool (I/O) {}scop me setimmedeate pehle excecute hoa hai setTimeoout baad me

console.log("A");

Promise.resolve().then(() => {
  console.log("B");

  process.nextTick(() => {
    console.log("C");
  });

  Promise.resolve().then(() => {
    console.log("D");
  });
});

console.log("E"); //A E B D C

console.log("1");

Promise.resolve().then(() => {
  console.log("2");                       //queue [2, 4]
});

process.nextTick(() => {
  console.log("3");

  Promise.resolve().then(() => {
    console.log("4");
  });
});

console.log("5");  // 1 5 3 2 4

// Promise callback ke andar
// nextTick aur Promise dono schedule hon
// to current Promise queue pehle finish ho sakti hai.

console.log("Start");

Promise.resolve().then(() => {
  console.log("P1");

  process.nextTick(() => {
    console.log("N1");
  });

  Promise.resolve().then(() => {
    console.log("P2");
  });
});

console.log("End"); // start end p1 p2 n1

console.log("1");

process.nextTick(() => {
  console.log("2");

  Promise.resolve().then(() => {
    console.log("3");
  });
});

Promise.resolve().then(() => {
  console.log("4");
});

console.log("5");  // 1 5 2 4 3

console.log("1");

Promise.resolve().then(() => {
  console.log("2");

  process.nextTick(() => {
    console.log("3");
  });
});

Promise.resolve().then(() => {
  console.log("4");
});

console.log("5"); // 1 5 2 4 3

console.log("1");

process.nextTick(() => {
  console.log("2");

  process.nextTick(() => {
    console.log("3");
  });

  Promise.resolve().then(() => {
    console.log("4");
  });
});

Promise.resolve().then(() => {
  console.log("5");
});

console.log("6");// 1 nextqueue 2 promise queue 5, 6

//1,6 , 2, 3 , 5 ,4