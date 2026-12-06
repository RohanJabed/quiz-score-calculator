const mobile={
    brand:"Apple",
    price:999,
    colour:"silver",
    isNew:true,
    features:["touchscreen","faceID","wireless charging"],
};
// for of use kora hoy array er jonno
// for in use kora hoy object er jonno
// for(const key in mobile){
//     // console.log(`${key}: ${mobile[key]}`);
//     console.log(key);
//     console.log(mobile[key]);
// }
const mobileKeys=Object.keys(mobile); // array return kore jekhane object er sob key thake
// console.log(mobileKeys);
for(const key of mobileKeys){
    console.log(key,":", mobile[key]);
}