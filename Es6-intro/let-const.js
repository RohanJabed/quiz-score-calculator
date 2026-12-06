function name(first,last=''){
    let fullName=first+" "+last;
    console.log(fullName);
}
name('Rohan','Jabed');
/*string='';
number=0--->add;
number=1--->multiply;
boolean=false;
array=[];
object={}
*/
const name="rohan";
const last='jabed';
const ful=`my full name is ${name} and last name is ${last}`;
const giveMoney=`your total due money is: ${(10*20)+500}`
console.log(ful);
console.log(giveMoney);
function details(Name,description,price){
    const div=`<div class=new>
                <h2>${Name}</h2>
                <p>${description}</p>
                <p> my price is ${price}</p>
                </div>
                `;
                console.log(div);
}
details("rohan",'my god is Allah and i believe him', 1200)
