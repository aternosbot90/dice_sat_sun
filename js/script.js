// var dulha = "lab";
// var a; //declaration
// a = 10;//initialization

// var a = 10;
// a = 30;
// var a = 40; //declaration + initialization
// let c = 10;
// c = 20;

// const b = 20;
// b=30;



// let dulhan = "laby"

// const discount = 20; 

// console.log(dulha,dulhan)

// //initialization and declaration
//  //window mein add hoti hai

//  //SCOPE(Global,block,functional)

//  var a = 12; //global scope 
//  {
//     var b = 22; //global
//  }
//  console.log(b) // var is global

//  console.log(a)
//  {
//     let c = 12; //block scope
//     console.log(c)
//   }


//  function abcd(){
//     if(true){
//         var c = 12; //functional
//     }

// else {



// }

// }

// //reassingment //redeclaration

// var a = 12;
// var a = 30;
// a = 15;

// let d = 12;
// d = 20;



// tdz(temporal dead zone) => utna area jitne mein js ko pata to hai ki variable exist karta hai per vo aapko value nahi de sakta usse hi temporal dead zone kahate hain.


// console.log(a)
// var a = 10;

//Hoisting => ek variable ko jab js mein banate hai to wo variable do hisso me toot jaata hai and uska declare part upar chala jata hai and uska initialization part neeche reh jata hai

// var a; //undefined
// console.log(a)
// a = 10;
 

// console.log(b)
// let b = 10;


// //que 1

//   var mn; 
//   console.log(mn);
//   mn = 10;

// //que 2 

//    var x = 1;
//    {
//     var x = 2;
//    }
//    x = 10

//    console.log(x); 

//    var a = 10;

//    {
//     let a = 20
//     console.log("inside a",a)
//    }

//    console.log("outside a",a)


// let arr = [1,2,3]
//  console.log( arr instanceof Array)
//  console.log( arr instanceof Object)
//  console.log( arr instanceof String)
//  console.log( arr instanceof Number)
//  console.log( arr instanceof Boolean)


// let day = "hell";

// switch (day) {
//   case "hey":
//     console.log("Monday");
//     break;

//   case "hello":
//     console.log("Tuesday");
//     break;

//   case 3:
//     console.log("Wednesday");
//     break;

//   case 4:
//     console.log("Thursday");
//     break;

//   case 5:
//     console.log("Friday");
//     break;

//   default:
//     console.log("Weekend");
// }

// let i = 1;
// do{
//   console.log(i);
//      i++;
// }
//  while(i<=20);


// let age = 18;

// let result = age >= 18 ? "Adult" : "Minor";

// console.log(result);


// let a = true
// let b = false

// console.log(a || b + " okay");

//primitive => aisi sari values jinko copy karne par tumge ek real copy mil jaaye usse primitive data type kahate hai.
// strings ,number ,boolean ,null ,undefined, symbole ,bigInt

//refrence => inko copy karne par real copy nahi milegi but aapko uska refrence milega usse ham refrence data type kahate hai
//objects,array,fucntion
//{}, [], ();

// let a = 12
// let b = a;

// a = a+2;

// console.log(a +" A ki value")
// console.log(b + " B ki value")

// let c = [1,2,3];
// let d = c; // a refrence ha not a copy
//  d.pop()

//  console.log(c + " c ki value");
//  console.log(d + " d ki value");


//  //strings:- ' ' , " ", ` `

//  //boolean:- true or false

//  let f = false;
//  let t = true;

//  console.log(f)

//  //null ka matlab hai apne jaan boojh ke value nahi di usse null kahate ha.

//  let n = null;

//  console.log(n)

//  //undefined ka matlab hai ki apne ek variable banaya aur usey value nahi di to jo value by default mili ha usse ham undefined kahate hai;

//  var v;
//  console.log(v);

//  //Symbol --> unqiue and immutable value [not changeable].

//  let s = Symbol(10);
//  let s1 = Symbol(10);

//  console.log(s === s1);

//  let s2 = Symbol(10);

//  let s3 = Symbol(10);

//  console.log(s2 === s3)

//  // future mein hum koi libraries use karenge ab is case mein un labraries mein kai bar kuch fields hoti hai jinse hum bhi ek similar field bana dete ha aur code change ho jata ha to iss case me ham symbol use karte hai.

//  let num = 9007199254740991n;
 

//  let arr = [1,2,3,4]
//  let obj = {
//     Name: "kunal",
//     age: 20,
//  }

//  function(abc){
//  }


//dynamic typing => js mein static typing nahi hai yaha per hai dynamic typing issme ham apne data ko change kr skate ha.

// let a = 12;
// a = 14;
// a = "kunal";
// a = true;
// a = null;
// a = undefined;
// a = Symbol(10);
// a = 10n;
// a = {name:"kunal",age:20};
// a = [1,2,3,4];
// a = function(){}

// console.log(a);

//type corcion => concept jisme aapka ek type automatically covert ho jata hai.

//"5" + 1 = "51"    // "5" - 1 = 4.

//equality(==) //strict equality(===)

// let a = "123";
// let b = 123;

// console.log(a == b)
// console.log(a === b)

// let a = 12;
// a += 3; // it means add 3 in the previous value of a
// a -= 11; // it means minus 11 in the previous value of a
// a *= 2; // it means multiply 2 in the previous value of a
// a /= 2; // it means divide 2 witht the value of a
// a %= 2; // it means the reminder will be the value of a

//logical (&& , || , !)

// let a = true;
// let b = false;
//&& (and)
// true && false = false
// false && true = false
// true && true = true

// || (or)
// true || false = true
// false || true = true
// false || false = false

// ! (not)
// !true = false

//unary operator
// + - ! type of -- ++
// let a = 10;
// let b = "String"

// console.log(typeof a);
// console.log(typeof b);

// let a = 12;
// //a++ (post increment) //++a (pre incremnet)
// //a-- (post decrement) //--a (pre decrement)
// console.log(--a);
// console.log(a);

// ternary operator

// let a = 10;
// let b = 30;
// let c = 40;

// if(a>b && a>c){
//     console.log("a is greater");
// }

// else if(c>a && c>b){
//     console.log("c is greater");
// }

// else{
//     console.log("b is greater");
// }

// let result = a > b ? "a is greater" : "b is greater";
// console.log(result);
//  let d = 10;
//  let e = 20;

//  if(d>e){
//     console.log("d is greater")
//  }

//  else{
//     console.log("e is greater")
//  }

//  let a = 10;
//  let b = 20;

//  let result = a > b ? "a is greater" : "b is greater";

//  console.log(result)


// let arr = [1,2,3];

//  let num = {
//     name: "John",
//     age: 30,
//     city: "New York"
//  };


//  console.log(arr instanceof Array);
//  console.log(num instanceof Object);
//  console.log(num instanceof Function);


// #1

// let x = 10;
// let  y = 20;

// if(x>5 && y<25){
//     console.log("A")
// }

// else{
//     console.log("B")
// }
// output A

// #2

// let isAdmin = true;
// let isLoggedIn = false;

// if(isAdmin || isLoggedIn){
//     console.log("access granted")
// }
// else{
//     console.log("access denied")
// }
// //output = access granted

// // #3

// let temp = 35;

// if(!(temp<30)){
//     console.log("hot")
// }
// else{
//     console.log("pleasent")
// }

// // Output = hot

// // #4

// let a = 0;

// if(a){
//     console.log("truthy")
// }
// else{
//     console.log("falsy")
// }

// // output = falsy

// // #5

// let score = 59;


// let grade = score >=90 ? "A" : score >=75 ? "B" : score >=60 ? "C" : "fail";

// console.log(grade);
// //output = 'fail'

// // #6

// let points = 120;

// let status = points >= 100 ? "Gold" : points >= 80 ? "silver" : "Bronze";
// console.log(status);
// //output = Gold

// // #7

// let x = 3;   //y will be = 3
// let y = x++; //x will get update to 4.
// console.log(y,x);

// // #8

// let z = 5;
// let w = ++z;
// console.log(z,w);

// // #9

// let m = 10;
// console.log(m--) // post decrement m = 10;
// console.log(m) // m updated to m = 9;


// // #10
// let n = 5;
// let result = n++ + ++n;
//   //n++ ke time n update ho gaya ha 6 but vo agli bar print hoga and phir ++n me pre increment hoga to vo update 6 ab 7 ho jaega to sum hamhara 5+7 hoga = 12
// console.log(result + " the answer")


// let b = Number(prompt('Enter a number'));

// switch(b) {

//     case 1:
//         console.log("one");
//         break;
//     case 2:
//         console.log("two");
//         break;
//     default:
//         console.log("invalid")
// }

// #11  let count = 5;

//   if(--count === 5){
//     console.log("matched");
//   }

//   else{
//     console.log("not matched");
//   }

//switch case

// let value = "hello";

// switch(value){

//     case "hello":
//         console.log("hi");
//         break;

//     case "bye":
//         console.log("two");
//         break;

//     case "hi":
//         console.log("hiii");
//         break;

//     default:
//         console.log("invalid");
// }


//loops:- to reapeat same thing or an alterantion of it.

// for(let i = 1; i<=10; i++){
//     console.log("adarsh")
// }

// for 
// kaha se jana hai ----> kaha tak jana hai -----> kaise jana hai

//while

// let i = 1;

// while(i<32){
//     console.log(i);
//     i++;
// }

// kaha se jana hai ---> kab rukna hai ----> kaise jaana hai

// do while

// let j = 1;

// do{
//     console.log(j)
//     j++;
// }
// while(j<20)

// for(let i = 1; i<=10; i++){
//     if(i==="5"){
//         continue;
//     }

//     console.log(i)
// }

// for(let i = 1; i<=10; i++){

//     if(i%2===0){
//         continue;
//     }

//     console.log(i);
// }


//#1 print number from 1 to 10 using for loop.
//#2 print number from 10 to 1 using while loop.

// let i = 10;

// while(i>=1){
//     console.log(i);
//     i--;
// }

// for(let i = 30; i<=40; i++){

//     if(i%3===0){
//         console.log(i)
//     } 

// }

// #3 print even number from 1 to 20 using for loop.
// #4 print odd number from 1 to 15 using while loop
// #5 print multiple table of 5.
// #6 find the sum of number from to 1 to 100 using for loop

// let sum = 0;
// for(let i=1; i<101; i++){
//     sum = sum + i;
// }
// console.log(sum);

// let count = 0;
// for(let i = 1; i<101; i++){
//     if(i%2===1){
//         count++;
//         console.log(i);
//     }
//     if(count === 5){
//         break;
//     }
// }

// let n = Number(prompt("Enter a number"));

// for (let i = n; i >= 1; i--) {
//   let row = "";
//   for (let j = 1; j <= i; j++) {
//     row += "* ";
//   }
//   console.log(row);
// }

// let n = 5;

// for (let i = 1; i <= n; i++) {
//   let row = "";

//   // spaces
//   for (let s = 1; s <= n - i; s++) {
//     row += " ";
//   }

//   // stars
//   for (let st = 1; st <= 2 * i - 1; st++) {
//     row += "*";
//   }

//   console.log(row);
// }


// let n = 5;

// // Upper part
// for (let i = 1; i <= n; i++) {
//   let row = "";

//   // spaces
//   for (let s = 1; s <= n - i; s++) {
//     row += " ";
//   }

//   // stars
//   for (let st = 1; st <= 2 * i - 1; st++) {
//     row += "*";
//   }

//   console.log(row);
// }

// // Lower part
// for (let i = n - 1; i >= 1; i--) {
//   let row = "";

//   // spaces
//   for (let s = 1; s <= n - i; s++) {
//     row += " ";
//   }

//   // stars
//   for (let st = 1; st <= 2 * i - 1; st++) {
//     row += "*";
//   }

//   console.log(row);
// }

// find the sum of even number between 1 to 100

// let sum = 0;    

// for(let i = 1; i<101; i++){
//     if(i%2===0){
//         sum = sum + i;
//     }
// }
// console.log(sum)


// #7 print all number between 1 to 50 that are divisible by 3.
// #8 ask the user for a number and print whether each number from 1 to that number is even or odd.

// let val = Number(prompt("give a number"));

// for(let i = 1; i<=val; i++){
//     if(i%2===0){
//         console.log(i + " is even");
//     }
//     else{

//         console.log(i + " is odd");
//     }
// }

// #9 print all number between 1 to 50 that are divisible by 3 and 5

// let count = 0;
// for(let i = 1; i<=50; i++){
// if(i%3===0 && i%5===0){
//   count ++;
//   console.log(i);
// }
// }
// console.log(count)


// let count = 0;

// for(let i = 1; i<=50; i++){
//     if(i%3===0 && i%5===0){
//         console.log(i)
//         count++;
//     }
// }


// #10 stop at the first multiple of 7 number from 1 to 100

// #11 form number 1 to 20 print only non multiple of 3


// for(let i = 1; i<=100; i++){
//     console.log(i);
//     if(i%7===0){
//         break;
//     }
// }

// for(let i = 1; i<=20; i++){
//     if(i%3===0){
//         continue;
//     }
//     console.log(i)
// }

// first 5 odd number print karne hai.

// let count = 0;
// for(let i = 1; i<=100; i++){
//     if(i%2===1){
//         count++;
//         console.log(i);
//     }

//    if(count === 5){
//     break;
//    }
   
// }

// count how many numbers are there in a number.

//    let num = 10;
//    let count = 0;

//    while(num>0){
//     num = Math.floor(num/10)
//     count++;
//    }

//    console.log(count)


// let n = 5;

// for(let i = n; i>=1; i--){
//     let row = ""
//     for(let j = 1; j<=i; j++){
//         row += "* " 
//     }
//     console.log(row)
// }


// function hello(){
//     console.log("hello")
// }

// hello();
// hello();
// hello();
// hello();
// hello();

// function hi(){
//     let n = 5;

// for(let i = n; i>=1; i--){
//     let row = ""
//     for(let j = 1; j<=i; j++){
//         row += "* " 
//     }
//     console.log(row)
// }
// }

// hi();
// hi();
// hi();
// hi();
// hi();
// hi();

// function hi(val){
//   let n = val;

// for(let i = n; i>=1; i--){
//     let row = ""
//     for(let j = 1; j<=i; j++){
//         row += "* " 
//     }
//     console.log(row)
// }
// }

// hi();


// [function] [write Name](paranthesis) {

// }

// [write Name](value) //argument


// ways to make a function:-
// 1. function abcd(){
//     // this is called function statement
// }

// 2. let fnc  = function(){
//     //this is called function expression
// }

// 3. let fnc3 = ()=>{
//     //this is called fat arrow function
// }

// function fnc(v1) //parameters {
//     console.log(`${v1} animal`)
// }

// fnc("dog")
// fnc("zebra")
// fnc("cat")

// let fnc2 = function(v1,v2){
//     console.log(v1*v2)
// }

// fnc2(2,5)


// Parameters are the value or variable in a function paranthesis

// Arguments are the value in a call function paranthesis

// default rest spread parameters

// let height = Number(prompt("Enter height"))
// let base = Number(prompt("Enter base"))

// function areaOfTriangle(height, base){
//     return 0.5 * height * base;
// }

// console.log("Area of triangle is " + areaOfTriangle(height, base))

//default 

// function abcd(v1 = 10,v2 = 20){
//     console.log(v1+v2);
// }

// abcd();

//rest

// function abc(...num){
//     console.log(num);
    
// }

// abc(1,2,3,4,5,6,7,8,9,10)


//return value

// function abc(v1,v2){
//      return function def(){
//         console.log(v1+v2);
        
//      }
// }

// abc(10,20)();


// function abc(v1,v2){
//     return v1+v2;
    
// }

// let sum = abc(10,20);
// console.log(sum);

   
// function abcd(v){
//     return 12+v;
// }

// let val = abcd(10);
// console.log(val);


//first class function

// function ko value ki tarh treat kar sakte hai.

// function abcd(val){
//     val();
// }

// abcd(
//     function(){
//         console.log("hello");
        
//     }
// );

// function abc(v1){
//     v1();
    
// }

// abc(function(){
//     console.log("hello"); 
// })

// jaha par ham number ko store kar sakte ha waha ham function ko bhi likh skate hai

//higher order fucntion 

// hof wo function hota hai jo ki return kare function ya fir accept kare ek function ko apne parametere mein

// function abcd(val){
//     val();
// }
// abcd(function(){
//     console.log("hello");
// })

// function abc (){
//     return function(){
//         console.log("hey");
//     }
// }

// let n = abc();
//    n();


// function abc(v1,v2){
//       return v1+v2
// }

// let sum = abc(10,20);
// console.log(sum);


// function abc(){
//     return function(){
//         console.log("hello");
//     }
// }

// let fnc = abc();

// fnc();

//pure function => aise fnc jo ki bahar ki value ko nahi badalte wo pure function ha;

//impure fucntion => aise fnc jo ki bahar ki value ko badle wo impure function hote hai

// let a = 20;

// function abc(){
//     console.log("hello");    // pure fnc
// }
// abc();

// function no(){
//     ++a;         //impure fnc
// }

// no();

// console.log(a);

//Closures => ek fnc jo return kare ek or fnc ko or return hone wala function use karega parent function ka koi variable.

// function abc(){
//     let a = 20;
//     return function(){
//         console.log(a);
//     }
// }

// let fnc = abc();
// fnc()

//lexical scoping

//     function abc(){
//         let a =10;
//         function def(){
//             let b = 20 + a;
//             function ghi(){
//                 let c = 30 + b;
//                 console.log(a,b,c);
//             }
//             ghi();
//         }
//         def();
//     }
//  abc();

 //lexical scoping ka matlab hai ki variable ki accessibilty ya scope uss jagah par depend karta ha jaha wo code likha gaya hai na ki jaha wo execute ho raha hai

 //IIFE (immediate invoked function expression)

//  (function abc(){
//     console.log(90);
//  })();

//first class fucntion => fucntion ko ham value ki tarh treat kar sakte hai.

// function abc(v1){
//     v1();
    
// }

// abc(function(){
//     console.log(10);
// })

//higher order fucntion

// function abcd(){
//     return function(){
//         console.log("hello");
//     }
// }

// let fnc = abcd()
// fnc();

//hoisting difference between declaration and expression


// abc();

// function abc(){       
//     console.log(10);  //function statement ya declaration  //hoist hai.
// }

// fnc()

// let fnc = function(){
//     console.log(20); //function expression // hoist nahi hai.
// }

// #1 whats the difference between function declaration and function expression in terms of hoisitng?

 // function declaration is hoist and function expression is not hoist

 // #2 

    // greet();
    // function greet(){
    //     console.log("hello");
    // }

    // output = hello




// #3 convert this function into fat arrow function.
 
// function multiply (a,b){
//     return a*b;
// }

// let multiply = (a,b)=>{
//     return a*b
// }

// #4 identify the parameter and argument


// function welcome(name){
//     console.log("welcome "+name);
// }

// welcome('harsh')

//parameter = name
//argument = 'harsh'

// #5 correct this function code with use of return

// function checkAge(age){
//     if(age<18){
//         console.log("too young");
//     }
//     else{


//         console.log("adult");
        
//     }
// }

// function checkAge(age){
//     if(age<18){
//         return "too young";
//     }
//     else{
//         return "adult";
//     }
// }

// console.log(checkAge(20));
 
// #6 is it pure or impure function
   
// let total = 0;
// function addToTotal(num=10){
//     total += num
// }

// addToTotal();
// console.log(total);

// BMI calculator

// function bmi(weight,height){
//       return weight/(height*height);
// }
 
// console.log(bmi(70,1.75).toFixed(2))

// discount calculator

// function discountCalculator(discount){
//     return function(price){
//         return price - price*(discount/100);
//     }
// }

// let ten  = discountCalculator(10);
//   console.log(ten(200))
// 2000
// let price = Number(prompt("enter the price"))
//   let twenty = discountCalculator(20);
//   console.log(twenty(price))

  //count fucnction

//   function count(){
//     let count = 0;
//     return function(){
//         count++;
//         return count;
//     }
//   }

//   let c = count();
//   console.log(c());
//   console.log(c());
//   console.log(c());

//#6 print prime number from 1 to 50;

// for(let num = 2; num<=50; num++){
//   let prime = true;
//   for(let i  = 2; i<num; i++){
//     if(num%i===0){
//       prime = false;
//       break;
//     }
//   }
//   if(prime){
//     console.log(num);
//   }
// }

//#Array

// let a = [10,20,30,40,50];

// a[1] = 50; // to change a number or string in a array 

// console.log(a);

// Arrays method:- push,pop,shift,unshift,spice,slice,reverse,sort;

//#push:-

// let a = [1,2,3,4,5];
// a.push(1000)
// console.log(a);

//#pop

// let arr = [1,2,3,4,5];
// arr.pop();
// console.log(arr);

//#shift

// let b = [1,2,3,4,5];
// b.shift();
// b.shift();
// console.log(b);

//#unshift

// let c = [1,2,3,4,5];
// c.unshift(8,2);
// console.log(c);

//#splice

// let arr = [1,2,3,4,5]
// arr.splice(2,1);
// console.log(arr);

//#slice

// let arr = [1,2,3,4,5]
// let arr2 = arr.slice(0,3)
// console.log(arr)
// console.log(arr2);

//#reverse

// let arr = [1,2,3,4,5]
// arr.reverse();
// console.log(arr)

//#sort

// let arr = [1,3,2,6,5]
//  arr.sort(function(a,b){
//        return b-a;
//       })
// console.log(arr);

//#Map

// let arr3 = [11,20,133,24,55]
// arr3.forEach(function(val){
//    console.log(val + 5);
// })


// let arr = [1,2,3,4,5,6]
// let arr2 = arr.map(function(val){
//   return 12 + val;
// })
// console.log(arr2);
// console.log(arr)

// let arr = [10,5,4,22,3,16]

// let newarr = arr.map(function(val){
//     if(val>=10){
//       return "number is greater";
//     }
//     else{
//       return "number is small " + val
//     }
// })

// console.log(newarr);

//map ko ham jab use karte hai jab hame purane array ke data ko use karke ek naya array bana pade.

// let arr = [11,20,45,33,79,0]

// let arr2 = arr.map(function(val){
//   return val+5;
// })

// console.log(arr2);
// console.log(arr);

//#filter

// let arr = [1,2,3,4,5,6,7,8];

// let arr2 = arr.filter(function(val){
//           if(val>4) return true;
// })
// console.log(arr2);

// let arr3 = arr.filter(function(val){
//   if(val%2===0) return true;
// })
// console.log(arr3);

//#Reduce

// let arr = [10,11,77,43,92];
// let sum = arr.reduce(function(a,b){
//       console.log(a,b);
//       return a+b;
// },0)
// console.log(sum);

//#find

// let arr = [60,55,77,43,55,92];
// let find = arr.find(function(val){
//     if(val>50) return true;
// })

// console.log(find);


// let arr2 = [10,11,77,43,92];
// let find2 = arr2.find(function(val){
//   return val>50;
// })
// console.log(find2);

// let arr3 = [
//        {id:3,val:1},
//        {id:1,val:1},
//        {id:2,val:2}
// ]

// let va = arr3.find(function(val){
//         return val.val === 1;
// })
// console.log(va);

//#some

// let arr = [1,2,3,5,6,7,8];

// let sm = arr.some(function(val){
//        return val>7;
// })

// console.log(sm);

//#every

// let arr2 = [22,10,44,20,50];

// let ev = arr2.every(function(val){
//        return val>21;
// })

// console.log(ev);

//Destructing, spread operator

// let arr = [1,2,3,4,5,6];
// let [a,b,c,d] = arr;
// a = a+2;
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);

// let num = 10
// let e = num;

//spread operator

// let arr = [1,23,45,67]
// let arr2 = [...arr] //spread operator

// arr2.pop();

// console.log(arr2);
// console.log(arr);

//Questions]

//#1 create an array with 3 fruits an print the second fruit

// let fruits = ["apple","mango","banana"]
// console.log(fruits[1]);

//#2 add "mango" at the end and "pineapple" at the begining of this array
  //  let fruit = ["apple", "banana"]

//#3 replace "Banana" with "kiwi" in the array :-
  //  let fruits = ["apple","banana"]
  //  fruits.pop()
  //  fruits.push("kiwi")
  
  //  console.log(fruits);

  //#4 Insert "red" and "blue" ar the index 1 in this array:
    // let colors = ["green","yellow"]
    

    // colors.splice(1,0, "red","blue");
    //   console.log(colors);

  //#5 extract only the middle 3 elements in this array:-
    // let items = [1,2,3,4,5,6,7];
    // let newItems = items.slice(2,5);

    
    // console.log(newItems);
    
    //#6 sort this array alphabetically and then reverse it:
    
    // let names = ["zara","Arjun","Mira","Bhavya"];
    // console.log(names.sort().reverse());

    // use map() to square each number

    // let arr = [1,2,3,4];
    // let square = arr.map(function(val){
    //   return val*val
    // })
    // console.log(square);


//    let arr = [5,12,87,20,4];
//    let result = arr.filter(function (num) {
//   return num > 10;
// });
// console.log(result);

// use reduce method to find the sum of array 

// let arr = [10,20,30];
// let sum = arr.reduce(function(a,b){
//   return a+b;
// },0)
// console.log(sum);

// let fullname = ["john","doe"]


// let [firstName, lastName] = fullname;

// console.log("firstName: " + firstName);
// console.log("lastName: " + lastName);

//merge two arrays using spread operator

// let a = [1,2]
// let b = [3,4]

// let c = [...a,...b]

// console.log(c);


// Add "india" to the start of this arrya using spread operator

// let countries = ["usa","uk"]
// countries = ["india",...countries];
// console.log(countries);

//Objects:-

// let arr = [1,2,3]
// console.log(arr[1]);


// let obj = {
//   names:"john",
//   age:25,
//   city:"newyork"
// }


// let obj2 = obj.names
// console.log(obj2);

//key value structure

// let obj = {
     //key  //value
//   name: "dice"
// }

//#Nesting and deep access:-

// const user = {
//   name: "john",
//   address:{
//     city:"new-york",
//     pincode: 110036,
//     location:{
//      lat: 12.987,
//      lng: 77.587
//     }
//   }
// }

// let address = user.address.location.lat
// console.log(address);

//# object destructuring

// let {lat ,lng} = user.address.location

// console.log(lat);
// console.log(lng);

//looping:-

// let obj2 = {
//   name:"john",
//   age:25,
//   city:"new-york"
// }

// for(let ghj in obj2){
//   console.log(ghj);
// }

// for(let key in obj2){
//   console.log(obj2[key]);
// }

// for(let key in obj2){
//   console.log(key,":",obj2[key])
// }

//object keys,values

// let obj = {
//   name:"john",
//   age:25,
//   city:"new-york"
// }

// let keys = Object.keys(obj)
// console.log(keys);

// let values = Object.values(obj)
// console.log(values);

// //object entries
// let entries = Object.entries(obj)
// console.log(entries);

// spread 
// let obj2 = {lastName:"doe",...obj}
// console.log(obj2);

// let obj = {
//   name:"john",
//   age:25,
//   city:"new-york",
//   location:{
//     lat:12.987,
//     lng:77.587
//   }
// }


// let obj2 = {...obj}//real copy nahi banta 
// obj2.name = "jake"
// obj2.location.lat = 10;
// obj2.location.lng = 90;

// let obj3 = {
//   name:"john",
//   age:25,
//   city:"new-york"
// }

// let obj4 = Object.assign({location:{
//    lat:10,
//    lng:90
// }},obj3);
// console.log(obj4);


// deep cloning

// let obj = {
//   name:"john",
//   age:25,
//   city:"new-york",
//   location:{
//     lat:12.987,
//     lng:77.587
//   }
// }

// let obj2 = JSON.parse(JSON.stringify(obj));

// obj2.location.lat = 10;
// obj2.location.lng = 90;
// console.log(obj2);

//#1 given a dynamic key let key = "age", how will you access user[key]
//     let key = 'name';

//     const user = {
//       name: "kunal",
//       age: 26
//     }
// console.log(user[key]);

// let arr = [1,2,3,4];
// let index = 2
// console.log(arr[index]);

//#2 from the object below print lat

// const loc  = {
//   city:"delhi",
//   coordinate:{
//     lat:12.987,
//     lng:77.587
//   }
// }
// console.log(loc.coordinate.lat);

//#3 what will happen if coordinates is missing? how to prevent error

// const loc  = {
//   city:"delhi",
//   coordinates:{
//     lat:12.987,
//     lng:77.587
//   }
// }
// console.log(loc?.coordinate?.lat);

//#4 destructure city and lat form the location object above:-

// let {city} = loc;
// let {lat} = loc.coordinates;

// console.log(city,lat);

//#5 Destrucuture the key "first-name" as a variable called firstName 

// const user = {
//   "first-name": "dice"
// };

// let {"first-name":firstName} = user

// console.log(firstName);

//#6n use for-in to all keys in this object to print keys and values

// const course = {
//   title : "javaScript",
//   duration: "6week"
// }

// let entries = Object.entries(course).forEach(function(val){
//   console.log(val[0]+' : '+val[1]);
// })
// console.log(entries);

//#8  deep clone the obj 

  //  let obj = {
  //   name:"john",
  //   age:25,
  //   city:"new-york",
  //   location:{
  //     lat:12.987,
  //     lng:77.587
  //   }
  //  }




