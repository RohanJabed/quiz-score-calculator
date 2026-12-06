function makeYellow() {
    document.body.style.backgroundColor = "Yellow";
    document.getElementById("click").style.color = "red";
    document.getElementById("click").style.backgroundColor = "Green";
    const click = document.getElementById("click");
    click.onclick = function makeYellow() {

    }
}
const clickGreen=document.getElementById("clickGreen").addEventListener('click',
    function makeGreen(){
        document.body.style.backgroundColor="Green";
    }
)

