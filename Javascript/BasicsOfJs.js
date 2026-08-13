// console.log("Hii siva")
// var a=2
// var a=10
// let b="siva"
// b="darling"
// const c='a'
// console.log(a);
// console.log(b);
// console.log(c);

// let a=10
// let b=20
// let c=30
// let d="30"
// console.log(a+b);
// console.log(c-b);
// console.log(a*b);
// console.log(c/b);
// console.log(a+b+c+d);
// console.log(d+(b+c+a));
// console.log(a+b+c+Number(d));            //Convert string into number
// console.log(a++ + b++);
// console.log(a+b);
// console.log(c-b);
// console.log(a++ - b++);
// console.log(a+c+d+b);
// let i="7fy"
// let n="6"
// console.log(i*n);

// console.log(Number(""));                    //Type casting
// console.log(Number(" "));                   // String to Number
// console.log(Number("33.56"));
// console.log(Number(Math.PI));

// console.log(String(69));                   //Type casting
// console.log(String(10+56));                // Number to String

// let x="10"                                 //variable to number
// let y=+x
// console.log(y);

// let n="siva"
// let m=+n
// console.log(m);

// let a="10"
// let b=10
// console.log(a==b);                       //Double equals
// console.log(a!=b);
// console.log(a===b);                      //Triple equals
// console.log(a!==b);
// console.log(typeof(56));                 //Type operator
// console.log(typeof("String"));
// console.log(typeof(false));

// let n=34                    //Exponenet operator
// console.log(n**2);

// console.log("GEC(global execution context)");
// console.log(n);
// var n                                                   //GEC(global execution context)
// console.log(n);
// n=56
// console.log(n);

// let data="Stringing"
// let data1=" STRINGING "
// console.log(data);                                   //Strings
// console.log(data.length);
// console.log(data[4]);
// console.log(data.charAt(5));                         //String methods
// console.log(data.indexOf('i'));
// console.log(data.indexOf('i',2));
// console.log(data.lastIndexOf('i'));
// console.log(data.substring(1,6));
// console.log(data.slice(5,8));
// console.log(data.slice(-6));
// console.log(data.split(","));
// console.log(data.replace('i','n'));
// console.log(data.replaceAll('ging','g'));
// console.log(data.startsWith(" "));
// console.log(data.endsWith(" "));
// console.log(data.toUpperCase());
// console.log(data1.toLowerCase());
// console.log(data1.trim());
// console.log(data.padStart(3, "0"));
// console.log(data.padEnd(3, "0"));

// let data="Stringing"
// let log=false
// let index
// for ( index = 0; index < data.length; index++) {
//     const element = data[index];
//     // console.log(element);
//     if (data[index]=='g') {
//         log=true
//         break;
//     }
// }
// if (log==true) {
//     console.log("yes",data[index],"is available");
// } else {
//     console.log("not there");
// }

//to reverse a string using many methods

//split("").reverse().join("")
// let str="hello"
// let op=str.split("").reverse().join("")
// console.log(op);

//Array.from(i/p),reverse(),join("")
// function reverse(str1){
//     let output=Array.from(str1).reverse().join("")
//     console.log(output);
// }
// reverse("mobile")

// // using reccursion
// function rev(data){
//     if(data===""){
//         return "";
//     }
//     else{
//         // console.log(data.substr(1));

//         return rev(data.substr(1)) + data.charAt(0)
//     }
// }
// console.log(rev("ram"));

// let arr=[27,95,200,"jeeva"]
// let arr1=[9,774,9847]                       //Arrays & Methods
// let arr2=[90,474,1845]
// console.log(arr);
// console.log(arr[1]);
// arr.pop()
// console.log(arr);                        //pop method

// arr.push("siva")
// console.log(arr);                        //push method

// arr.shift()
// console.log(arr);                        //shift method

// arr.unshift("start")
// console.log(arr);                        //unshift method

// console.log(arr.includes("jeeva"));      //includes method

// console.log(arr.indexOf(200));           //indexof method

// let d=arr.concat(arr1,arr2)
// console.log(d);                          //concat method

// let c=arr1.splice(1,2,89)                //splice method
// console.log(arr1);
// console.log(c);

// let b=arr2.slice(1,2)                    //slice method
// console.log(arr2);
// console.log(b);

// let data={
//     empname:"siva",
//     empid:23,                            //Objects
//     empnumber:7780162209,
//     skills:["html","css","java script","react js"],
//     branches:{branch1:"btm stage",branch2:"marthalli"}
// }
// console.log(data.empname);
// console.log(data.skills);
// console.log(data.skills[3]);
// console.log(data.branches);
// console.log(data.branches.branch1);

// data.empsalary=26000;  //adding a new key
// console.log(data);
// data.empid=65;         //Re-intialization
// console.log(data);

// let car1={name:"BMW",price:6845000}             //Object Methods
// let a=Object.keys(car1)                         //1.Object keys
// let b=Object.values(car1)                       //2.Object values
// let c=Object.entries(car1)                      //3.Object entries
// console.log(a);
// console.log(b);
// console.log(c);

// console.log(Math.random()*500);
// console.log(Math.trunc(25.849644));
// console.log(Math.round(-1.6));
// console.log(Math.ceil(10.1));
// console.log(Math.floor(10.1));
// console.log(Math.abs(-154.554144));             //Math Objects
// console.log(Math.sqrt(144));
// console.log(Math.cbrt(144));
// console.log(Math.pow(2,5));
// console.log(Math.max(1,2,3,4));
// console.log(Math.min(1,2,3,4));
// console.log(Math.cos(0));
// console.log(Math.sin(0));
// console.log(Math.tan(0));
// console.log(Math.log(10));

// let otp= Math.random()*1000000
// console.log(Math.trunc(otp));

// let a=[10,25,30]                     //Array methods
// let res=a.map((x)=>{
//     return x**2                      //map method
// })
// console.log(res);

// let op=a.filter((x)=>{
//     return x%2==0
// })                                   //filter method
// console.log(op);

// let red=a.reduce((sum=0,x)=>{
//     return sum=sum+x
// })                                   //reduce method
// console.log(red);

// let value=[10,20,30,40,50,60]
// let ops=value.forEach((x)=>{            //foreach method
//     console.log(x+1);
// })
// console.log(ops);

// let fruit="hi"
// switch (fruit) {
//     case "mango":
//     case "watermelon":
//     case "muskmelon":
//         console.log("summer season fruits");  //switch statements
//         break;
//     case "apple":
//     case "papaya":
//         console.log("for health");
//         break;
//     default:
//         console.log("error");
// }

// function op(str){
//     return function inpt(){
//         return str++
//     }
// }                                    //Closure
// let mp=op(5)
// console.log(mp());
// console.log(mp());
// console.log(mp());

// let add=(a,b)=>a+b                      //Arrow functions
// console.log(add(2,5));                  //using without {}
// let sub=(p,q)=>{
//     console.log(p+q);                   ////using with {}
//     console.log(p*q);
// }
// sub(6,5)

// let arr=(...x)=>{                          //Rest operator
//     console.log(x);
// }
// arr(12,23)
// let a=[10,20,30],b=[60,80]                  //Spread operator
// console.log(...a,...b);

// let num = 61;
// let result = num > 40 ? "true" : "false";    //Ternary operator
// console.log(result);
// let result1 =
//   num <= 25
//     ? "just pass"
//     : num > 25 && num <= 55
//     ? "good"
//     : num > 55 && num <= 60
//     ? "excellent"
//     : "marks count is wrong";
// console.log(result1);

// console.log("start");
// console.log(host());
// function host(){
//     console.log("step 1");                  //function hosting
// }
// console.log("step 2");
// console.log("end");

// let a=function(){
//     console.log("hii");                      //function expression
//     console.log(a);
// }
// console.log(a(10));

// function processUser(callback) {
//   callback("Siva");
// }                                                  //Callback functions
// function greet(name) {
//   console.log("Hello " + name);
// }
// processUser(greet);

// function process(callback) {
//   callback("Siva");
// }                                                  //Arrow Callback functions
// process((name)=>{
//   console.log("Hello " + name);
// });

// function calculate(a, b, operation) {
//     return operation(a, b)
// }

// function add(a, b) {
//     return a + b;
// }                                                  //Different Callbacks

// function multiply(a, b) {
//     return a * b;
// }
// console.log(calculate(5, 3, add));
// console.log(calculate(5, 3, multiply));

// function employee(id,name){
//     this.id=id
//     this.name=name
// }
// let e1=new employee(1,'siva')                  //Constructor function
// let e2=new employee(2,'Ram')
// console.log(e1);
// console.log(e1.name);

// let date=new Date()
// console.log(date.getFullYear());
// console.log(date.getMonth());                 //Date functions
// console.log(date.getDate());
// console.log(date.getDay());
// console.log(date.getHours());
// console.log(date.getMinutes());
// console.log(date.getSeconds());

// // let y=10
// try{
//     let x=y;
//     console.log(x);                   //Basic try and catch
// }
// catch(err){
//     // throw new Error("is not defined")
//     console.log("Error occured: ",err.message);
// }

// try {
//   console.log(a);                   //we can use catch without err. ES6 feature.
// } catch {
//   console.log("Error occurred");
// }

// let age=17
// try {
//   // risky code
//   console.log("Start");
//   if (age < 18){
//     // handle custom error
//     throw new Error("Not eligible");
//   }
//   else{
//     console.log("Eligible");                 //try...catch with finally
//   }
// } catch (err) {
//   // handle error
//   console.log("Error occured: ",err.message);

// } finally {
//   // always runs
//   console.log("End");
// }

// try {
//   console.log("A");
//   throw new Error("Error");
//   console.log("B");
// } catch {
//   console.log("C");
// } finally {
//   console.log("D");
// }

// //sync
// console.log("Start");
// console.log("Learning...");                 //Synchronous
// console.log("End");

// //synchronous function
// function add(a, b) {
//     return a + b;                           //Synchronous functions
// }
// console.log(add(5, 10)); // Output: 15

// //asynchronous function
// console.log("Task 1");                       //Asynchronous functions
// setTimeout(() => {
//     console.log("Task 2: data is loading...");
// }, 4000)
// setTimeout(() => {
//     console.log("Task 3: data is loaded");
// }, 6000)
// setTimeout(() => {
//     console.log("Task 4: data is processed");
// }, 8000)
// console.log("Task 5: data is displayed");


// let myPromise = new Promise((resolve, reject) => {
//   let success = false;

//   if (success) {
//     resolve("Task completed");
//   } else {
//     reject("Task failed");
//   }                                                  // New promise to reolve the call heck problem
// });
// myPromise
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   });


// async function getData() {
//   try {
//     let res = await fetch("https://jsonplaceholder.typicode.com/users");
//     let data = await res.json();
//     // console.log(data);
//     return data;
//   } catch (error) {
//     console.log("Data fetching failed..!");              //fetching the data using api
//   }
// }
// getData()
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });
