const king={
    name:'Alauddin',
    age:85,
    wife:'Nasima Banu',
    child:'lutfar rhaman'
}
console.log(Object.keys(king));
console.log(Object.values(king));
console.log(Object.entries(king)); // array of array  array r moddhe array
// Object.freeze(king); // freeze use korle kisui kaj kore na
Object.seal(king); //seal use korle just value modify kora jay baki kisu kaj kore na 
king.age=100; // update kora hocche 
delete king.age; // delete kora hocche 
console.log(king);
