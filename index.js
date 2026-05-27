// ** sheet 1

// console.log("Hello javaScript")

// console.log("my name is Aryan i am 23 years old i am from pilibhit")

// var name="Aryan";
// var age=23;
// var city="Pilibhit"
// console.log(`my  name is ${name} , my age is ${age} i am  from ${city} `)
// console.warn("something went wrong")
// console.error("this is error")

// console.table([1,2,3,4,5,6])

//? -------------------------------------------------


// var studentName="Manoj"
// var  age=23;
// console.log(age);

//? -------------------------------------------------

// let a=12;
// let b=23;

// let temp=a;
// a=b;
// b=temp;
// console.log("a is " , a, "b is " ,b);

//? -------------------------------------------------


// const PI=3.14;
// console.log(PI)

// const PI=(Math.PI)

// console.log(PI)

//? -------------------------------------------------

// var a;

// console.log(a) // undefined

//? -------------------------------------------------
// var score=80;

// console.log(score+=10 //90
// )



//? -------------------------------------------------
// var firstNmae;
// var lastName;
// var fullNmae;  

//? -------------------------------------------------
// // var a="ram";
// // var age=23;
// var isPresent=true;
// var c= null ;
// // var l;

// console.log(typeof c) // object


//? -------------------------------------------------
// let a=98748494;
// console.log(typeof a)

//? ------------------------------------------------
// var biga=6378399930303304004099n;

//? -------------------------------------------------

// var num=Number('50');

// console.log(typeof num)

//? -------------------------------------------------

// var str=100;
// console.log(typeof String(str))
//? -------------------------------------------------
// let val= 'true';
// console.log(typeof Boolean(val)); 

//? -------------------------------------------------
// console.log("5" + 2) // 52
//? -------------------------------------------------

// console.log("5"-1) //4
//? -------------------------------------------------

// console.log(true+1) // 2
//? -------------------------------------------------
// var mynum="123abc"
// console.log(Number(mynum)); // NaN

//? -------------------------------------------------
// console.log((parseInt("500px"))) // 500
//? -------------------------------------------------
// console.log(3+5);
// console.log(25%4) //1


// console.log(Math.pow(2,2)) // 4
// console.log(3**2) // 9

// var nums=12;

// console.log( nums=nums+20)

// console.log(2>3)
// console.log(2<3)
// console.log(2>=4)

//? -------------------------------------------------

// var n1=12;
// var n2="12";
// console.log(n1===n2) //  false
//  console.log(n1==n2) // true


//? -------------------------------------------------
// let a=true;
// let b=false;

// console.log(a && b);   // false
// console.log(a || b) ; // true
// console.log(!a) ; // flse


//? -------------------------------------------------
// var str="hello world".replaceAll(" ","")
// console.log(str.length)

//? -------------------------------------------------
// var str="banana"
//  var str="Litchi"

// // console.log(str.toUpperCase())
// console.log(str.toLowerCase())

//? -------------------------------------------------
// var str="JavaScript"
// console.log(str.includes("JavaScript"))

//? -------------------------------------------------
// var str="Hello World";
// console.log(str.substring(6));  /// World

//? -------------------------------------------------
// var sent="I love to eat apple";

// sent=sent.replace("apple","mango")
// console.log(sent)

//? -------------------------------------------------
// let str="HTML,CSS,JS";
// console.log(str.split(","))



//? -------------------------------------------------

// let str="i love india"
// console.log(str.replaceAll(" ",""))
//? -------------------------------------------------
// console.log("Hi ".repeat(5)) 

//? -------------------------------------------------

// let str="Ram"
// console.log(str.charAt(0))
//? -------------------------------------------------

// let age=20;
// let name="Aman"
// console.log(`my name is ${name} i am ${age} years old`)
//? -------------------------------------------------

// !Numbers & Math
// console.log(Math.round(4.7)) 

// console.log(Math.sqrt(81))


//? -------------------------------------------------
// console.log(Math.max(...[10,20,5,99])) //99
//? -------------------------------------------------
// console.log(Number.isInteger(25)) // true
//? -------------------------------------------------
// console.log( 3.141592.toFixed(2)) // 3.14
//? -------------------------------------------------

// ! Contditionals
//? -------------------------------------------------

// let num=12;

// if(num>0){
//     console.log("positive")
// }
// else{
//     console.log("negative")
// }
//? -------------------------------------------------

// let n=12;
// if(n%2==0){
//     console.log("even")
// } 

// else{
//     console.log("odd")
// }
//? -------------------------------------------------
// let age=Number(prompt("enter age"))
// if(age>=18){
//     console.log("can vote")
// }

// else{
//     console.log("cannot vote")
// }
//? -------------------------------------------------
// let n1=12;
// let n2=15;

// if(n1>n2){
//     console.log("n1 is largest")
// }

// else if(n2>n1){
//         console.log("n2 is largest")

// }

// else{
//         console.log("both equal")

// }
//? -------------------------------------------------

// let a=123;
// let b=45;
// let c=67;

// if(a>b&&a>c){
//     console.log("a is graeter")
// }
// else if(b>a&&b>c){
//     console.log("b is greater")
// }


// else{
//     console.log("c  is greater")
// }



//? -------------------------------------------------


// let year=2024;


// if(year%4==0&&year%100!=0|| year%400==0){
//     console.log("leap year")
// }
// else{
//     console.log("not leap year")
// }
//? -------------------------------------------------

// let num=120;


// if(num%3==0&&num%5==0){
//     console.log("divisible")
// }
// else{
//     console.log("not divisible")
// }



//? -------------------------------------------------

// let marks=88;


// if(marks>=90){

//     console.log("A")
// }
// else if(marks>=75){
//     console.log("B")
// }

// else if(marks>=50){
//     console.log("C")
// }
// else {
//     console.log("Fail")
// }




//? -------------------------------------------------
// let char="i";

// if(char=="a"||char=="i"||char=="e"||char=="o"||char=="u"){
//     console.log("vowel")
// }
// else{
//     console.log("consonent")
// }


//? -------------------------------------------------
// * Calculator using switch


// let optr="*";
// let n1=12;
// let n2=8;
// switch(optr){

// case "+" :  console.log(`result of ${n1}  add to  ${n2} is ${n1+n2}`) 
// break ;  

// case "-" :  console.log(`result of ${n2} subtracted from ${n1} is ${n1-n2}`)   

// break ;  

// case "*" : {
//      console.log(`result of ${n1} multily by ${n2} is ${n1*n2}`)   
// break ; 
// } 

// case "/" : if(n2!=0){
//  console.log(`result of ${n1} divide by ${n2} is ${n1/n2}`)   
// }
// else{
//     console.log("infinite")
// }
// break ;  


// case "%":console.log(`remainder when ${n1} divide by ${n2} is ${n1%n2}`)
// break ;  

// default:console.log("Invalid operator");

// }


//? -------------------------------------------------
// * days in switch 

// const  num=7;

// switch(num){


//     case 1:{
//         console.log("Monday");
//         break;

//     }

//         case 2:{
//         console.log("Tuesday");
//         break;

//     }
//         case 3:{
//         console.log("Wednesday");
//         break;

//     }

//         case 4:{
//         console.log("Thursday");
//         break;

//     }

//         case 5:{
//         console.log("Friday");
//         break;

//     }
//         case 6:{
//         console.log("Saturday");
//         break;

//     }

//         case 7:{
//         console.log("sunday");
//         break;

//     }






// }


//? -------------------------------------------------


// let userName="admin";
// let password="1234";
// if(userName=="admin"&&password=="1234"){
// console.log("login successful")
// }
// else{
//     console.log("invalid credentials")
// }

//? -------------------------------------------------
//  if(""){
//     console.log("hello") // proves empty string is falsy 
//  }
//  else{
//     console.log("challo")
//  }



//? -------------------------------------------------

//  if(0){ // falsy
//     console.log("hello") // proves empty string is falsy 
//  }
//  else{
//     console.log("challo")
//  }

//? -------------------------------------------------


//  if([]){  // truthy
//     console.log("hello") // 
//  }
//  else{
//     console.log("challo")
//  }

//? -------------------------------------------------


// var aa;
// if(aa===undefined){
//     console.log("Invalid")
// }
// else{
//     console.log("Valid")
// }

//? -------------------------------------------------

// let n=238;

// let ans= n%2==0?"even":"odd"
// console.log(ans)


//? -------------------------------------------------

// let age=23;

// let result=age>18?"above 18" :"below 18"
// console.log(result);

//? -------------------------------------------------


// let num1=45;
// let num2=56;

// console.log(num1>num2?"num1 is big ":"num2 is big")

//? -------------------------------------------------

// let name="Aryan Gupta";
// let age=23;
// let city="Delhi";
// let quaifications="B-Tech CSE";

// console.log(`my name is ${name} i am ${age} years old , I am from ${city} and my qualifications is ${quaifications}`)


//? -------------------------------------------------
// Calculate the area of a rectangle.


// let l=12;
// let b=21;

// console.log(`Area of recrangle is ${l*b}`)
//? -------------------------------------------------
// Calculate the simple interest.

// let p=12;
// let r=6;
// let t=12;
// console.log(`simple interest is ${(p*r*t)/100}`)
//? -------------------------------------------------

// Convert temperature from Celsius to Fahrenheit.


//? -------------------------------------------------

// let c=23;
// let f=(c*9/5)+32;

// console.log(f)



//? -------------------------------------------------

// let km=23;
// console.log(`${km}km is ${km*1000}m`)

//? -------------------------------------------------

// let maths=Number(prompt("maths marks"));
// let sci=Number(prompt("sci marks"))
// let sst=Number(prompt("sst marks"))
// let eng=Number(prompt("eng marks"))
// let gk=Number(prompt("gk marks"))


// let totalMarks=500; // 100 in each subject
// let totalMarksGet=maths+sci+sst+eng+gk;

// let percntege=(totalMarksGet/totalMarks)*100
// console.log(percntege)


//? -------------------------------------------------

// let unitConsumed=23;
// let priceOfOneUnit="8";

// console.log(`electricity bill is ${unitConsumed*priceOfOneUnit} Rs`)


//? -------------------------------------------------
// let firstName="Manoj";
// let birthYear="2002"

// console.log(`username is ${firstName}${birthYear} `);

//? -------------------------------------------------


// let str="i love my India"

// console.log(str.startsWith("i"))

//? -------------------------------------------------
// let str="Ram  is  a very good boy".replaceAll(/\s+/g, "")

// console.log(str.length)

//? -------------------------------------------------



// let num1=Number(window.prompt("enter number 1"));
// let num2=Number(window.prompt("enter number 2"));


// if(num1>num2){
//     console.log(num1)
// }
// else if(num2>num1){
//     console.log(num2)
// }
// else {
//     console.log("Both numbers are equal");
// }


//? -------------------------------------------------

// let n=45;

// if(n>10&&n<50){
//     console.log("yes number lies between")
// }
// else{
//     console.log("not lies")
// }
//? -------------------------------------------------


// let password="aryan1234";

// if(password.length>8){
//     console.log("allowed")
// }
// else{
//     console.log("not allowed")
// }


//? -------------------------------------------------

// let age=23;
// let hasLicence=true;

// if(age>18 && hasLicence){


//     console.log("can drive")
// }
// else{

//         console.log("cannot drive")


// }


//? -------------------------------------------------


// let n=2;
// if(n%2==0 || n%3==0){
//     console.log("number is divisible by 2, 3,  both.")
// }
// else{

//     console.log("number is not divisible by 2, 3, or both.")

// }


//? -------------------------------------------------


// let time=new Date().getHours()

// if(time<12){ 

// console.log("Good Morning");

// } 

// else if(time>=12 && time<=17){
//     console.log("good afternoon")
// }

// else{
//     console.log("good evening")
// }
//? -------------------------------------------------


// let n=20;

// if(n%10==0){
//     console.log("multiple of 10")
// }
// else{
//     console.log("not multiple")
// }

//? -------------------------------------------------

// let discount=20;

// let price=4999;

// let discountedPrice=(price-(price*discount/100))

// console.log(discountedPrice)



//? -------------------------------------------------

// let prodQty=0;

// let inStock;
// if(prodQty>0){
// inStock=true;

// }

// else{
//     inStock=false;
// }

// console.log(inStock)





//? -------------------------------------------------
// let  withOutGstAmount=2345;

// let gst=5;

// let finalBill=  withOutGstAmount + (withOutGstAmount*gst/100)
// console.log(finalBill+" Rs")


//? -------------------------------------------------

//* Generate a random OTP of 4 digits.
// let otp=""
// for(let i=0;i<4;i++){

//  let    generateOtp=Math.floor(Math.random()*10)

// otp=otp+generateOtp

// }

// console.log(otp);     

// ! -------------------way 2

// let otp = Math.floor(1000 + Math.random() * 9000);

// console.log(otp);


//? -------------------------------------------------
// let str="RAM";
// let rev=""

// for(let i=str.length;i>0;i--){


// rev=rev+str.charAt(i);

// }

// console.log(rev)


// let str="RAM";

// console.log(str.split("").reverse().join(""));


//? -------------------------------------------------

// let str="mohan"

// console.log(str.charAt(str.length-1))



//? -------------------------------------------------

// let name="smilly gupta";
// let initilas=""
// name.split(" ").forEach((elem)=>{

//     initilas= initilas+elem.charAt(0).toUpperCase();

// })

//     console.log(initilas)




//? -------------------------------------------------
// let str1="Raman".toLocaleLowerCase();

// let str2="raman".toLocaleLowerCase();



// console.log(str1==str2)


//? -------------------------------------------------

// let name="ram singh"
// let email="ram12@gmail.com";
// let password="ram1234"


// if(name!="" && email.includes("@") && password.length>=6){
//     console.log("logged in")




// }
// else{
//     console.log("invalid credentials")
// }



//? -------------------------------------------------



// let num=13;

// if(String(num).length==2){
//     console.log("2 digit")
// }
// else if(String(num).length==3){
//         console.log("3 digit")

// }
// else{
//             console.log("neither 2 nor 3 digit")

// }


//? -------------------------------------------------


// *Create a mini ATM balance checker.


// let pin=8080;
// let balance=2330;

// if(pin===8080){

//     if(balance>0){
//     console.log("your balance is "+ balance + " Rs")
// }
// else{

//     console.log("youre balance is "+ 0 + "Rs")
// }



// }

// else{
//     console.log("Wromg pin")
// }




//? -------------------------------------------------


// * Simulate a traffic light system using switch.


// let light="green".toLocaleLowerCase();


// switch(light){


//     case "red":console.log("STOP");
//     break;

//   case "yellow":console.log("START");
//     break;
//       case "green":console.log("GO");
//     break;

//     default :console.log("not a signal")





// }






//? -------------------------------------------------


//*Build a small marksheet generator using variables and conditionals.

// let name="Raju";
// let maths=100;
// let phy=98;
// let che=78;
// let eng=100;

// let totalMarks=maths+phy+che+eng;


// let percentage= (totalMarks/400)*100;


// if(percentage>=90){
//     console.log("A+")
// }

// else if(percentage>=80){
//         console.log("A")


// }
// else if(percentage>=70){
//         console.log("B")

// }

// else if(percentage>=60){
//         console.log("c")

// }

// else{
//     console.log("Fail")
// }






//? -------------------------------------------------

// function max(...res){


// // return Math.max(...res)
// let max=-Infinity;
// for(let i=0;i<res.length;i++){

//         if(res[i]>max){
//                 max=res[i]
//         }


// }
// return max;


// }
// console.log(max(3,7,2,9,1))



//? shorthand arrow function

// let multiply=(a,b)=>a*b

// console.log(multiply(2,3))


// ! What is callback function 


// //** function which is passes as argument  to the another function and executes later*/


// setTimeout(function() {
//    console.log("Done");
// }, 2000); // here the function which console done after 2s  is a callback  func as  it is passses a  argument  to settimeout  function




//? -------------------------------------------------


 //! HIgher Ortder Function (HOF)


// let operate=(a,b,operation)=>{ 

//       return   operation(a,b)

// }

// let multiply=(a,b)=>{


//         return  a*b;
// }


// console.log(operate(2,3, multiply)
// )




//? -------------------------------------------------

//!  pure Funcctions 1-Same input always gives same output  ,  2-It does NOT change anything outside the function , 3-No side effects

//ex-1:

// function add(a, b) {
//    return a + b;
// }

// console.log(add(2,3)); // 5
// console.log(add(2,3)); // 5



// //ex-2:

// let abc=(a,b)=>{
//         a++;

//         return a+b;


// }

// console.log(abc(3,4))
// console.log(abc(3,4))

// ! Impure Function 1-Output can change for same input ,  2- It changes something outside the function;
// let a=4;
// function impure(n){
// return a+=n

// }
// console.log(impure(4))
// console.log(impure(4))

//? -------------------------------------------------



// let total = 0;

// function addToTotal(n) {
//    total += n;
//    return total;
// }

// console.log(addToTotal(5));  // 5
// console.log(addToTotal(5));//10 
// // Same input hone ke baad bhi outputs different kyun hain?

// // ans : as it is a impure function  which modifies and uses external variable

// // it is impure function 
//? -------------------------------------------------
// !IIFE (Immediately Invoked Function Expression)

// (()=>{
//         console.log("I am running immediately")
// })()

//? -------------------------------------------------


//  function declaration  // Hoisting takes place

// function myFunc(){
// console.log("Function Declaration")

// }

// myFunc()


// // Function Expression // not hoisted like declarations


// let abc=function (){  
// console.log("Function Expression")

// }

// abc()




//? -------------------------------------------------
// ! — Predict Output (Hoisting)

// hello(); // hello

// function hello() {
//    console.log("Hello");
// }


// // Questions:

// // Output?  // Hello
// // Why does it work even before function definition? // ans :  it works beacause function declarations are hoisted  top of the scope in memory creation phase  and store as whole in the memory 

//? -------------------------------------------------


// hello(); // reference error

// const hello = function() {
//    console.log("Hello");
// }

// What happens here?  ReferenceError: Cannot access 'hello' before initialization
// Why is this different from Case 1?  / hoisting not takes place as in this case variable got hoisted but it goes to TDZ   
//? -------------------------------------------------

/*Why are functions called:

“First-Class Citizens” in JavaScript?

Functions can be stored in variables   like valsues
Functions can be passed as arguments like 
Functions can be returned from another function
*/


// function road(){
//         console.log("i am road")

// function street(){

//         console.log("i am street")


// }

// return street;
// }

// let result=road();

// result();
//? -------------------------------------------------


// let repeatTask=(n,task)=>{

//       for(let i=1;i<=n;i++){

//         task()
//       }




// }


// repeatTask(3,()=>{
//         console.log("Cycling")
// } )


//? -------------------------------------------------

// const greet = name => "Hello " + name;  // here implicit return take place 

// console.log(greet("Aryan"));// Hello Aryan 
//? -------------------------------------------------

//**---------------------- ARRAY SHEET-2------------------------------------------------------------->
// ** sheet 3


// let arr=["ramayana","mahabaharata","3-idiots","Bhagwan"];


// for(let i=0;i<arr.length;i++){
//     console.log(arr[i])
// }


//? -------------------------------------------------




// let arr=[1,2,"apple",true,4,false,[10,20,30,40]]



// let arr2=arr[arr.length-1]

// for(let i=0;i<arr2.length;i++){
//     console.log(arr2[i])
// }


//? -------------------------------------------------

// let arr=[1,3,4,5]
// console.log(arr[0]) // 1
// console.log(arr[arr.length-1]) //5


//? -------------------------------------------------

// var arr=[1,2,3,4,5,6];

// let temp= arr[arr.length-1]
// arr[arr.length-1]=arr[arr.length-2];
// arr[arr.length-2]=temp;;

// console.log(arr)

//? -------------------------------------------------
// let arr=[[1,2,3,4],
//          [5,6,7,8],
//         [9,10,11,12]]


//         for(let i=0;i<arr.length;i++){

//             for(let j=0;j<arr[0].length;j++){
//                 console.log(arr[i][j])


//             }




//         }

//? -------------------------------------------------
// let arr=[[1,2,3,4],
//          [5,6,7,8],
//         [9,10,11,12]]

//         for(let i=0;i<arr.length;i++){

//             console.log(arr[i][0])
//         }



//? -------------------------------------------------


// let arr=[[1,2,3],
//          [4,5,6],
//         [7,8,9]]

// let sum=0;

//         for(let i=0;i<arr.length;i++){

//             for(let j=0;j<arr.length;j++){

// if(i===j){

//     sum=sum+arr[i][j]


// }


//             }



//         }

//         console.log(sum)  // 15




//? -------------------------------------------------


// let arr=[1,2,3,4,5];

// console.log(arr.length)


//? -------------------------------------------------



// function checkArrayLengthEvenOdd(arr){

//     if(arr.length%2==0){
//         return "even"
//     }

//     else{
//         return "odd"
//     }


// }


// console.log(checkArrayLengthEvenOdd([1,2,3,4,5,6,7,9]))




//? -------------------------------------------------
// let arr=[1,2,3];


// arr.push(4,5,6)
// console.log(arr)




//? -------------------------------------------------
// let arr=[10,20,30,40,50,60];

// let arr2=[];


// for(let i=0;i<arr.length;i++){
//     arr2.push(arr[i])
// }
// console.log(arr2)






//? -------------------------------------------------

// let arr=[10,20,30,40,50,60];

// console.log(arr.pop())


//? -------------------------------------------------



// let arr=[10,20,30,40,50,60];

// while(arr.length>0){


//     arr.pop()


// }

// console.log(arr)







//? -------------------------------------------------


// let arr=["ram","naman","govind"]


// arr.unshift("Rakesh")


// console.log(arr)





//? -------------------------------------------------
// let arr=["ram","naman","govind"]


// arr.unshift("Rakesh","sumit","sagar"
// )

// console.log(arr)


//? -------------------------------------------------

// let arr=["ram","naman","govind"]


// arr.shift()
// console.log(arr)


//? -------------------------------------------------


// let arr=[10,20,30,40,50,60];

// while(arr.length>2){

//     arr.shift()

// }

// console.log(arr)


//? -------------------------------------------------

// let arr=[10,20,30,40,50,60];


// arr.splice(2,2)

// console.log(arr)



//? -------------------------------------------------

// let arr=[10,20,30,40,50,60,70];


// arr.splice(2,3,1,2,3,4,5)

// console.log(arr)

//? -------------------------------------------------

// let arr=[10,20,30,40,50,60,70];


// arr.reverse()
// console.group(arr)






//? -------------------------------------------------
// let arr=[10,20,30,40,50,60,70];

// let half=arr.slice(0,Math.floor(arr.length/2))
// let secondHalf = arr.slice(Math.floor(arr.length/2));

// console.log(half.reverse().concat(secondHalf))






//? -------------------------------------------------
// let arr=[10,20,30,40,50,60,70];

// let j=Math.floor(arr.length/2)-1
// for(let i=0;i<j;i++){

//     let temp=arr[i]
//     arr[i]=arr[j];
//     arr[j]=temp
//     j--


// }

// console.log(arr)




//? -------------------------------------------------
// let arr=[3,6,8,2,90,23];

// arr.sort((a,b)=>a-b);
// console.log(arr)



//? -------------------------------------------------

//**Sort array so even numbers come first and odd later.



// let arr=[3,61,8,12,90,23];
// arr.sort((a,b)=>a-b)

// let arr1=[]
// let arr2=[]
// for(let i=0;i<arr.length;i++){
// if(arr[i]%2==0){
//     arr1.push(arr[i])
// }
// else{
//     arr2.push(arr[i])
// }
// }
// let finalArr=arr1.concat(arr2)
// console.log(finalArr)
  


// let arr=[3,61,8,12,90,23];

// arr.sort((a,b)=>(a%2)-(b%2))


// console.log(arr)





//? -------------------------------------------------
// let arr=[10,20,30,40,50]

// let arr2=arr.slice(0,4)
// console.log(arr2)

//? -------------------------------------------------
// let arr=[10,20,30,40,50,60,70]

// let arr2=arr.slice(1,arr.length-1);
// console.log(arr2)


//? -------------------------------------------------
// let arr=[10,20,30,40,50,60,70]
// let arr2=[80,90,100]
// // console.log(arr+arr2) //string  // 10,20,30,40,50,60,7080,90,100
// console.log(arr.concat(arr2))




//? -------------------------------------------------

// let arr=[10,20,30,40,50,60,70]
// let arr2=[80,90,100]

// let arr3=[10,30,50,101]



// let arr4=arr.concat(arr2,arr3)
// let result=[]
// // console.log([...new Set(arr4)])



// for(let i=0;i<arr4.length;i++){


//     if(!result.includes(arr4[i]))

//         result.push(arr4[i])
// }


// console.log(result)
//? -------------------------------------------------
// let arr=["apple","mango","banana"]
// console.log(arr.includes("apple"))

//? -------------------------------------------------

//  let arr1=["apple","mango","banana"]

//  let arr2=["apple","mango","banana","litchi"]
// let isAllExists=true;

//  for(let i=0;i<arr1.length;i++){
// if(!arr2.includes(arr1[i])){
// isAllExists=false;
// break;
// }


//  }

//  if(isAllExists){
//     console.log(true)
// }

// else{
//     console.log(false)
// }



//? -------------------------------------------------
// let arr=["apple","mango","Rahul","banana","remu"]

// console.log(arr.indexOf("Rahul")) // 2



//? -------------------------------------------------

// let arr=[1,4,2,5,3,5,6,7,5,8,5,5,8];



// arr.forEach(function(elem,idx){

//     if(elem==5){
//         console.log(idx)
//     }


// })




//? -------------------------------------------------
// let arr=["hello", "byeee","welcome"]

// console.log(arr.join(","))

//? -------------------------------------------------
// let arr=["hello", "byeee","welcome"]


// console.log(arr.join(" "))




//? -------------------------------------------------


// let arr=[1,2,3,4,5]
// for(let i=0;i<arr.length;i++){

// console.log(arr[i])

// }



// //? -------------------------------------------------
// let arr=[1,2,3,4,5,7,8,9]


// for(let i=0;i<arr.length;i++){

// if(i%2==0){
//     console.log(arr[i])
// }



// }







//? -------------------------------------------------
// let arr=[1,2,3,4,5,7,8,9]

// for(var elem of arr){
//     console.log(elem)
// }



//? -------------------------------------------------
// let arr=['a','b','i','f','e','h']
// let count=0;

// for(let elem of arr){

// if(elem==='a'||elem==='e'||elem==='i'||elem==='o'||elem==='u'){
// count++;

// }



// }
// console.log(count)



//? -------------------------------------------------

// let arr=[10,20,30,40,50]

// let arr2=arr

// arr2.push(1001)

// console.log(arr) // it also has that value we push in arr2 means they both point to same array in memory
 


//? -------------------------------------------------
// let arr=[10,20,30,40,50]

// let copyArr=[...arr]
// console.log(copyArr)



//? -------------------------------------------------

// let arr=[10,20,30,40,50]
// let arr2=[...arr]
// console.log(arr2)


//? -------------------------------------------------





// let arr=[12,34,56,7,8]
// let arr2=[34,5,6,7,8,9]
// let arr3=[...arr,101,102,103,...arr2]
// console.log(arr3)
//?-------------------------------------------------

//!------------------------  // ** sheet 3 -------------------------------------------------

// ! forEach()

// let prices = [100, 250, 399, 499];

// prices.forEach((elem)=>{

//     console.log("₹"+ elem)

// })



//? -------------------------------------------------


// let students = [
//   { name: "Anubhav", marks: 85 },
//   { name: "Rahul", marks: 42 },
//   { name: "Aman", marks: 90 },
// ];



// students.forEach((elem)=>{

//     if(elem.marks>50){
//         console.log("Pass")
//     }
// else{
//     console.log("Fail")
// }


// })





//? -------------------------------------------------
//!  2. map()

// let names = ["anubhav", "rahul", "aman"];


// let result=names.map((elem)=>{
//     return elem.toUpperCase()
// })

// console.log(result) //["ANUBHAV", "RAHUL", "AMAN"]




//? -------------------------------------------------



// let products = [

//   { name: "Laptop", price: 50000 },
//   { name: "Phone", price: 20000 },
// ];

// let result=products.map((elem)=>{

//   elem.discountPrice=elem.price-(elem.price*10/100)

//   return elem

// })

// console.log(result)






//? -------------------------------------------------
// ! 3. filter()

// let nums = [1,2,3,4,5,6,7,8];

// let ans=nums.filter((elem)=>{
//     return elem%2==0
// })


// console.log(ans)







//? -------------------------------------------------


// let users = [
//   { name: "Anubhav", active: true },
//   { name: "Rahul", active: false },
//   { name: "Aman", active: true },
// ];


// let result=users.filter((elem)=>{
// return elem.active===true

// }
// )
// console.log(result)








//? -------------------------------------------------
// ! 4. reduce()

// let nums = [10,20,30,40];



// let ans=nums.reduce((accum,elem)=>{

//     return accum+elem

// },0)

// console.log(ans)



//? -------------------------------------------------
// let fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
// let obj={}
// fruits.forEach((elem)=>{


//     if(obj.hasOwnProperty(elem)){

//         obj[elem]=obj[elem]+1
//     }
// else{
//     obj[elem]=1
// }


// })

// console.log(obj)



//? -------------------------------------------------


// let fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];


// let ans=fruits.reduce((accum,elem)=>{


//       accum[elem] = (accum[elem] || 0) + 1;

//     return accum;

// },{})

// console.log(ans)
//? -------------------------------------------------
// !5. find()

// let nums = [20, 35, 60, 80];

// let ans=nums.find((elem)=>{
//     return elem==60
// })
// console.log(ans)


//? -------------------------------------------------


// let users = [
//   { username: "rahul" },
//   { username: "admin" },
//   { username: "aman" }
// ];


// let result=users.find((elem)=>{
// return elem.username=="admin"

// })
// console.log(result)




//? -------------------------------------------------
// ! 6. findIndex()
// let nums = [10, 40, 90, 50];

// let ans=nums.findIndex((elem)=>{
//     return elem==90
// })

// console.log(ans) //2






//? -------------------------------------------------



// let students = [
//   { name: "A", marks: 90 },
//   { name: "B", marks: 30 },
//   { name: "C", marks: 70 },
// ];

// let stud=students.findIndex((elem)=>{

//     if(elem.marks<40){

//         return elem
//     }
// })

// console.log(stud)


//? -------------------------------------------------
// ! 7. some()

// let nums = [10, 20, -5, 40];

// let ans=nums.some((elem)=>{
//     return elem<0
// })

// console.log(ans)



//? -------------------------------------------------



// let products = [

//   { name: "Laptop", stock: 5 },
//   { name: "Phone", stock: 0 },


// ];

// let ans=products.some((elem)=>{
//     return elem.stock==0
// })


// console.log(ans)

//? -------------------------------------------------

// ! 8. every()


// let nums = [10, 20, 30, 40];

// let ans=nums.every((elem)=>{
//     return elem>0
// })

// console.log(ans)  // true



//? -------------------------------------------------

// let students = [
//   { name: "A", marks: 80 },
//   { name: "B", marks: 45 },
//   { name: "C", marks: 60 },
// ];

// let ans=students.every((elem)=>{

//     return elem.marks>=40
// })
// console.log(ans)










//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------
//? -------------------------------------------------