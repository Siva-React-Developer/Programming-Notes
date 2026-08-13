// let str = "    Accen ture    ";
// console.log(`hii i am working in ${str}`);

// let op=(str.match(/[aeiou]/gi) || []).length
// console.log(op);

// Remove duplicates and max value

// let num= [1,1,1,2,2,5,6,4,4,5]
// let uni=[...new Set(num)]
// console.log(uni);
// console.log(Math.max(...uni));

// let str8="siva 7 7 8 0"
// let op=str8.match(/\d+/g)
// console.log(op);

// console.log(typeof("5"*"2"));
// console.log(undefined+5);
// console.log("abc"*5);

// Number("123")   // 123
// Number("abc")   // NaN
// Number(true)    // 1
// Number(false)   // 0
// Number(null)    // 0
// Number(undefined)  // NaN

// parseInt("123abc") // 123
// parseInt("abc")    // NaN
// parseFloat("12.34") // 12.34

// String(123)   // "123"
// String(true)  // "true"
// String(null)  // "null"

// (123).toString()   // "123"
// true.toString()    // "true"
// null.toString()    // ❌ error
// undefined.toString() // ❌ error

// Boolean(1)        // true
// Boolean(0)        // false
// Boolean("")       // false
// Boolean("hello")  // true
// Boolean(null)     // false
// Boolean(undefined)// false
// Boolean(NaN)      // false

// console.log([] == false); // true
// console.log("" == 0); // true
// console.log(null == undefined);  // true
// console.log(null === undefined); // false

// let n=0
// let result = n>0 ? "positive":
//                 n<0 ? "negative":
//                 "zero"
// console.log(result);

// let fruit="hi"
// switch (fruit) {
//     case "mango":
//     case "watermelon":
//     case "muskmelon":
//         console.log("summer season fruits");
//         break;
//     case "apple":
//     case "papaya":
//         console.log("for health");
//         break;
//     default:
//         console.log("error");
// }

// let user = {
//   name: "Siva",
//   greet() {
//     console.log("Hi " + this.name);
//   }
// };

// user.greet()

// function multiply(x){
//     return function(y){
//         return x*y
//     }
// }

// let double=multiply(2)
// console.log(double(8));

// let demo= function(v){
//     return v
// }
// console.log(demo(5));



// console.log(Math.floor(5/2));
// console.log(typeof(NaN));

// const example = ({ a, b, c }) => {
//  console.log(a, b, c);
// };
// example(2);

// var a = Math.max();
// var b = Math.min();
// console.log(a);
// console.log(b);

// console.log("a"-"b");

// function test(...args) {
//  console.log(args);
// }
// test(12);

// group of anagrams
// const list=["listen", "silent", "enlist", "hello", "olleh"]
// function groupAnagrams(list){
//     const obj={}
//     for(let word of list){
//         const sortword=word.split("").sort().join("")
//         if(!obj[sortword]){
//             obj[sortword]=[]
//         }
//         obj[sortword].push(word)
//     }
//     return Object.values(obj)
// }
// console.log(groupAnagrams(list));


// Reduse & transofrm
// const students = [
//   { name: "A", marks: 40 },
//   { name: "B", marks: 80 },
//   { name: "C", marks: 60 }
// ];
// const getdata=students.reduce((acc,value)=>{
//     if(value.marks>50){
//         acc.push(value.name)
//     }
//     return acc
// },[])
// console.log(getdata);


// find duplicates
// function duplicates(arr){
//     const seen= new Set()
//     const duplicates= new Set()
//     for(let num of arr){
//         if(seen.has(num)){
//             duplicates.add(num)
//         }
//         seen.add(num)
//     }
//     return [...duplicates]
// }
// console.log(duplicates([1,1,1,2,2,3,3,4,5]));



//flatten array
// const arr = [1, [2, 3], [4, [5]]];
// const result=arr.flat(Infinity)
// console.log(result);

// const str="i love you"
// const rev=str.split(" ").reverse().join(" ")
// console.log(rev);












