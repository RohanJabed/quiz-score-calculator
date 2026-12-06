const district=`    Dhaka Is The Best`;
console.log(district);
console.log(district.length);
//-----------------------------------//
let dis=[12,13,14,15,16];
console.log(dis);
for(let i=0;i<dis.length;i++){
    console.log(dis[i]);
}
console.log(dis.includes(13));
dis.push(17);
console.log(dis);
dis.pop();
console.log(dis);   
dis.shift();
console.log(dis);
dis.unshift(11);
console.log(dis);
if(district.includes("f")){
    console.log("exists");
}
else{
    console.log("no");

}
console.log(district.toLocaleLowerCase());
console.log(district.trim());