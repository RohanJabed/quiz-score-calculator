// const number=45;
// function fanOffKor(){
//     console.log("The fan is off now.");
// }
// console.log("the number is:",number,fanOffKor());

function swap(obj) {
    let temp = obj.age;
    obj.age = obj.income;
    obj.income = temp;
    console.log("inside function:",obj);
    return obj;
}

let newObject={
    name:"john",
    age:25,
    income:50000
}

swap(newObject);
console.log(newObject);


// function add(num1,num2){
//     let temp=0;
//    temp=num1;
//    num1=num2;
//    num2=temp;

//   return [num1,num2];
// }

// const number=300;
// const num=200;
// console.log("the result is:",add(number,num));
// console.log("after function call:--------------------");
// console.log("the number is:",number,num);

