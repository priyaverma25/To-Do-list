console.log("JavaScript Connected");

// Select Dom Elements

const  input = document.querySelector('#new-todo');
const  button = document.querySelector('#add-btn');
const  list = document.querySelector('#Todo-List');


//  Try to load saved todo from localStorage
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

function saveTodo() {
    // Save the current todo list to localStorage
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Create a dom node for a todo object an append it do the list
function createTodoElement(todo, index) {
   const li = document.createElement('li');

    // checkbox to toggle completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener('change', ()=>{
        todo.completed = checkbox.checked;

        //  Todo: Visual feedback:  for completed todo
         textSpan.style.textDecoration =  todo.completed ? 'line-through' : 'none';
         saveTodo();
    })

    // Text of the todo
    const textSpan = document.createElement('span');
    textSpan.textContent = todo.text; 
    textSpan.style.margin = '0 8px';
    if(todo.completed){
        textSpan.style.textDecoration = 'line-through';

    }
        // Add double-click event to edit the todo text
        textSpan.addEventListener("dblclick", ()=>{
            const newText = prompt("Edit todo", todo.text);
            if(newText !== null){
                todo.text = newText.trim();
                textSpan.textContent = todo.text;
                saveTodo();
            }
        });

        // Delete button to remove the todo
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', ()=>{
            todos.splice(index, 1);
            render();
            saveTodo();
        })

        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(deleteButton);
        return li;
    
}

// Render the whole todo list from todos array
function render(){
    list.innerHTML = '';

    // Recreate each item
    todos.forEach((todo, index) => {
        const node = createTodoElement(todo, index);
        list.appendChild(node)
    });
}

function addTodo() {
    const todoText = input.value.trim();
    if (!todoText) {
        return;  
    }

    // Push a new todo object  
    todos.push({ text: todoText, completed: false });
    input.value = '';
    render()
    saveTodo();
}
button.addEventListener('click', addTodo);
render();