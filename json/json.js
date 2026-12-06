
const loadData=()=>{
    fetch('https://jsonplaceholder.typicode.com/posts/1')
    //promise of response 
        .then((response) => response.json())
    //promise of json Data
        .then((json) => console.log(json));
}








// const person={
//     name:"rohan",
//     description:"learner",
//     isReach:false,
//     income:300,
//     friends:["rayhan","tanni","maruf"],
// };
// console.log(person, typeof person)
// const personString=JSON.stringify(person)
// console.log(personString,typeof personString)
// const parJSON=JSON.parse(personString);
// console.log(parJSON, typeof parJSON);
