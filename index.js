const elForm = document.querySelector('.input-form');
const elInput = document.querySelector('#todo-input');
const elList = document.querySelector('#todo-list');

let todos = [];
let editId = null;

function fetchTodos(params) {
    elList.innerHTML = '';
    for (let i of params) {
        render(i);
    }
}

function deleteTodo(arr, id) {
    todos = arr.filter(todo => todo.id != id);
    fetchTodos(todos);
}

function render(params) {
    let addLi = document.createElement('li');
    let addSpan = document.createElement('span');
    let addDiv = document.createElement('div');
    let addEditBtn = document.createElement('button');
    let addDelBtn = document.createElement('button');

    addLi.className = 'todo-item';
    addSpan.className = 'task-text';
    addDiv.classList = 'task-div';
    addEditBtn.className = 'complete-button';
    addDelBtn.className = 'delete-button';

    addSpan.textContent = params.text;
    addEditBtn.textContent = 'Edit';
    addDelBtn.textContent = 'Delete';

    addEditBtn.dataset.id = params.id;
    addDelBtn.dataset.id = params.id;

    addDiv.append(addEditBtn, addDelBtn)
    addLi.append(addSpan, addDiv);
    elList.appendChild(addLi);
}

elForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let text = elInput.value.trim();
    if (!text) return;

    if (editId) {
        todos = todos.map(todo =>
            todo.id == editId ? { ...todo, text } : todo
        );
        editId = null;
    } else {
        let todo = {
            id: todos.length ? todos.at(-1).id + 1 : 1,
            text
        }
        todos.push(todo);
    }

    elInput.value = '';
    fetchTodos(todos);
});

elList.addEventListener("click", (e) => {
    if (e.target.classList.contains('delete-button')) {
        let id = e.target.dataset.id;
        deleteTodo(todos, id);
    }

    if (e.target.classList.contains('complete-button')) {
        let id = e.target.dataset.id;
        let todo = todos.find(t => t.id == id);
        if (todo) {
            elInput.value = todo.text;
            elInput.focus();
            editId = id;
        }
    }
});