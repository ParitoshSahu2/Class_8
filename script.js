// keywords-:Its reserved word whihc can not use for variable/function/class naming
//variable-:Its a container which hold some value. 
//there are 3 way to define variable ->let, const and var 
// Rules of creating variable/function/class
// varibale name alsyas with alphabets and underscore


//let and var ke case me variable create karne ke time value de sakte hai or nhi bhi de sakte and
// or jo bhi variable var ya let se bane hai unko reinitializwe kar sakte hai
// let x = 10;
// console.log(x)
// x = 90
// console.log(x)
// // let y;
// // console.log(y)
// // var x1=10;
// // console.log(x1)
// var x2;
// console.log(x2)
// x2 = 100;
// console.log(x2)


// const x1;// you must assign x1 with some value 
// const x=10;
// console.log(x)
// x=100// it donot allow initialization

//check the data tyoe of a variable we use typeof() opertor

// type coercion-> Js used the concept of dynamic binding( that means converting one two another type automatically)i.endsWith(searchString, endPosition)
// know as type coercion

// let x = 10;
// console.log(typeof x)
// x = "Kamal"
// console.log(typeof x)
// x = true
// console.log(typeof (x)) 

// scoping-> Life time of a variable, function and class.
//block scope ex->

// {
//     let x = 10;
//     const y = 28;
//     console.log(x, y)
// }

// console.log("You are trying to access x and y that is made via let and const",x,y)// generate an error

// function scope -> a variable which is define via var that can access inside the block which is the part of function


// function Greet() {
//     let M = 897;
//     console.log(M)
//     {
//         let num = 1000;// block scope-> block scope variable can not access outside the function if they made via let const 
//         var value = 89;// function scope 
//         console.log(M)
//     }
//     console.log(value)


// }
// Greet();

// global scope-> any variable which define at the root level(top of the program) can access anywhere in the program
// debugger;
// system="tod denge"
// // let x=100;// here x made as a global 
// let x1=8334;
// {
//     // let x1=89;
//     console.log(x1)
//     // console.log(x)// we can access inside block
// }

// console.log(print)// you are doing hoisting

// print()
// function print(){
//     // let x=90
//     // var ttt=28924;
//     // let y=908;
//     // console.log(y)
//     console.log(x)

//     {
//         //  x=90
//          var x=90
//         // console.log(x)
//     }
//     console.log(x)
// }
// // print();//function calling 
// // console.log(ttt)

// console.log(print)
// tamater=10
// console.log(tamater)
// let tamater=10;
// console.log(x)
// var x=90875 s
let a=10;
{
    console.log(a)
    let a=90
}