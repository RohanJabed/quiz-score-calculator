document.getElementById("btn-post-comment")
    .addEventListener('click', function () {
        const commentBox=document.getElementById("comment");
        const newComment=commentBox.value;
        const commentDiv=document.getElementById("commentDiv");
        const p=document.createElement("p");
        p.innerText=newComment;
        p.classList.add("commentCls")
        commentDiv.appendChild(p);
        commentBox.value=""

    })