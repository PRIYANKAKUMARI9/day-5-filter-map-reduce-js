// Filter() -- filter is used filter in the element array  base on condition //

//filter in simple word agr koie numbers hai usme se jo 6,8 number jitna hai wahi dega 
//filter create new new array // not change original value //filter gave true false

//syntax :===   .filter(function(){   })


//Example 1: Filter even numbers

// let num=[2,3,,6,8,80,66,34,21,13]

// let evennum=num.filter(function(n){
//     return  n%2==0;
// })

// console.log(`${num} Even number = ${evennum}`);





//Example 2: Filter names longer than 3 letters

// let nam=["ram","priyanka","kum","anu","privev","vivpri","na"]

// let longer=nam.filter(function(n){
//     return n.length >3;
// })

// console.log(`${nam} >3 == ${longer}`);




//Example 3: Filter numbers greater than 10

// let num=[1,3,3,55,66,23,3,4,78,89,90,0,2,4,5]

// let max=num.filter(function(n){
//     return n>10
// })

// console.log(`${num} 10 se bada number = ${max}=${max.length}`);




//4. Filter Names Starting with “p”

let nam=["priyanka","vivek","radha","code","pro"]

let pname=nam.filter(function(n){
    return n[0] === "p";
})

console.log("p wale name =",pname);
