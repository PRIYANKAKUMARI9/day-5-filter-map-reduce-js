//Project 1: Add Two Numbers

function count(a,b){
   return a+b;
}
let countValue=count(11,5)
console.log("a,b=",countValue);


//Project 2: Check Even or Odd

function check(n){
    if (n%2==0){
        console.log("even number");
        
    }
    else{
        console.log("odd number");    
    }
}

check(2)

// same in return

function num(n){
     if(n%2 === 0){
        return "even number"
     }
     else{
        return "odd number"
     }
}

console.log(num(31))

// Project 3: Find the Maximum Number

function max(x,y){
   return (x>y)?x :y;
}

let maxadd=max(2,4)
console.log(maxadd);

//Project 4: Reverse a String

function fname(str){
   return str.split("").reverse().join("");
}

console.log(fname("priyankaJI"));


//Function returns the smallest number in an array.

function small(num){
    let assumeSmall=[0];
  for(let i=0; i<num.lenght; i++){
    if (num[i] < assumeSmall){
        assumeSmall =num[i]
    }
  }
  return assumeSmall
}

console.log(small([2,3,5,9,0,1]));
