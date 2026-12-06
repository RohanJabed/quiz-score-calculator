// let text = "hello rohan";
// let split = text.split("");
// console.log(split);
// let sum;
// for (let spl of split) {
//     spl = split.join("");
//     sum=spl;
// }
// console.log(sum);

// let x=12;
// let y=23;
// sum=(x+y)
// console.log(sum);

// let x="12.33";
// // console.log(x.toFixed(0));
// console.log(Number(x));
// console.log(parseInt(x));
// console.log(parseFloat(x));


const obj={
    name:"rohan",
    age: 24,
    caller:function(){
     return this.age;
}
};
console.log(obj.caller());

//  const hello=()=>"hello world";
// console.log(hello());
let arr=[1,2,3,4];
console.log( Array.isArray(arr));



const person = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  fullName: function() {
    return this.firstName + " " + this.lastName;
  }
};
console.log(person.fullName());