//Map() is use change har ak element into new value//map is used t transform each element into new value
//return value in array//oriaginal arrya ko change nhi karta hai

//array.map(function()){
//      do some work here
//  }

//why use:- to transform each and  every element into new array

//Example 1: Multiply each number by 2

// let arr=[1,2,3,4]
// let result=arr.map(function(num){
//     return num*2;
// })

// console.log(arr);
// console.log(result);


//Example 2: Square Each Number

// let n=[2,3,4]

// let resultn=n.map(function(num){
//     return num*num;
// })

// console.log(resultn);
// console.log(n);



//Example 3: Convert Strings to Uppercase

// let str=["pri","code","python","css"]

// let uppercase=str.map(function(num){
//     return num.toUpperCase();
// })

// console.log(uppercase);
// console.log(str);




//Example 4: Add ₹ Symbol to Prices

// let price=[200,400,800]

// let Symbol=price.map(function(num){
//     return "₹" + num;
// })

// console.log(price);
// console.log(Symbol);






//Example 5: Calculate String Lengths

// let nam=["priyanka","vivek","anurag","pinki"]

// let nameLength=nam.map(function(n){
//     return n.length;
// })

// console.log(`${nam} lenght all = ${nameLength}`);

let nam=["priyanka","vivek","anurag","pinki"]

let nameLength=nam.map(function(n){
    return n + "(" +n.length +")";
})

console.log(`${nam} lenght all = ${nameLength}`);








