// js is a dynamically typed language 
// js runtime e change kore fele 
// case sensitive 
// let cant re-declear but can do update , bock scope variable 
// const cant re-declear and cant update, block scope varibale
// var can re-declear and also update , global scope variable
const product=[
    {
        id:1,
        name:'laptop',
        price:45000 // eitake arry of object bole array er vitore object 
    },
    {
        id:2,
        name:'phone',
        price:35000
    }
] 
const products={
    name:'laptop',
    price:45000,
    color:'black' // eita ekta object 

}
console.log(typeof products["color"]) // variable er type janar jonno 
console.log(products.name && products.price)  
//unary oparetors
//a+=1;

// ==   → Value check → compare
// ===  → Value + data Type check → compare

// alert('hello')-> ekta pop up dey 

// let name= prompt("what is your name?:");
// console.log(name);
// let Name = prompt("what is your name?:"); // taking input 

for(let i=0;i<5;i++){
    console.log("rohan is the master of js");
}
let str="rohan"
for (const i of str) { // array and string er jonno help kore  sob character part by part print kore
    console.log(i)
}
const object = { a: 1, b: 2, c: 3 };
for (const key in object) { //objects and array er jonno use hoy 
    console.log(key, object[key])
    
}
//templete literals
let specialString= `this is a special string`
console.log("the price of the product is",product.name,"the price is",product.price);
console.log(`the price of ${products.name} is ${products.price}`); //
console.log(specialString.toUpperCase())
console.log(specialString.slice(0,)) // 0 theke 3 porjonto character dibe
console.log(specialString.replace("special","powerful"))
console.log(specialString.split("t")) // space er por por word gulo alada kore dey
console.log(specialString.concat(" this", " sharma"))
console.log(specialString.charAt(2)) // index element 
console.log(specialString.indexOf('s')) // index number
console.log(specialString.trim()) // samne pichone white space remove kore dey majkhaner gula dey na

