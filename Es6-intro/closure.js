function counter(owner){
    let counter=0;
    function increment() {
        counter+=1;
        console.log("the value of count:",counter,owner)
    }
    return increment;
}
const counter1=counter('Rohan');
console.log(counter1);
counter1();
counter1();
counter1();
const counter2=counter("rayhan");
counter2();
counter2();
