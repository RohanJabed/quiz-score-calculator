const { createContext, useState } = require("react");

function Person(name){
    this.name=name;
}
Person.prototype.sayHello=function(){
    return "Hello,"+this.name;
}
p1=new Person("Alice");
p2=new Person("Bob");
console.log(p1.sayHello());
console.log(p2.sayHello());

