const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const taskCount = document.getElementById('taskCount');
const clearBtn = document.getElementById('clearCompleted');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function render() {
    todoList.innerHTML = todos.map((todo, i) => `
        <li class="todo-item ${todo.completed ? 'completed' : ''}">
            <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggle(${i})">
            <span>${todo.text}</span>
            <button class="delete-btn" onclick="remove(${i})">×</button>
        </li>
    `).join('');
    taskCount.textContent = `${todos.filter(t => !t.completed).length} tasks remaining`;
    localStorage.setItem('todos', JSON.stringify(todos));
}

todoForm.addEventListener('submit', e => {
    e.preventDefault();
    if (todoInput.value.trim()) {
        todos.push({ text: todoInput.value.trim(), completed: false });
        todoInput.value = '';
        render();
    }
});

function toggle(i) { todos[i].completed = !todos[i].completed; render(); }
function remove(i) { todos.splice(i, 1); render(); }

clearBtn.addEventListener('click', () => {
    todos = todos.filter(t => !t.completed);
    render();
});

render();
