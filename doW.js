// let i = 1;

// do {
//     console.log(i);
//     i++;
// } while (i <= 5);


// let j = 5;

// do{
//     console.log(j);
//     j--;
// } while (j >= 1);


// let k = 1;

// do{
//     console.log("3 x " + k + " = " + (3 * k));
//     k++;
// }while (k <=10);


//  let c = 1;

//  do{
//      console.log("5 x " + c + " = " + (5 * c));
//     c++;
//  }while (c <=10);

// let a =1;

// do{
//     console.log("Hello");
//     a++;
// }while(a <= 8);

// let arr1 = [1, 2, 3];
// let arr2 = [...arr1];
// console.log(arr2); 

// let input = document.getElementById("username");
// let button = document.getElementById("btn");

// button.addEventListener("click", () => {
//   console.log(input.value);
// });

// let arr1 = [1, 2, 3];
// let arr2 = [...arr1];

// console.log(arr2); 
// function sum(a,b,c){
//   return a+b+c;
// }

// let nums = [1,2,3];

// sum(...nums);

let items = document.querySelectorAll(".item");

items.forEach(item => {
  console.log(item.innerText);
});