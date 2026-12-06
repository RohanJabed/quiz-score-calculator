add(10,20);
function add(num1,num2){
    const sum=num1+num2;
    console.log(sum);
}

// function expression
const add1=function(num3,num4){
      const sum=num3+num4;
      return sum;
         
}
console.log(add1(10,10));

const add2=(num1,num2)=>num1+num2; // arrow function e return kora lage na
console.log(add2(1,2));