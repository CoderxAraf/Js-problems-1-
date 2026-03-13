let num1 = 4;
let num2 = 3;
let result ;

if (num1>num2){
  result = num1 * 2 ;
}

else{
  result = num2 - num1 ;
}

// console.log(result);

// **THIS WITH TERNARY OPERATOR

result = num1 > num2 ? num1*2 : num2 - num1;

console.log(result);