 // object literal
 let person ={
    name: "alice",
    age : 25,
    city: "new york"
};

console.log(person);

console.log("-------------------");

//object contructor
let person1= new Object();
person1.name =" bob";
person1.age = 30;

console.log(person1);

console.log("-------------------");

//constructor function
function Personn(name, age, city) {
    this.name = name;       
    this.age = age;
    this.city = city;
}   
let person3 = new Personn("bob", 35, "new york");
console.log(person3);

console.log("-------------------");


//object.keys

let perrson = { name: "alice", age: 25 };
console.log(Object.keys(perrson));

let student = { name: "alice", age: 25 , major: "computer science" };
console.log(Object.keys(student));

console.log("-------------------");

//object.values
let people ={ name: "alice" , age : 35};
console.log(Object.values(people));

let student2 = { name: "bob", age: 30, major: "mathematics" };
console.log(Object.values(student2));

console.log("-------------------");

//object.entries
let person4 = { name: "alice", age: 25 };
console.log(Object.entries(person4));

let student3 = { name: "charlie", age: 28, major: "physics" };
console.log(Object.entries(student3));

console.log("-------------------");

//object properteis
let object = { name: "alice", age: 25 };
console.log("name"in object);
console.log("city"in object);

console.log("-------------------");

//hasownProperty(prop)
let obj= { name: "bob", age: 30};
console.log(obj.hasOwnProperty("name"));
console.log(obj.hasOwnProperty("city"));

console.log("-------------------");

//cloning object
//object.assign()
let original = { a: 1, b: 2 };
let clone = Object.assign({}, original);
console.log(clone);

let original2 = { x :10, y: 20};
let clone2 = Object.assign({}, original2);
console.log(clone2);

console.log("-------------------");

//structured clone
let original3 = { p :5 , q: 10};
let clone3 = structuredClone(original3);
console.log(clone3);

console.log("-------------------");

let original4 = { m: 15, n: 25 };
let clone4 = structuredClone(original4);
console.log(clone4);

console.log("-------------------");

//comparing objects

//1. object.is(value1,value2)
console.log(Object.is(5, 5));
console.log(Object.is(5, '5'));        
console.log(Object.is(NaN, NaN)); 
console.log(Object.is(0, -0)); 

console.log("-------------------");

//2.comparing with json.stringify()
let obj1 = { name: "alice", age: 25 };
let obj2 = { name: "alice", age: 25 };  
console.log(JSON.stringify(obj1) === JSON.stringify(obj2));

console.log("-------------------");

let obj3 = { name: "alice", age: 25 };
let obj4 = { name: "alice", age: 29 };  
console.log(JSON.stringify(obj3) === JSON.stringify(obj4));

console.log("-------------------");
