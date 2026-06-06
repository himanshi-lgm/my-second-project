//function declaration
// 1
// function hello(name) {
//     console.log("Hello " + name);
// }

// hello("vikas"); 
// 2
// function hello(name) {
//     console.log("Hello " + name);
// }

// hello("himanshi"); 
// 3
// function greet(name) {
//     console.log("Hello " + name);
// }

// greet("Himanshi");
// greet("Rahul");
// 4
// function add(a, b) {
//     return a + b;
// }

// console.log(add(10, 5));
// 5
// function multiply(x,y){
//     return x*y;
// }

// console.log(multiply(4,7));
// 6
// function checkevenodd(num){
//     if(num % 2 ===0){
//         console.log("even");
//     } else {
//         console.log("odd");
//     }
// }
// checkevenodd(10);
// checkevenodd(17);

// // function expretion//

// var squares = function(num){
//     return num * num;
// }
// console.log (squares(5));

/*2
let multiply = function(a, b) {
    return a * b;
};

console.log(multiply(4, 2));
3 
let subtract = function(a, b) {
    return a - b;
};

console.log(subtract(10, 4));
4
let subtracts = function(a, b) {
    return a - b;
};

console.log(subtracts(10, 4));*/

//for each//
// let numbers = [1,2,3,4];

// numbers.forEach(function(num){
//   console.log(num);
// });

// console.log(result);

// let fruits = ["apple","banana","mango"];

// fruits.forEach(function(fruit){
//   console.log(fruit);
// });

// let marks = [50,60,70];

// marks.forEach(function(mark){
//   console.log(mark + 5);
// });
//map//

let num = [1,2,3];

let result = num.map(function(num){
  return num * 2;
});

console.log(result);

let prices = [100,200,300];

let gst = prices.map(function(price){
  return price + 18;
});

console.log(gst);

let nums = [5,10,15];

let square = nums.map(function(n){
  return n * n;
});

console.log(square);

//reduce//

// let num = [1,2,3,4];

// let sum = num.reduce(function(total,num){
//   return total + num;
// },0);

// console.log(sum);

//  let nums = [5,10,15];

// let total = nums.reduce(function(a,b){
//   return a + b;
// });

// console.log(total);

// let number = [2,3,4];

// let multiply = number.reduce(function(a,b){
//   return a * b;
// });

// console.log(multiply);

