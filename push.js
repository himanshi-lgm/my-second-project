// push method//
// let fruits = ["apple", "banana"];
// fruits.push("mango");

// console.log(fruits);

// let numbers = [1, 2];
// numbers.push(3, 4, 5);

// console.log(numbers);

// let arr = [];
// arr.push("hello");

// console.log(arr);

// let nums = [10, 20];
// arr.push(30);

// console.log(arr);

// let names = ["Ram", "Shyam"];
// names.push("Mohan");

// console.log(names);

//pop//
// let fruits = ["apple", "banana", "mango"];
// fruits.pop();

// console.log(fruits);

// let numbers = [10, 20, 30];
// let removed = numbers.pop();

// console.log(removed);
// console.log(numbers);

// let arr = [];
// let value = arr.pop();

// console.log(value);

// let veg = ["carrort", "poptato", "muhroom"];
// veg.pop();
// console.log(veg);

// let empty = [];
// console.log(empty.pop());

// Example 1
let a1 = [1, 2];
a1.push(3);
console.log(a1);  // [1, 2, 3]

// Example 2
let a2 = ["apple"];
a2.push("banana");
console.log(a2);

// Example 3
let a3 = [10, 20];
a3.push(30, 40);
console.log(a3);

// Example 4
let a4 = [];
a4.push("JS");
console.log(a4);

// Example 5
let a5 = [5];
a5.push(6);
console.log(a5);



// Example 1
let b1 = [1, 2, 3];
b1.pop();
console.log(b1);

// Example 2
let b2 = ["a", "b"];
b2.pop();
console.log(b2);

// Example 3
let b3 = [10];
b3.pop();
console.log(b3);

// Example 4
let b4 = [4, 5, 6];
let removed = b4.pop();
console.log(removed);

// Example 5
let b5 = ["JS", "HTML"];
b5.pop();
console.log(b5);


// Example 1
let c1 = [2, 3];
c1.unshift(1);
console.log(c1);

// Example 2
let c2 = ["b", "c"];
c2.unshift("a");
console.log(c2);

// Example 3
let c3 = [20];
c3.unshift(10);
console.log(c3);

// Example 4
let c4 = [];
c4.unshift("Start");
console.log(c4);

// Example 5
let c5 = [5, 6];
c5.unshift(3, 4);
console.log(c5);


// Example 1
let d1 = [1, 2, 3];
d1.shift();
console.log(d1);

// Example 2
let d2 = ["a", "b"];
d2.shift();
console.log(d2);

// Example 3
let d3 = [10];
d3.shift();
console.log(d3);

// Example 4
let d4 = [4, 5, 6];
let first = d4.shift();
console.log(first);

// Example 5
let d5 = ["JS", "CSS"];
d5.shift();
console.log(d5);


// Example 1
let e1 = [1, 2, 3, 4];
console.log(e1.slice(1, 3));

// Example 2
let e2 = ["a", "b", "c"];
console.log(e2.slice(0, 2));

// Example 3
let e3 = [10, 20, 30];
console.log(e3.slice(1));

// Example 4
let e4 = [5, 6, 7, 8];
console.log(e4.slice(-2));

// Example 5
let e5 = [1, 2, 3];
console.log(e5.slice());



// Example 1
let f1 = [1, 2, 3];
f1.splice(1, 1);
console.log(f1);

// Example 2
let f2 = ["a", "b", "c"];
f2.splice(1, 0, "x");
console.log(f2);

// Example 3
let f3 = [10, 20, 30];
f3.splice(2, 1, 40);
console.log(f3);

// Example 4
let f4 = [1, 2, 3, 4];
f4.splice(0, 2);
console.log(f4);

// Example 5
let f5 = [5, 6];
f5.splice(1, 0, 7, 8);
console.log(f5);



// Example 1
let g1 = [1, 2, 3];
console.log(g1.toString());

// Example 2
let g2 = ["a", "b", "c"];
console.log(g2.toString());

// Example 3
let g3 = [10];
console.log(g3.toString());

// Example 4
let g4 = [];
console.log(g4.toString());

// Example 5
let g5 = ["JS", "HTML"];
console.log(g5.toString());


// Example 1
let h1 = [1, 2];
console.log(h1.concat([3, 4]));

// Example 2
let h2 = ["a"];
console.log(h2.concat(["b", "c"]));

// Example 3
let h3 = [10];
console.log(h3.concat([20, 30]));

// Example 4
let h4 = [1, 2];
let h5 = [3, 4];
console.log(h4.concat(h5));

// Example 5
let h6 = ["JS"];
console.log(h6.concat(["HTML"], ["CSS"]));
 //slice//
let arr = [10, 20, 30, 40];
let result = arr.slice(1, 3);

console.log(result);
