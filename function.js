//function declaration
function greet(name){
    console.log("Hello, " + name + "!");
}
greet("mohit");
greet("rohit");

console.log("-------------------");

function convertToFahrenheit(celsius){
    let farhrenheit = (celsius * 9) / 5 + 32;
    return farhrenheit;
}

let tempInF = convertToFahrenheit(25);
console.log("Temperature in Fahrenheit: " + tempInF);

console.log("-------------------");

console.log("Temperature in Celsius: 30",20,90);
function convertToFahrenheit(celsius){
    let farhrenheit = (celsius * 9) / 5 + 32;
    return farhrenheit;
}

let temppInF1 = convertToFahrenheit(30);
let temppInF2 = convertToFahrenheit(20);
let temppInF3= convertToFahrenheit(90);

// console.log(temppInF);

console.log(`Temperature in Fahrenheit: ${temppInF1}, ${temppInF2}, ${temppInF3}`);

console.log("-------------------");

//function expression

const sayHi = function(){
    console.log("Hi there!");
}
sayHi();

const add = function(a ,b ,c){
    let x =a+b+c;
    return x;
};
console.log(add(5, 10, 15));

console.log("-------------------");

//arrow function
const multiply = (a, b ,c ,d) => {
    let x=a*b+c;
    return x;
};

let result = multiply(2, 3, 4, 5);
console.log("resresult: " + result);