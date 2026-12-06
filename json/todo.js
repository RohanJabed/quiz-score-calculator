const loadData = async () => {
    const url = "https://jsonplaceholder.typicode.com/todos";
    const res = await fetch(url);
    const data =await res.json();
    displayTodo(data);
};
const displayTodo = (todos) => {
    //    console.log(todos);
    const todoContainer = document.getElementById('todo-container');
    todoContainer.innerHTML = "";
    todos.forEach(todo => {
        console.log(todo)
        const todoDiv = document.createElement('div');
        todoDiv.innerHTML = `
        <div class=todo-card> 
         <h3>${todo.title}</h3>
        <p>User: ${todo.userId}</p>
        <p>Status: ${todo.completed == true ? `<i class="fa-regular fa-square-check"></i>` :
                `<i class="fa-solid fa-square-check"></i>`
            } </p>
        </div>
     
        `
        todoContainer.appendChild(todoDiv);
    })

}

loadData();