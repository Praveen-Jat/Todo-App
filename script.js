const todoInput = document.getElementById("todo-input");
const addTodoBtn = document.getElementById("add-btn");
const filters = document.querySelectorAll(".filter");
const todosList = document.getElementById("todos-list");
const itemsLeft = document.getElementById("items-left");
const clearCompletedBtn = document.getElementById('clear-completed');
const emptyState = document.querySelector(".todo-state");

let todos = [];
let currentFilter = "all";

addTodoBtn.addEventListener("click", () => {
  addTodo(todoInput.value);
});

todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTodo(todoInput.value);
});

clearCompletedBtn.addEventListener('click',clearCompletedTodo)


function addTodo(text) {
  if (text.trim() === "") return;

  const todo = {
    id: Date.now(),
    text,
    completed: false,
  };

  todos.push(todo);
  saveTodo();
  renderTodo();
  todoInput.value = "";
}

function saveTodo() {
  localStorage.setItem("todos", JSON.stringify(todos));
  updateItemsCount();
  checkEmptyState();
}

function updateItemsCount() {
  const uncompletedTodos = todos.filter((todo) => !todo.completed);
  itemsLeft.textContent = `${uncompletedTodos.length} item${
    uncompletedTodos.length !== 1 ? "s" : ""
  } left`;
}

function checkEmptyState() {
  const filteredTodo = filteredTodos(currentFilter);
  if (filteredTodo.length === 0) emptyState.classList.remove("hidden");
  else emptyState.classList.add("hidden");
}

function filteredTodos(filter) {
  switch (filter) {
    case "active":
      return todos.filter((todo) => !todo.completed);

    case "completed":
      return todos.filter((todo) => todo.completed);

    default:
      return todos;
  }
}

function renderTodo() {
  todosList.innerHTML = "";

  const filteredTodo = filteredTodos(currentFilter);

  filteredTodo.forEach((todo) => {
    const todoItem = document.createElement("li");
    todoItem.classList.add("todo-item");
 if (todo.completed) todoItem.classList.add("completed");

    const checkboxContainer = document.createElement("label");
    checkboxContainer.classList.add("checkbox-container");

    const checkBox = document.createElement("input");
    checkBox.classList.add("todo-checkbox");
    checkBox.type = "checkbox";
    checkBox.checked = todo.completed;
    checkBox.addEventListener("change", () => toggleTodo(todo.id));

    const checkMark = document.createElement("span");
    checkMark.classList.add("checkmark");

    checkboxContainer.appendChild(checkBox);
    checkboxContainer.appendChild(checkMark);

    const todoText = document.createElement("span");
    todoText.classList.add("todo-item-text");
    todoText.textContent = todo.text;
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.innerHTML = `<i class="fas fa-times"></i>`;
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    todoItem.appendChild(checkboxContainer);
    todoItem.appendChild(todoText);
    todoItem.appendChild(deleteBtn);

    todosList.appendChild(todoItem);
  });
}

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    console.log("Filter is working");
    setActiveFilter(filter.getAttribute("data-filter"));
  });
});

function setActiveFilter(filter) {
  currentFilter = filter;
  filters.forEach((item) => {
    if (item.getAttribute("data-filter") === filter) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  renderTodo();
}

function toggleTodo(id) {
  todos = todos.map((todo) => {
    if (todo.id === id) {
      return { ...todo, completed: !todo.completed };
    }

    return todo;
  });
  saveTodo();
  renderTodo();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodo();
  renderTodo();
}


function clearCompletedTodo(){
  todos = todos.filter((todo)=> !todo.completed);
  saveTodo();
  renderTodo();

}

function loadTodos() {
  const getTodoFromStorage = localStorage.getItem("todos");
  if (getTodoFromStorage) todos = JSON.parse(getTodoFromStorage);
  renderTodo();
}

window.addEventListener("DOMContentLoaded", () => {
  loadTodos();
  updateItemsCount();
  // showDate();
});
