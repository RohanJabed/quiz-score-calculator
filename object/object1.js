const computer={
    brand:"Dell",
    price:800,
    colour:"black",
    isNew:true,
    event:["launch","sale","discount"],
    specs:{
        processor:"i7",
        ram:"16GB",
        storage:"512GB SSD"
    },
    unique:{
        id:12345,
        result:{
            status:"active",
            score:95
        }
    }
}
// const keys=Object.keys(computer); // key use kora hoy objeect er sob key pabar jonno
// console.log(keys);
// console.log(computer);
// const values=Object.values(computer); // value use kora hoy object er sob value pabar jonno
// console.log(values);
// const entries=Object.entries(computer); // entries use kora hoy object er sob key-value pair pabar jonno as array of arrays
// console.log(entries);

console.log(computer.unique.result.status); 
console.log(computer["specs"]["processor"]);
computer.event[1]="clearance";
console.log(computer.event);

delete computer.price;
console.log(computer);
console.log(computer["unique"].result.status);