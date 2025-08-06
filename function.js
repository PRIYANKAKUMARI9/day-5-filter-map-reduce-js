//function in js
//function is block of scope that write ones and use many time// function run when call


//function is many types

// 1.function declaration
function name(){
    console.log("priyanka function");   
}
name()

//2. (B) Function with Parameters

function add(a,b){//a,b is parameters
    console.log(a+b);  
}
add(2,8)// 2,8 arguments pass data

//3. (C) Function with Return Value

//  What is return?
// return is a keyword in JavaScript.

// It is used inside a function to send back a value to the place where the function was called.

// After return runs, the function stops immediately.

//when one time write return uske bad kuchh bhi likhte hai wo run nhi hota hai



function count(a,b){
    return a+b;
}
let result= count(12,12);
console.log(result);
console.log(result+10);


//4 // (D) Anonymous Function (No Name)


let cod=function(){
    console.log(" anonymous function"); 
}
cod()

//5 //  (E) Arrow Function (Short Syntax)

let hello=(a,b)=>{
    return a+b;
    
}
let hay=hello(22,22)
console.log("arrofunction =",hay);
