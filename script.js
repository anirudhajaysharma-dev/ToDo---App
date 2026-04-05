// Load tasks when page opens
window.onload = function () {
  loadTasks();
};

function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  let tasks = getTasks();
  tasks.push({ text: task, completed: false });

  saveTasks(tasks);
  displayTasks();

  input.value = "";
}

function deleteTask(index) {
  let tasks = getTasks();

  let listItems = document.querySelectorAll("li");
  let item = listItems[index];

  item.style.transform = "translateX(100px)";
  item.style.opacity = "0";

  setTimeout(() => {
    tasks.splice(index, 1);
    saveTasks(tasks);
    displayTasks();
  }, 300);
}

function toggleTask(index) {
  let tasks = getTasks();
  tasks[index].completed = !tasks[index].completed;
  saveTasks(tasks);
  displayTasks();
}

function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  displayTasks();
}

function displayTasks() {
  let tasks = getTasks();
  let list = document.getElementById("taskList");

  list.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <span onclick="toggleTask(${index})" class="${task.completed ? 'completed' : ''}">
        ${task.text}
      </span>
      <button class="delete-btn" onclick="deleteTask(${index})">X</button>
    `;

    list.appendChild(li);
  });
}