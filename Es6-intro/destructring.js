const products={name:'apple',price:750,model:'ios 18'}
console.log(products.name,products.model);
const price=32;

const {name, price:productPrice, model,camera='12Mpx'}={
    name:'apple',price:750,model:'ios 18',camera:
        '15Mpx'
};
console.log(name, productPrice, model,camera);
const numbers=[1,2,3,4,5];
const [one, two]=[1,2,3,4,5];
console.log(one,two);
const [first,second]=numbers;
console.log(first,second);

const products2={
    user_id:
        1,
        Name:'laptop',
        Price:50000,
        features:['ram','processor','monitor']
};
const {user_id:u, Name:n, Price:p, features:[ram, processor],Monitor="new"}=products2;
console.log(u,n,p,ram,processor,Monitor);

const users = [
  {name: "Rohan", age: 20}, 
  {name: "Rahim", age: 25},
  {name: "Karim", age: 30}
];
const [user1,user2,user3]=users;
console.log(user1);