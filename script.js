const STORAGE_KEY = 'todo_list_items_v1';

const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const errorMsg = document.querySelector('#error-msg');
const todoList = document.querySelector('#todo-list');

let todos = loadTodos();

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Gagal membaca data dari localStorage:', err);
    return [];
  }
}

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (err) {
    console.error('Gagal menyimpan data ke localStorage:', err);
  }
}

function addTodo(text) {
  const newTodo = {
    id: Date.now(),
    text,
    completed: false,
  };
  todos.push(newTodo);
  saveTodos();
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
}

function renderTodos() {
  todoList.innerHTML = '';

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    if (todo.completed) {
      li.classList.add('completed');
    }

    const label = document.createElement('label');
    label.className = 'todo-label';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => {
      toggleTodo(todo.id);
      renderTodos();
    });

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Hapus';
    deleteBtn.addEventListener('click', () => {
      deleteTodo(todo.id);
      renderTodos();
    });

    label.append(checkbox, span);
    li.append(label, deleteBtn);
    todoList.append(li);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    errorMsg.textContent = 'Tugas tidak boleh kosong!';
    input.focus();
    return;
  }

  errorMsg.textContent = '';
  addTodo(text);
  renderTodos();

  input.value = '';
  input.focus();
});

input.addEventListener('input', () => {
  if (errorMsg.textContent && input.value.trim()) {
    errorMsg.textContent = '';
  }
});

renderTodos();