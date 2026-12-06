const prince={
    name:'rohan',
    age:23,
    wife:'lima',
    1:'dot',
    'chile_name':"best"
    
    
};
for(const property in prince){
    // console.log(property); // loop korle console korle key er value dekhay sudhu 
    const value= prince[property]; // ekhn valu store hoiteche
    console.log(property,value); 
}
