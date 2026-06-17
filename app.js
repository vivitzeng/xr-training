document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todoForm');
    const todoInput = document.getElementById('todoInput');
    const todoList = document.getElementById('todoList');
    const totalCount = document.getElementById('totalCount');
    const completedCount = document.getElementById('completedCount');
    const pendingCount = document.getElementById('pendingCount');
    const apiStatus = document.getElementById('apiStatus');
    const loadingSpinner = document.getElementById('loadingSpinner');

    // Update API status to show we are using Local Storage
    if (apiStatus) {
        const dot = apiStatus.querySelector('.status-dot');
        const text = apiStatus.querySelector('.status-text');
        if (dot && text) {
            dot.className = 'status-dot online';
            text.textContent = 'Local Mode (No API)';
        }
    }

    // Hide spinner
    if (loadingSpinner) {
        loadingSpinner.style.display = 'none';
    }

    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    function updateStats() {
        const total = todos.length;
        const completed = todos.filter(t => t.completed).length;
        const pending = total - completed;

        totalCount.textContent = total;
        completedCount.textContent = completed;
        pendingCount.textContent = pending;
    }

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
        updateStats();
    }

    function renderTodos() {
        todoList.innerHTML = '';
        todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <span class="todo-text">${todo.text}</span>
                <div class="todo-actions">
                    <button class="complete-btn" onclick="toggleTodo(${index})">
                        <i class="fa-solid ${todo.completed ? 'fa-rotate-left' : 'fa-check'}"></i>
                    </button>
                    <button class="delete-btn" onclick="deleteTodo(${index})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;
            todoList.appendChild(li);
        });
        updateStats();
    }

    window.toggleTodo = (index) => {
        todos[index].completed = !todos[index].completed;
        saveTodos();
        renderTodos();
    };

    window.deleteTodo = (index) => {
        todos.splice(index, 1);
        saveTodos();
        renderTodos();
    };

    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text) {
            todos.push({ text, completed: false });
            saveTodos();
            renderTodos();
            todoInput.value = '';
        }
    });

    renderTodos();
});
