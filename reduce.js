// reduce()  :-- reduce return single value in new array
//it take ywo parameter accumulating,current
//accumulating means starting point
//current :- current element in array 
//reduce() :- is use for calculate to tal number,max/min/product/avg

// syntax:-  

// .reduce(function(accumulating,current,index,array){
//   })




//1. Sum of Array Numbers

// let num =[1,2,3,4,5,10];
// let sum=num.reduce(function(acc,cur){
//     return acc+cur
// })

// console.log(`${num} = ${sum}`);




// 3. Find Maximum Number

// let num=[2,4,878,5,6,7,789,9,434,565,6,879,898,3367,687,4545,332]

// let mx=num.reduce(function(acc,curr){
//     return (acc>curr)?acc:curr;
// })

// console.log(`${num} MAX= ${mx}`);




//4. Find Minimum Number

// let num=[1322,8734,9866,899,6789,7898,879,208,965,]

// let small=num.reduce(function(max,small){
//     return (max<small)?max:small;
// })

// console.log(`${num} small= ${small}`);




//5. Calculate Average of Numbers
let num=[19,90,73,84]

let sum=num.reduce(function(acc ,curr){
    return acc+curr;
},0)

let avg=sum/num.length

console.log(`${num} AVG= ${avg}`);
