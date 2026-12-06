document.getElementById("Button-update-title")
.addEventListener("click", function () {
    document.getElementById("title").innerText = "hello there";
})

document.getElementById("user-button")
.addEventListener('click',function(){
    document.getElementById("user-id").innerText="User Added";
})

document.getElementById("upadate-name")
.addEventListener('click', function () {
     const upadateName=document.getElementById('input-name');
     document.getElementById("name").innerText=upadateName.value;
})
