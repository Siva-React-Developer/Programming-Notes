// //Array             => arrayname = [element1, element2, element3, ...]  //array declaration using []
//                 //  => arrayname = new Array(element1, element2, element3, ...)  //array declaration using new keyword

// let fruits = ["Mango", "Banana", "Apple", "Coconut"];           //array declaration using []
// let sports = new Array("Kabaddi","Cricket", "Football", "Handball");        //array declaration using new keyword
// let numbers = [10, 20, 30, 40, 50];             //array declaration using []

// console.log(fruits[3]);
// console.log(sports[0]);         //find element in array by index
// console.log(numbers[2]);

// console.log(fruits.length);
// console.log(sports.length);     //length of array
// console.log(numbers.length);

// console.log(fruits);
// console.log(sports);        //all elements in array
// console.log(numbers);

// fruits.push("Grapes");
// console.log(fruits);        //add element at the end of array

// fruits.pop();   //remove element at the end of array
// console.log(fruits);

// fruits.shift();   //remove element at the start of array
// console.log(fruits);

// fruits.unshift("Grapes");   //add element at the start of array
// console.log(fruits);

// console.log(fruits.indexOf("Apple"));   //find index of element in array

// let includes = fruits.includes("Banana");   //check if element is present in array
// console.log(includes);

// let nums = [10, 20, 30, 40, 50, 60 , 70, 80, 90, 100];
// console.log(nums.slice(1, 4));   //slice array from index 1 to 3 (4 is excluded)
// console.log(nums.splice(1, 2));   //remove 2 elements from index 1  

// //map and filter methods
// // Array.map(fumction(eleement){
// //     //return new value based on the element
// // })
// let newArray = nums.map(function(element){      //map method creates a new array with the results of calling a provided function on every element in the calling array
//     return element * 2;     //return new value based on the element
// });
// console.log(newArray);

// let newArray1 = nums.filter(function(element){      //filter method creates a new array with all elements that pass the test implemented by the provided function
//     return element > 50;
// });
// console.log(newArray1);

// let output = nums.map((num) => num * 2);        //arrow function
// console.log(output);


// //arrays: let arrayName = [value1, value2, value3];
// let fruits=["Apple", "Banana", "Mango"];
// console.log(fruits); 

// let courses=["HTML", "CSS", "JavaScript"];
// console.log(courses[0]);
// console.log(courses[1]);
// console.log(courses[2]);
// console.log(courses.length);

// courses.push("React Native");
// console.log(courses);

// courses.pop();
// console.log(courses);

// //unshift("React") //adds in beginning
// //shift() //removes from beginning
// courses.unshift("React");
// console.log(courses);

// courses.shift();
// console.log(courses);

// //indexOf("CSS") //returns index of the element
// console.log(courses.indexOf("CSS"));

// //includes("CSS") //checks if the element is present in the array or not
// console.log(courses.includes("CSS"));

// //slice(startIndex, endIndex) //returns a new array from startIndex to endIndex-1
// let numbers=[10, 20, 30, 40, 50];
// console.log(numbers.slice(1,4));

// //splice(startIndex, deleteCount, item1, item2, ...) //removes elements from startIndex and adds new elements
// numbers.splice(1, 1, 25, 35);
// console.log(numbers);

// //map and filter methods

// //map syntax: 
// // array.map(function(element){
// //    return new value
// //})

// numbers.map(function(element){
//     console.log(element * 2);
// });

// let result1=numbers.map(num => num * 2);
// console.log(result1);

// let upperfruits=fruits.map(fruit => fruit.toUpperCase());
// console.log(upperfruits);

// //filter syntax:
// // array.filter(function(element){
// //    return condition
// //})

// let evenNumbers=numbers.filter(function(num){
//     return num % 2 === 0;
// });
// console.log(evenNumbers);

// let oddNumbers=numbers.filter(num => num % 2 !== 0);
// console.log(oddNumbers);

// let filtered=fruits.filter(fruit => fruit.startsWith("A"));
// console.log(filtered);

// //sorting arrays in ascending order and descending order
// numbers.sort();
// console.log(numbers);
// numbers.sort((a, b) => b - a);
// console.log(numbers);

// fruits.sort();
// console.log(fruits);

// fruits.sort((a, b) => b.localeCompare(a));
// console.log(fruits);




//Functions : block of code which can be reused multiple times
//functions
//camelCase
//no parameters
function welcome(){
    console.log("Good Morning");
}
welcome();

//with one parameter
function greet(name){
    console.log("Good Morning " + name);
}
greet("John");

//with two parameters
function add(a, b){
    console.log(a + b);
}
add(5, 10);

function subtract(a, b){
    return a - b;
}
let result = subtract(10, 5);   
console.log(result);

//expressions functions
let a=function multiply(a, b){
    return a * b;
}
console.log(a(5, 10));

const divide = function(a, b){
    return a / b;
}
console.log(divide(10, 5));

//arrow functions very important to use in react and react native
const hi = () => {
    console.log("Hi");
}
hi();