// Toggle between login and register forms
function toggleForms() {
    document.getElementById('loginForm').classList.toggle('active');
    document.getElementById('registerForm').classList.toggle('active');
}

// Handle Registration
function handleRegister() {
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value.trim();
    const confirm = document.getElementById('registerConfirm').value.trim();

    if (!email || !password || !confirm) {
        alert('Please fill in all fields');
        return;
    }

    if (password !== confirm) {
        alert('Passwords do not match');
        return;
    }

    if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || {};
    
    if (users[email]) {
        alert('Email already registered');
        return;
    }

    users[email] = password;
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful! Please login.');
    document.getElementById('registerEmail').value = '';
    document.getElementById('registerPassword').value = '';
    document.getElementById('registerConfirm').value = '';
    toggleForms();
}

// Handle Login
function handleLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || {};

    if (!users[email] || users[email] !== password) {
        alert('Invalid email or password');
        return;
    }

    localStorage.setItem('currentUser', email);
    showTodoPage();
}

// Show Todo Page
function showTodoPage() {
    document.getElementById('authPage').classList.add('hidden');
    document.getElementById('todoPage').classList.remove('hidden');
    document.getElementById('userEmail').textContent = localStorage.getItem('currentUser');
    loadTodos();
}

// Handle Logout
function handleLogout() {
    localStorage.removeItem('currentUser');
    document.getElementById('todoPage').classList.add('hidden');
    document.getElementById('authPage').classList.remove('hidden');
    
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
    document.getElementById('registerEmail').value = '';
    document.getElementById('registerPassword').value = '';
    document.getElementById('registerConfirm').value = '';
    document.getElementById('todoTitle').value = '';
    document.getElementById('todoDescription').value = '';
    document.getElementById('todoList').innerHTML = '';
    
    document.getElementById('loginForm').classList.add('active');
    document.getElementById('registerForm').classList.remove('active');
}

// Add Todo
function addTodo() {
    const title = document.getElementById('todoTitle').value.trim();
    const description = document.getElementById('todoDescription').value.trim();

    if (!title || !description) {
        alert('Please fill in both title and description');
        return;
    }

    const currentUser = localStorage.getItem('currentUser');
    const todos = JSON.parse(localStorage.getItem(`todos_${currentUser}`)) || [];

    todos.push({
        id: Date.now(),
        title: title,
        description: description,
        completed: false
    });

    localStorage.setItem(`todos_${currentUser}`, JSON.stringify(todos));
    document.getElementById('todoTitle').value = '';
    document.getElementById('todoDescription').value = '';
    loadTodos();
}

// Load Todos
function loadTodos() {
    const currentUser = localStorage.getItem('currentUser');
    const todos = JSON.parse(localStorage.getItem(`todos_${currentUser}`)) || [];
    const todoList = document.getElementById('todoList');

    todoList.innerHTML = todos.map(todo => `
        <li class="todo-item ${todo.completed ? 'completed' : ''}">
            <div class="todo-text-content">
                <div class="todo-title">${todo.title}</div>
                <div class="todo-text-description">${todo.description}</div>
            </div>
            <div class="button-group">
                <button class="complete-btn" onclick="toggleTodo(${todo.id})">
                    ${todo.completed ? 'Undo' : 'Done'}
                </button>
                <button class="delete-btn" onclick="deleteTodo(${todo.id})">Delete</button>
            </div>
        </li>
    `).join('');
}

// Toggle Todo Completion
function toggleTodo(id) {
    const currentUser = localStorage.getItem('currentUser');
    const todos = JSON.parse(localStorage.getItem(`todos_${currentUser}`)) || [];
    const todo = todos.find(t => t.id === id);

    if (todo) {
        todo.completed = !todo.completed;
        localStorage.setItem(`todos_${currentUser}`, JSON.stringify(todos));
        loadTodos();
    }
}

// Delete Todo
function deleteTodo(id) {
    const currentUser = localStorage.getItem('currentUser');
    let todos = JSON.parse(localStorage.getItem(`todos_${currentUser}`)) || [];
    todos = todos.filter(t => t.id !== id);
    localStorage.setItem(`todos_${currentUser}`, JSON.stringify(todos));
    loadTodos();
}

// Check if user is already logged in
window.addEventListener('load', () => {
    if (localStorage.getItem('currentUser')) {
        showTodoPage();
    }
});

