function myFunction(p1, p2) {
    return p1 * p2;
}

console.log(myFunction(4, 3));

const arrowSum = (p1, p2) => {
    return p1 + p2;
}

console.log(arrowSum(5, 6))

const arr = () => {
    console.log("hello")
}
arr()
// forEach loop 
let ar = [1, 2, 4, 5, 6]
ar.forEach(function pr(element) {
    console.log(element * element)
})
ar.forEach((element) => { // only for arrays 
    console.log(element)
})

//filter method
let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let ardr = num.filter((vea) => {
    return vea > 5;
})

console.log(ardr)

// reduce 
const ary=[1,2,3,4,5,6,7]
const kl=ary.reduce((previousValue, CurrentValue)=>{
    return previousValue+CurrentValue;
})
console.log(kl)

