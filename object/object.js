const bottle={ //object declaration 
    brand:"apple",
    price:45,
    colour:"white",
    isCleaned:false
}
//object is a non-primitive data type that allows us to store multiple values in a single variable as key-value pairs.
const Subject={
    name:"maths",
    teacher:"rohan jabed",
    examDate:"26-06-2024",
    chapter:["first","second","third","fourth"],
    exams:{
        name:"final exam",
        marks:100
    }

}
// console.log(Subject);
// console.log(Subject.chapter[2]);
// console.log(Subject.exams);
// console.log(Subject["chapter"]);
// Subject["exams"]=["mid-term","final"]; 
// console.log(Subject["exams"]);
// console.log(Subject["teacher"]);
// console.log(Subject["rohan jabed"]); //undefined because there is no key with this name
const userInput="hello";
Subject[userInput]="welcome to maths class"; //dynamic way to add property to object using variable
console.log(Subject[userInput]); //dynamic way to access object property using variable