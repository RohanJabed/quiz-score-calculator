const loadPost = () => {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    fetch(url)
        .then(res => res.json())
        .then(data => {
            // console.log(data);
            displayPost(data);
        });
}
// const displayPost = (post) => {
//     // 1. get the container

//     const postContainer = document.getElementById('post-container');
//     // console.log(postContainer);
//     postContainer.innerHTML='';
//    
// console.log(post);
//     // for(let i=0;i<post.length;i++){
//     //     console.log(post[i]);
//     // }

//     // for(const posts of post ){
//     //     console.log(posts);
//     // }

//     // array of object receive 
//     post.forEach(post => {
//         // console.log(post.title);
//         // 2. create HTML element
//         const li = document.createElement('li');
//         li.innerText = post.title
//         //  console.log(li);

//         // 3. add li into post-container
//         postContainer.appendChild(li);
//     })

// }

const displayPost =(post)=>{
    
    post.forEach(post => {
        const postCard = document.createElement('div');
        const postContainer = document.getElementById("post-container");
    postCard.innerHTML = `<div class="post-card">
            <h1>${post.title}}</h1>
            <p>${post.body}</p>
        </div>`;
         postContainer.appendChild(postCard);
    })
}
loadPost();