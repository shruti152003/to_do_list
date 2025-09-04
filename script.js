document.getElementById('todo-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const input = document.getElementById('todo-input');
    const value = input.value.trim();
    if (value) {
        addTodo(value);
        input.value = '';
    }
});

function addTodo(task) {
    const list = document.getElementById('todo-list');
    const li = document.createElement('li');
    li.textContent = task;
    const btn = document.createElement('button');
    btn.textContent = 'Delete';
    btn.className = 'delete-btn';
    btn.onclick = function() {
        list.removeChild(li);
    };
    li.appendChild(btn);
    list.appendChild(li);
}
