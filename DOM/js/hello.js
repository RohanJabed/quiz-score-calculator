// const newlist=document.createElement("li");
// newlist.innerText="new item";
// document.getElementById("myList").appendChild(newlist);
// newlist.style.color="red";
const paretNode = document.getElementById("main-id");
const childNode = document.createElement("section");
const h1=document.createElement("h1");
h1.innerText="this is newly created";
childNode.appendChild(h1);
const ul=document.createElement("ul");
childNode.appendChild(ul);
const li=document.createElement("li");
li.innerText="Hi ami am learning Dom";
ul.appendChild(li);
childNode.setAttribute("id","child-id");//ekta tag er id, class set kora jabe eivebe
paretNode.appendChild(childNode);

const newChild=document.createElement("section");
newChild.innerHTML=`
<h1>the dooms day</h1>
<ul>
   <li>Avengers</li>
   <li>Spiderman</li>
   <li>Ironman</li>
</ul>

`
paretNode.appendChild(newChild);
