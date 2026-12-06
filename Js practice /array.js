// array methods 
//push(), pop(), shift(), unshift(),toString()
//push() array er last er element add kora element
//pop() delete items form the last and return vitore kisu lekha lage na
// original array te change hoy 
//toString() array ke string e convert kore
//shift() array er first element ke delete kore and return kore
//unshift() array er first e element add kore
// concat() 2 ta array ke combine kore
let array=[
    "rohan",
    "sharma",
    22,
    true
]
let arr=[
    "js",
    "python"
]
// console.log(array.concat(arr))
//splice(
// The splice() method adds/removes items to/from an array, and returns the removed item(s).
// The splice() method overwrites the original array.
// syntax array.splice(start, deleteCount, item1, item2, ..., itemX)) 
array.splice(1, 0, "javascript", "py"); // add element in index 1
console.log(array); // shows the updated array
array.splice(1, 2);// 1 number index theke sure and 2 ta element remove 1 thake suru setao remove er porer tao 
 console.log(array)
 array.splice(1,1,"html")// 1 number index theke 1 ta element remove koro and oi place a html add koro

console.log(array)
 array.splice(1, 1, "js", "css")// 1 number index theke 1 ta element remove koro and oi place a html and css add koro

 console.log(array)
 array.splice(1,0,"rohan","rayhan","tanni")
 console.log(array)
 //filter method 
 





