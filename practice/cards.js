const count = document.querySelector('.count');

function Count() {

    count.innerText = Number(count.innerText) + 1;
    if (count.innerText > 1) {
        const sum = 3;
        count.innerText = sum - count.innerText;
        console.log("clicked");

    }
}
function lesscount() {
  
     if (count.innerText == 1) {
        count.innerText = Number(count.innerText) - 1;
    }
}

const bttn = document.getElementById("btn")
bttn.addEventListener('click', function () {
    bttn.innerText = "selected";

    Count();


});

const cln = document.querySelector('.cancel')
cln.addEventListener('click', function () {

    if (bttn.innerText == "selected") {
        bttn.innerText = "view"
    }
    lesscount();
})



document.getElementById("delete").addEventListener("click", function () {

    const card = document.getElementById("card");
    const deleteSection = document.getElementById("delete-card");
    const newdiv = document.createElement('div');
    newdiv.classList.add("bg-red-200", "shadow-lg", "rounded-xl", "p-6", "w-80");
    newdiv.innerHTML = `
     
        <div class="bg-red-200 rounded p-5">
            <h2 class="text-xl font-bold mb-2 text-red-700">
                Deleted
            </h2>
            <p class="text-gray-700 text-sm">
                This card has been moved to deleted section.
            </p>
        </div>
    `;

    deleteSection.appendChild(newdiv);
    card.remove();
    lesscount();

});